import { NextRequest, NextResponse } from "next/server";
import {
  CHATBOT_SYSTEM_PROMPT,
  buildFullGroundingContext,
  retrieveLocalAnswer,
} from "@/data/knowledge-base";

// Simple in-memory IP rate limiter (20 req / min)
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 20;
const MAX_MESSAGES = 10;
const MAX_MESSAGE_LENGTH = 4000;
const PROVIDER_TIMEOUT_MS = 15_000;

interface RateLimitEntry {
  count: number;
  resetAt: number;
}

const ipHits = new Map<string, RateLimitEntry>();

function checkRateLimit(ip: string): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();

  // Opportunistic cleanup so the map stays bounded in long-running processes
  if (ipHits.size > 1000) {
    ipHits.forEach((entry, key) => {
      if (now > entry.resetAt) {
        ipHits.delete(key);
      }
    });
  }

  const entry = ipHits.get(ip);
  if (!entry || now > entry.resetAt) {
    ipHits.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return { allowed: true, retryAfterSec: 0 };
  }

  if (entry.count >= RATE_LIMIT_MAX) {
    const retryAfterSec = Math.max(1, Math.ceil((entry.resetAt - now) / 1000));
    return { allowed: false, retryAfterSec };
  }

  entry.count += 1;
  return { allowed: true, retryAfterSec: 0 };
}

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

interface ProviderResult {
  reply: string;
  provider: string;
}

interface ChatSource {
  title: string;
  route: string;
}

interface HelpChatResponse {
  reply: string;
  provider: string;
  sources?: ChatSource[];
}

interface GeminiResponseBody {
  candidates?: Array<{
    content?: {
      parts?: Array<{
        text?: string;
      }>;
    };
  }>;
}

interface OpenAICompatibleResponseBody {
  choices?: Array<{
    message?: {
      content?: string | null;
    };
  }>;
}

interface AnthropicResponseBody {
  content?: Array<{
    type?: string;
    text?: string;
  }>;
}

function redactSecrets(input: string): string {
  return input
    .replace(/AIza[0-9A-Za-z_-]{10,}/g, "[REDACTED_KEY]")
    .replace(/nvapi-[0-9A-Za-z_-]{10,}/g, "[REDACTED_KEY]")
    .replace(/gsk_[0-9A-Za-z_-]{10,}/g, "[REDACTED_KEY]")
    .replace(/sk-ant-[0-9A-Za-z_-]{10,}/g, "[REDACTED_KEY]")
    .replace(/sk-or-[0-9A-Za-z_-]{10,}/g, "[REDACTED_KEY]")
    .replace(/sk-[0-9A-Za-z_-]{10,}/g, "[REDACTED_KEY]")
    .replace(/gh[pousr]_[0-9A-Za-z]{10,}/g, "[REDACTED_TOKEN]")
    .replace(/github_pat_[0-9A-Za-z_]{10,}/g, "[REDACTED_TOKEN]")
    .replace(/Bearer\s+[0-9A-Za-z._~+/=-]+/gi, "Bearer [REDACTED]")
    .replace(/([?&]key=)[^&\s]+/gi, "$1[REDACTED]");
}

function createTimeoutSignal(timeoutMs: number): AbortSignal {
  if (typeof AbortSignal !== "undefined" && typeof AbortSignal.timeout === "function") {
    return AbortSignal.timeout(timeoutMs);
  }
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs) as unknown as {
    unref?: () => void;
  };
  if (typeof timer.unref === "function") {
    timer.unref();
  }
  return controller.signal;
}

function logProviderFailure(providerName: string, reason: string): void {
  console.warn(`[help-chat] ${providerName} unavailable: ${redactSecrets(reason)}`);
}

function validateAndNormalizeMessages(
  rawBody: unknown
): { ok: true; messages: ChatMessage[]; lastUserMessage: string } | { ok: false; error: string } {
  if (!rawBody || typeof rawBody !== "object" || Array.isArray(rawBody)) {
    return { ok: false, error: "Invalid request body. Expected JSON object with a messages array." };
  }

  const rawMessages = (rawBody as { messages?: unknown }).messages;
  if (!Array.isArray(rawMessages) || rawMessages.length === 0) {
    return { ok: false, error: "Missing messages array." };
  }

  const validated: ChatMessage[] = [];
  for (const item of rawMessages) {
    if (!item || typeof item !== "object" || Array.isArray(item)) {
      return { ok: false, error: "Each message must be an object with role and content." };
    }

    const role = (item as { role?: unknown }).role;
    const content = (item as { content?: unknown }).content;

    if (role !== "user" && role !== "assistant") {
      return { ok: false, error: 'Invalid message role. Allowed roles are "user" and "assistant".' };
    }

    if (typeof content !== "string") {
      return { ok: false, error: "Message content must be a string." };
    }

    const trimmed = content.trim();
    if (!trimmed) {
      return { ok: false, error: "Message content cannot be empty." };
    }

    if (trimmed.length > MAX_MESSAGE_LENGTH) {
      return {
        ok: false,
        error: `Each message must be ${MAX_MESSAGE_LENGTH} characters or fewer.`,
      };
    }

    validated.push({ role, content: trimmed });
  }

  const capped = validated.slice(-MAX_MESSAGES);
  const lastUserMessage = [...capped].reverse().find((m) => m.role === "user")?.content;

  if (!lastUserMessage) {
    return { ok: false, error: "Missing non-empty user message." };
  }

  return { ok: true, messages: capped, lastUserMessage };
}

/**
 * Ensures history starts with a "user" turn and merges consecutive same-role
 * messages for APIs that enforce strict user/assistant alternation (Gemini, Anthropic).
 */
function normalizeTurnHistory(messages: ChatMessage[]): ChatMessage[] {
  const firstUserIdx = messages.findIndex((m) => m.role === "user");
  if (firstUserIdx === -1) return [];

  const sliced = messages.slice(firstUserIdx);
  const normalized: ChatMessage[] = [];

  for (const msg of sliced) {
    const prev = normalized[normalized.length - 1];
    if (prev && prev.role === msg.role) {
      prev.content = `${prev.content}\n\n${msg.content}`;
    } else {
      normalized.push({ role: msg.role, content: msg.content });
    }
  }

  return normalized;
}

async function callGemini(
  apiKey: string,
  model: string,
  systemInstruction: string,
  messages: ChatMessage[]
): Promise<ProviderResult | null> {
  const normalized = normalizeTurnHistory(messages);
  if (normalized.length === 0) return null;

  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
        model
      )}:generateContent`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey,
        },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemInstruction }] },
          contents: normalized.map((m) => ({
            role: m.role === "assistant" ? "model" : "user",
            parts: [{ text: m.content }],
          })),
          generationConfig: { temperature: 0.2, maxOutputTokens: 1024 },
        }),
        signal: createTimeoutSignal(PROVIDER_TIMEOUT_MS),
      }
    );

    if (!res.ok) {
      logProviderFailure("gemini", `HTTP ${res.status}`);
      return null;
    }

    const data = (await res.json()) as GeminiResponseBody;
    const reply = data.candidates?.[0]?.content?.parts
      ?.map((p) => (typeof p.text === "string" ? p.text : ""))
      .join("")
      .trim();

    if (!reply) return null;
    return { reply, provider: model };
  } catch (err) {
    const name = err instanceof Error ? err.name : "Error";
    logProviderFailure("gemini", name);
    return null;
  }
}

async function callOpenAICompatible(options: {
  providerKey: string;
  providerLabel: string;
  endpoint: string;
  apiKey: string;
  model: string;
  systemInstruction: string;
  messages: ChatMessage[];
  extraHeaders?: Record<string, string>;
}): Promise<ProviderResult | null> {
  const {
    providerKey,
    providerLabel,
    endpoint,
    apiKey,
    model,
    systemInstruction,
    messages,
    extraHeaders,
  } = options;

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
        ...extraHeaders,
      },
      body: JSON.stringify({
        model,
        messages: [
          { role: "system", content: systemInstruction },
          ...messages.map((m) => ({ role: m.role, content: m.content })),
        ],
        temperature: 0.2,
        max_tokens: 1024,
      }),
      signal: createTimeoutSignal(PROVIDER_TIMEOUT_MS),
    });

    if (!res.ok) {
      logProviderFailure(providerKey, `HTTP ${res.status}`);
      return null;
    }

    const data = (await res.json()) as OpenAICompatibleResponseBody;
    const reply = data.choices?.[0]?.message?.content?.trim();

    if (!reply) return null;
    return { reply, provider: providerLabel };
  } catch (err) {
    const name = err instanceof Error ? err.name : "Error";
    logProviderFailure(providerKey, name);
    return null;
  }
}

async function callAnthropic(
  apiKey: string,
  model: string,
  systemInstruction: string,
  messages: ChatMessage[]
): Promise<ProviderResult | null> {
  const normalized = normalizeTurnHistory(messages);
  if (normalized.length === 0) return null;

  try {
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model,
        max_tokens: 1024,
        temperature: 0.2,
        system: systemInstruction,
        messages: normalized.map((m) => ({ role: m.role, content: m.content })),
      }),
      signal: createTimeoutSignal(PROVIDER_TIMEOUT_MS),
    });

    if (!res.ok) {
      logProviderFailure("anthropic", `HTTP ${res.status}`);
      return null;
    }

    const data = (await res.json()) as AnthropicResponseBody;
    const reply = data.content
      ?.filter((block) => block.type === "text" && typeof block.text === "string")
      .map((block) => block.text ?? "")
      .join("")
      .trim();

    if (!reply) return null;
    return { reply, provider: `anthropic-${model}` };
  } catch (err) {
    const name = err instanceof Error ? err.name : "Error";
    logProviderFailure("anthropic", name);
    return null;
  }
}

export async function POST(req: NextRequest) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip")?.trim() ||
    "local";

  const rate = checkRateLimit(ip);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        error:
          "Rate limit exceeded (20 requests/minute). You can add your own temporary Gemini or Groq key in the widget settings.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(rate.retryAfterSec) },
      }
    );
  }

  let rawBody: unknown;
  try {
    rawBody = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = validateAndNormalizeMessages(rawBody);
  if (!parsed.ok) {
    return NextResponse.json({ error: parsed.error }, { status: 400 });
  }

  try {
    const { messages, lastUserMessage } = parsed;
    const systemInstruction = `${CHATBOT_SYSTEM_PROMPT}\n\n---\nFREEFALL IDE DOCUMENTATION (v1.2.1):\n\n${buildFullGroundingContext()}`;

    // 1. Google Gemini
    const geminiKey = process.env.GEMINI_API_KEY?.trim();
    if (geminiKey) {
      const geminiModel = process.env.GEMINI_MODEL?.trim() || "gemini-2.5-flash";
      const result = await callGemini(geminiKey, geminiModel, systemInstruction, messages);
      if (result) {
        return NextResponse.json<HelpChatResponse>(result);
      }
    }

    // 2. Groq
    const groqKey = process.env.GROQ_API_KEY?.trim();
    if (groqKey) {
      const groqModel = process.env.GROQ_MODEL?.trim() || "llama-3.3-70b-versatile";
      const groqLabel =
        groqModel === "llama-3.3-70b-versatile" ? "groq-llama-3.3-70b" : `groq-${groqModel}`;
      const result = await callOpenAICompatible({
        providerKey: "groq",
        providerLabel: groqLabel,
        endpoint: "https://api.groq.com/openai/v1/chat/completions",
        apiKey: groqKey,
        model: groqModel,
        systemInstruction,
        messages,
      });
      if (result) {
        return NextResponse.json<HelpChatResponse>(result);
      }
    }

    // 3. OpenAI
    const openaiKey = process.env.OPENAI_API_KEY?.trim();
    if (openaiKey) {
      const openaiModel = process.env.OPENAI_MODEL?.trim() || "gpt-4o-mini";
      const result = await callOpenAICompatible({
        providerKey: "openai",
        providerLabel: `openai-${openaiModel}`,
        endpoint: "https://api.openai.com/v1/chat/completions",
        apiKey: openaiKey,
        model: openaiModel,
        systemInstruction,
        messages,
      });
      if (result) {
        return NextResponse.json<HelpChatResponse>(result);
      }
    }

    // 4. OpenRouter
    const openrouterKey = process.env.OPENROUTER_API_KEY?.trim();
    if (openrouterKey) {
      const openrouterModel =
        process.env.OPENROUTER_MODEL?.trim() || "meta-llama/llama-3.3-70b-instruct:free";
      const result = await callOpenAICompatible({
        providerKey: "openrouter",
        providerLabel: `openrouter-${openrouterModel}`,
        endpoint: "https://openrouter.ai/api/v1/chat/completions",
        apiKey: openrouterKey,
        model: openrouterModel,
        systemInstruction,
        messages,
        extraHeaders: { "X-Title": "Freefall IDE Docs" },
      });
      if (result) {
        return NextResponse.json<HelpChatResponse>(result);
      }
    }

    // 5. Anthropic Claude
    const anthropicKey = process.env.ANTHROPIC_API_KEY?.trim();
    if (anthropicKey) {
      const anthropicModel = process.env.ANTHROPIC_MODEL?.trim() || "claude-3-5-haiku-latest";
      const result = await callAnthropic(anthropicKey, anthropicModel, systemInstruction, messages);
      if (result) {
        return NextResponse.json<HelpChatResponse>(result);
      }
    }

    // 6. Grounded local docs fallback (zero-config, always works)
    const local = retrieveLocalAnswer(lastUserMessage);
    return NextResponse.json<HelpChatResponse>({
      reply: local.answer,
      sources: local.sources,
      provider: "docs-grounded-local",
    });
  } catch (err) {
    const name = err instanceof Error ? err.name : "Error";
    logProviderFailure("route", name);
    return NextResponse.json({ error: "Failed to process help chat request." }, { status: 500 });
  }
}
