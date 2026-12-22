"use client";

import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import Link from "next/link";
import {
  AlertCircle,
  AlertTriangle,
  ArrowUpRight,
  Bot,
  Check,
  Copy,
  Eye,
  EyeOff,
  KeyRound,
  RotateCcw,
  Send,
  ShieldCheck,
  Sparkles,
  User,
  X,
} from "lucide-react";
import {
  CHATBOT_SYSTEM_PROMPT,
  STARTER_PROMPTS,
  buildFullGroundingContext,
} from "@/data/knowledge-base";

interface SourceLink {
  title: string;
  route: string;
}

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  provider?: string;
  sources?: SourceLink[];
  notice?: string;
  isError?: boolean;
}

interface AiChatPanelProps {
  compact?: boolean;
  onClose?: () => void;
}

type ProviderId =
  | "gemini"
  | "groq"
  | "openrouter"
  | "anthropic"
  | "openai"
  | "unknown";

interface DetectedProvider {
  id: ProviderId;
  label: string;
  browserSupported: boolean;
  note?: string;
}

const BYOK_STORAGE_KEY = "freefall-help-byok";

function detectProvider(rawKey: string): DetectedProvider | null {
  const key = rawKey.trim();
  if (!key) return null;

  if (key.startsWith("AIza")) {
    return {
      id: "gemini",
      label: "Gemini",
      browserSupported: true,
    };
  }
  if (key.startsWith("gsk_")) {
    return {
      id: "groq",
      label: "Groq",
      browserSupported: true,
    };
  }
  if (key.startsWith("sk-or-")) {
    return {
      id: "openrouter",
      label: "OpenRouter",
      browserSupported: true,
    };
  }
  if (key.startsWith("sk-ant-")) {
    return {
      id: "anthropic",
      label: "Anthropic",
      browserSupported: false,
      note: "Anthropic blocks direct browser CORS requests. Place your Claude key in .env.local on the server instead — falling back to /api/help-chat.",
    };
  }
  if (key.startsWith("sk-")) {
    return {
      id: "openai",
      label: "OpenAI",
      browserSupported: true,
    };
  }

  return {
    id: "unknown",
    label: "Unrecognized key prefix",
    browserSupported: false,
    note: "Expected AIza (Gemini), gsk_ (Groq), sk-or- (OpenRouter), sk- (OpenAI), or sk-ant- (Anthropic server-side). Falling back to /api/help-chat.",
  };
}

function CodeBlock({ language, code }: { language: string; code: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API may be blocked in restricted WebViews
    }
  };

  return (
    <div className="my-2.5 overflow-hidden rounded-xl border border-surface-border bg-[#080a10]">
      <div className="flex items-center justify-between border-b border-surface-border bg-surface-card/80 px-3 py-1.5">
        <span className="font-mono text-[11px] font-medium uppercase tracking-wide text-slate-400">
          {language || "code"}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-medium text-slate-300 transition-colors hover:bg-surface-border/70 hover:text-white"
          aria-label="Copy code block"
        >
          {copied ? (
            <>
              <Check className="h-3 w-3 text-emerald-400" />
              <span className="text-emerald-400">Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3 w-3" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <pre className="overflow-x-auto p-3 font-mono text-[12px] leading-relaxed text-slate-200">
        <code>{code}</code>
      </pre>
    </div>
  );
}

function renderInlineMarkdown(text: string): ReactNode[] {
  const tokens = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return tokens.map((token, idx) => {
    if (token.startsWith("**") && token.endsWith("**") && token.length > 4) {
      return (
        <strong key={idx} className="font-semibold text-white">
          {token.slice(2, -2)}
        </strong>
      );
    }
    if (token.startsWith("`") && token.endsWith("`") && token.length > 2) {
      return (
        <code
          key={idx}
          className="break-words rounded-md border border-surface-border bg-surface-card px-1.5 py-0.5 font-mono text-[12px] text-brand-300"
        >
          {token.slice(1, -1)}
        </code>
      );
    }
    return <span key={idx}>{token}</span>;
  });
}

function renderTextSegment(segment: string, keyPrefix: string): ReactNode[] {
  const lines = segment.split("\n");
  const elements: ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const rawLine = lines[i];
    const trimmed = rawLine.trim();

    if (!trimmed) {
      i += 1;
      continue;
    }

    // Horizontal rule
    if (/^(-{3,}|\*{3,}|_{3,})$/.test(trimmed)) {
      elements.push(
        <hr key={`${keyPrefix}-hr-${i}`} className="my-3 border-surface-border" />
      );
      i += 1;
      continue;
    }

    // Headings
    const headingMatch = trimmed.match(/^(#{1,3})\s+(.+)$/);
    if (headingMatch) {
      elements.push(
        <p
          key={`${keyPrefix}-h-${i}`}
          className="mt-2.5 text-sm font-semibold text-white first:mt-0"
        >
          {renderInlineMarkdown(headingMatch[2])}
        </p>
      );
      i += 1;
      continue;
    }

    // Bullet list
    if (/^[-*]\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*]\s+/, ""));
        i += 1;
      }
      elements.push(
        <ul
          key={`${keyPrefix}-ul-${i}`}
          className="my-1.5 list-disc space-y-1 pl-5 text-slate-200 marker:text-brand-400"
        >
          {items.map((item, idx) => (
            <li key={idx} className="leading-relaxed">
              {renderInlineMarkdown(item)}
            </li>
          ))}
        </ul>
      );
      continue;
    }

    // Numbered list
    if (/^\d+\.\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ""));
        i += 1;
      }
      elements.push(
        <ol
          key={`${keyPrefix}-ol-${i}`}
          className="my-1.5 list-decimal space-y-1 pl-5 text-slate-200 marker:font-medium marker:text-brand-400"
        >
          {items.map((item, idx) => (
            <li key={idx} className="leading-relaxed">
              {renderInlineMarkdown(item)}
            </li>
          ))}
        </ol>
      );
      continue;
    }

    // Regular paragraph
    elements.push(
      <p key={`${keyPrefix}-p-${i}`} className="my-1.5 leading-relaxed first:mt-0 last:mb-0">
        {renderInlineMarkdown(trimmed)}
      </p>
    );
    i += 1;
  }

  return elements;
}

function MarkdownMessage({ content }: { content: string }) {
  const parts: ReactNode[] = [];
  const codeBlockRegex = /```([a-zA-Z0-9_+-]*)\n?([\s\S]*?)```/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let blockIndex = 0;

  while ((match = codeBlockRegex.exec(content)) !== null) {
    if (match.index > lastIndex) {
      const textBefore = content.slice(lastIndex, match.index);
      parts.push(...renderTextSegment(textBefore, `t-${blockIndex}`));
    }
    const language = match[1] || "";
    const code = match[2].replace(/\n$/, "");
    parts.push(<CodeBlock key={`cb-${blockIndex}`} language={language} code={code} />);
    lastIndex = match.index + match[0].length;
    blockIndex += 1;
  }

  if (lastIndex < content.length) {
    const remaining = content.slice(lastIndex);
    parts.push(...renderTextSegment(remaining, `t-end-${blockIndex}`));
  }

  return <div className="min-w-0 break-words text-[13.5px]">{parts}</div>;
}

export function AiChatPanel({ compact = false, onClose }: AiChatPanelProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [showKeyDrawer, setShowKeyDrawer] = useState(false);
  const [showKeyText, setShowKeyText] = useState(false);
  const [customKey, setCustomKey] = useState("");

  const scrollRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const detectedProvider = detectProvider(customKey);

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(BYOK_STORAGE_KEY);
      if (saved) setCustomKey(saved);
    } catch {
      // sessionStorage may be unavailable in restricted contexts
    }
  }, []);

  useEffect(() => {
    textareaRef.current?.focus();
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTo({
      top: el.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, loading]);

  useEffect(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;
    textarea.style.height = "auto";
    textarea.style.height = `${Math.min(textarea.scrollHeight, 128)}px`;
  }, [input]);

  const handleKeyChange = (val: string) => {
    setCustomKey(val);
    try {
      if (val.trim()) {
        sessionStorage.setItem(BYOK_STORAGE_KEY, val.trim());
      } else {
        sessionStorage.removeItem(BYOK_STORAGE_KEY);
      }
    } catch {
      // Ignore storage errors
    }
  };

  const callDirectProvider = async (
    key: string,
    provider: DetectedProvider,
    history: Message[]
  ): Promise<{ reply: string; provider: string }> => {
    const systemInstruction = `${CHATBOT_SYSTEM_PROMPT}\n\n---\nFREEFALL IDE DOCUMENTATION (v1.2.1):\n\n${buildFullGroundingContext()}`;
    const recent = history.slice(-10);

    if (provider.id === "gemini") {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
          key
        )}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: systemInstruction }] },
            contents: recent.map((m) => ({
              role: m.role === "assistant" ? "model" : "user",
              parts: [{ text: m.content }],
            })),
            generationConfig: { temperature: 0.2, maxOutputTokens: 1024 },
          }),
        }
      );
      if (!res.ok) {
        throw new Error(`Gemini returned HTTP ${res.status}`);
      }
      const data = (await res.json()) as {
        candidates?: { content?: { parts?: { text?: string }[] } }[];
      };
      const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!text) throw new Error("Empty response from Gemini");
      return { reply: text, provider: "gemini-2.5-flash" };
    }

    if (provider.id === "groq") {
      const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${key}`,
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          messages: [
            { role: "system", content: systemInstruction },
            ...recent.map((m) => ({ role: m.role, content: m.content })),
          ],
          temperature: 0.2,
          max_tokens: 1024,
        }),
      });
      if (!res.ok) {
        throw new Error(`Groq returned HTTP ${res.status}`);
      }
      const data = (await res.json()) as {
        choices?: { message?: { content?: string } }[];
      };
      const text = data.choices?.[0]?.message?.content;
      if (!text) throw new Error("Empty response from Groq");
      return { reply: text, provider: "groq" };
    }

    if (provider.id === "openrouter") {
      const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${key}`,
        },
        body: JSON.stringify({
          model: "openrouter/auto",
          messages: [
            { role: "system", content: systemInstruction },
            ...recent.map((m) => ({ role: m.role, content: m.content })),
          ],
          temperature: 0.2,
          max_tokens: 1024,
        }),
      });
      if (!res.ok) {
        throw new Error(`OpenRouter returned HTTP ${res.status}`);
      }
      const data = (await res.json()) as {
        choices?: { message?: { content?: string } }[];
      };
      const text = data.choices?.[0]?.message?.content;
      if (!text) throw new Error("Empty response from OpenRouter");
      return { reply: text, provider: "openrouter" };
    }

    if (provider.id === "openai") {
      const res = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${key}`,
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          messages: [
            { role: "system", content: systemInstruction },
            ...recent.map((m) => ({ role: m.role, content: m.content })),
          ],
          temperature: 0.2,
          max_tokens: 1024,
        }),
      });
      if (!res.ok) {
        throw new Error(`OpenAI returned HTTP ${res.status}`);
      }
      const data = (await res.json()) as {
        choices?: { message?: { content?: string } }[];
      };
      const text = data.choices?.[0]?.message?.content;
      if (!text) throw new Error("Empty response from OpenAI");
      return { reply: text, provider: "openai" };
    }

    throw new Error("Unsupported browser provider");
  };

  const sendMessage = async (textToSend?: string) => {
    const query = (textToSend ?? input).trim();
    if (!query || loading) return;

    const userMsg: Message = {
      id: `${Date.now()}-u`,
      role: "user",
      content: query,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    if (!textToSend) {
      setInput("");
      if (textareaRef.current) {
        textareaRef.current.style.height = "auto";
      }
    }
    setLoading(true);

    let fallbackNotice: string | undefined;

    try {
      const trimmedKey = customKey.trim();
      if (trimmedKey && detectedProvider) {
        if (detectedProvider.browserSupported) {
          try {
            const direct = await callDirectProvider(
              trimmedKey,
              detectedProvider,
              nextHistory
            );
            setMessages((prev) => [
              ...prev,
              {
                id: `${Date.now()}-a`,
                role: "assistant",
                content: direct.reply,
                provider: direct.provider,
              },
            ]);
            setLoading(false);
            return;
          } catch (err) {
            const reason =
              err instanceof Error ? err.message : "Request failed";
            fallbackNotice = `Direct ${detectedProvider.label} call failed (${reason}). Answered using server fallback.`;
          }
        } else if (detectedProvider.id === "anthropic") {
          fallbackNotice =
            "Anthropic blocks direct browser CORS requests — used server fallback instead. Add your key in .env.local for Claude.";
        } else {
          fallbackNotice =
            "Unrecognized API key prefix — used server fallback instead.";
        }
      }

      const res = await fetch("/api/help-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: nextHistory.map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      const data = (await res.json()) as {
        reply?: string;
        provider?: string;
        sources?: SourceLink[];
        error?: string;
      };

      if (!res.ok || !data.reply) {
        setMessages((prev) => [
          ...prev,
          {
            id: `${Date.now()}-err`,
            role: "assistant",
            content:
              data.error ||
              "Something went wrong while contacting the assistant. Please try again.",
            notice: fallbackNotice,
            isError: true,
          },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            id: `${Date.now()}-a`,
            role: "assistant",
            content: data.reply ?? "",
            provider: data.provider || "docs-local",
            sources: data.sources,
            notice: fallbackNotice,
          },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `${Date.now()}-err`,
          role: "assistant",
          content:
            "Unable to reach `/api/help-chat`. Please check your internet connection and try again.",
          notice: fallbackNotice,
          isError: true,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setMessages([]);
    textareaRef.current?.focus();
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      void sendMessage();
    }
  };

  const hasKey = Boolean(customKey.trim());

  return (
    <div
      className={`flex min-w-0 flex-col overflow-hidden bg-surface-card ${
        compact
          ? "h-full"
          : "h-full rounded-2xl border border-surface-border shadow-xl shadow-black/30"
      }`}
    >
      {/* Header */}
      <div className="flex shrink-0 items-center justify-between gap-2 border-b border-surface-border bg-surface/80 px-4 py-3 backdrop-blur-sm">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-brand-500/30 bg-brand-600/20 text-brand-400">
            <Bot className="h-4 w-4" />
          </div>
          <div className="min-w-0">
            <h2 className="truncate text-sm font-semibold text-white">
              Freefall AI Assistant
            </h2>
            <p className="truncate text-[11px] text-slate-400">
              Scoped to Freefall IDE docs &amp; help
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={() => setShowKeyDrawer((prev) => !prev)}
            title="Configure browser API key (BYOK)"
            aria-label="Toggle API Key drawer"
            aria-expanded={showKeyDrawer}
            className={`inline-flex h-8 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium transition-colors ${
              showKeyDrawer || hasKey
                ? "border-brand-500/50 bg-brand-600/20 text-brand-300"
                : "border-surface-border bg-surface-card text-slate-300 hover:border-slate-600 hover:text-white"
            }`}
          >
            <KeyRound className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">
              {hasKey && detectedProvider ? detectedProvider.label : "API Key"}
            </span>
            {hasKey && (
              <span className="h-1.5 w-1.5 rounded-full bg-brand-400 sm:hidden" />
            )}
          </button>

          {messages.length > 0 && (
            <button
              type="button"
              onClick={handleReset}
              title="Reset conversation"
              aria-label="Reset conversation"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-surface-border bg-surface-card text-slate-400 transition-colors hover:border-slate-600 hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          )}

          {onClose && (
            <button
              type="button"
              onClick={onClose}
              title="Close chat"
              aria-label="Close chat"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-surface-border bg-surface-card text-slate-400 transition-colors hover:border-slate-600 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Collapsible BYOK Drawer */}
      {showKeyDrawer && (
        <div className="shrink-0 border-b border-surface-border bg-surface px-4 py-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <label
                htmlFor="freefall-byok-input"
                className="text-xs font-medium text-slate-200"
              >
                Use your own API key (BYOK)
              </label>
              {detectedProvider && (
                <span
                  className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-medium ${
                    detectedProvider.browserSupported
                      ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                      : "border-amber-500/30 bg-amber-500/10 text-amber-300"
                  }`}
                >
                  {detectedProvider.label}
                </span>
              )}
            </div>
            {hasKey && (
              <button
                type="button"
                onClick={() => handleKeyChange("")}
                className="text-[11px] font-medium text-slate-400 transition-colors hover:text-white"
              >
                Clear key
              </button>
            )}
          </div>

          <div className="relative mt-2">
            <input
              id="freefall-byok-input"
              type={showKeyText ? "text" : "password"}
              value={customKey}
              onChange={(e) => handleKeyChange(e.target.value)}
              placeholder="Paste AIza…, gsk_…, sk-or-…, sk-…, or sk-ant-…"
              autoComplete="off"
              spellCheck={false}
              className="w-full rounded-xl border border-surface-border bg-surface-card py-2 pl-3 pr-10 font-mono text-xs text-slate-200 placeholder:text-slate-500 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
            />
            <button
              type="button"
              onClick={() => setShowKeyText((prev) => !prev)}
              aria-label={showKeyText ? "Hide API key" : "Show API key"}
              className="absolute inset-y-0 right-0 flex w-9 items-center justify-center text-slate-400 hover:text-slate-200"
            >
              {showKeyText ? (
                <EyeOff className="h-3.5 w-3.5" />
              ) : (
                <Eye className="h-3.5 w-3.5" />
              )}
            </button>
          </div>

          {detectedProvider?.note && (
            <div className="mt-2 flex items-start gap-2 rounded-lg border border-amber-500/25 bg-amber-500/10 px-2.5 py-2 text-[11px] leading-relaxed text-amber-200">
              <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" />
              <span>{detectedProvider.note}</span>
            </div>
          )}

          <p className="mt-2 flex items-start gap-1.5 text-[11px] leading-relaxed text-slate-400">
            <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-400" />
            <span>
              For production, place keys in{" "}
              <code className="rounded bg-surface-card px-1 py-0.5 font-mono text-[10px] text-slate-300">
                .env.local
              </code>{" "}
              on the server. Browser keys stay in this tab only.
            </span>
          </p>
        </div>
      )}

      {/* Messages Area */}
      <div
        ref={scrollRef}
        className="min-h-0 flex-1 space-y-4 overflow-y-auto overflow-x-hidden scroll-smooth bg-surface/40 p-4"
      >
        {messages.length === 0 ? (
          <div className="flex min-h-full flex-col justify-center space-y-5 py-2">
            <div className="rounded-2xl border border-surface-border bg-surface-card p-5 text-center shadow-sm">
              <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl border border-brand-500/30 bg-brand-600/15 text-brand-400">
                <Sparkles className="h-5 w-5" />
              </div>
              <h3 className="text-sm font-semibold text-white">
                How can I help with Freefall IDE?
              </h3>
              <p className="mx-auto mt-1.5 max-w-md text-xs leading-relaxed text-slate-400">
                I only answer questions about Freefall IDE docs, setup,
                tutorials, and troubleshooting. Paste an error log or pick a
                starter question below.
              </p>
            </div>

            <div className="space-y-2">
              <p className="px-1 text-[11px] font-medium uppercase tracking-wider text-slate-500">
                Starter prompts
              </p>
              <div className="grid grid-cols-1 gap-2">
                {STARTER_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => void sendMessage(prompt)}
                    className="group flex w-full min-w-0 items-center justify-between gap-2 rounded-xl border border-surface-border bg-surface-card/90 px-3.5 py-2.5 text-left text-xs font-medium text-slate-200 transition-colors hover:border-brand-500/60 hover:bg-surface-card hover:text-white"
                  >
                    <span className="min-w-0 break-words leading-snug">
                      {prompt}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-slate-500 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-400" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          messages.map((msg) => {
            const isUser = msg.role === "user";

            return (
              <div
                key={msg.id}
                className={`flex min-w-0 items-start gap-2.5 ${
                  isUser ? "justify-end" : "justify-start"
                }`}
              >
                {!isUser && (
                  <div
                    className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border ${
                      msg.isError
                        ? "border-red-500/30 bg-red-500/15 text-red-400"
                        : "border-brand-500/30 bg-brand-600/15 text-brand-400"
                    }`}
                  >
                    {msg.isError ? (
                      <AlertCircle className="h-3.5 w-3.5" />
                    ) : (
                      <Bot className="h-3.5 w-3.5" />
                    )}
                  </div>
                )}

                <div
                  className={`min-w-0 max-w-[85%] rounded-2xl px-3.5 py-2.5 ${
                    isUser
                      ? "rounded-tr-sm bg-brand-600 text-white shadow-sm shadow-brand-900/30"
                      : msg.isError
                      ? "rounded-tl-sm border border-red-500/30 bg-red-500/10 text-red-200"
                      : "rounded-tl-sm border border-surface-border bg-surface text-slate-200"
                  }`}
                >
                  {msg.notice && (
                    <div className="mb-2 flex items-start gap-1.5 rounded-lg border border-amber-500/25 bg-amber-500/10 px-2.5 py-1.5 text-[11px] leading-snug text-amber-200">
                      <AlertTriangle className="mt-0.5 h-3 w-3 shrink-0 text-amber-400" />
                      <span>{msg.notice}</span>
                    </div>
                  )}

                  {isUser ? (
                    <p className="whitespace-pre-wrap break-words text-[13.5px] leading-relaxed">
                      {msg.content}
                    </p>
                  ) : (
                    <>
                      <MarkdownMessage content={msg.content} />

                      {(msg.provider || (msg.sources && msg.sources.length > 0)) && (
                        <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-surface-border pt-2.5">
                          {msg.provider && (
                            <span className="inline-flex items-center rounded-full border border-brand-500/25 bg-brand-600/10 px-2 py-0.5 font-mono text-[10px] font-medium text-brand-300">
                              {msg.provider}
                            </span>
                          )}
                          {msg.sources?.map((src) => (
                            <Link
                              key={`${src.route}-${src.title}`}
                              href={src.route}
                              className="inline-flex max-w-full items-center gap-1 rounded-full border border-surface-border bg-surface-card px-2.5 py-0.5 text-[11px] font-medium text-slate-300 transition-colors hover:border-brand-500/50 hover:text-brand-300"
                            >
                              <span className="truncate">{src.title}</span>
                              <ArrowUpRight className="h-3 w-3 shrink-0 text-slate-500" />
                            </Link>
                          ))}
                        </div>
                      )}
                    </>
                  )}
                </div>

                {isUser && (
                  <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-brand-500/30 bg-brand-600/20 text-brand-300">
                    <User className="h-3.5 w-3.5" />
                  </div>
                )}
              </div>
            );
          })
        )}

        {loading && (
          <div className="flex items-start gap-2.5">
            <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-brand-500/30 bg-brand-600/15 text-brand-400">
              <Bot className="h-3.5 w-3.5" />
            </div>
            <div className="inline-flex items-center gap-2 rounded-2xl rounded-tl-sm border border-surface-border bg-surface px-4 py-3">
              <span className="flex items-center gap-1" aria-hidden="true">
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-brand-400 [animation-delay:-0.3s]" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-brand-400 [animation-delay:-0.15s]" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-brand-400" />
              </span>
              <span className="text-xs text-slate-400">Thinking…</span>
            </div>
          </div>
        )}
      </div>

      {/* Composer */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void sendMessage();
        }}
        className="shrink-0 border-t border-surface-border bg-surface/80 p-3 backdrop-blur-sm"
      >
        <div className="flex items-end gap-2 rounded-xl border border-surface-border bg-surface-card p-1.5 transition-colors focus-within:border-brand-500/70 focus-within:ring-1 focus-within:ring-brand-500/40">
          <textarea
            ref={textareaRef}
            rows={1}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask about Freefall IDE or paste an error log…"
            aria-label="Message Freefall AI Assistant"
            className="max-h-32 min-h-[36px] min-w-0 flex-1 resize-none bg-transparent px-2.5 py-2 text-[13.5px] leading-snug text-slate-100 placeholder:text-slate-500 focus:outline-none"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            aria-label="Send message"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-600 text-white transition-colors hover:bg-brand-500 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Send className="h-4 w-4" />
          </button>
        </div>
        <p className="mt-2 text-center text-[11px] text-slate-500">
          Answers are grounded in Freefall IDE docs only.
        </p>
      </form>
    </div>
  );
}
