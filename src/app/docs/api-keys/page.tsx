import { ExternalLink } from "lucide-react";

const PROVIDERS = [
  {
    name: "Google Gemini",
    prefix: "AIza…",
    tier: "FREE TIER",
    url: "https://aistudio.google.com/apikey",
    urlLabel: "aistudio.google.com/apikey",
    steps: "Visit Google AI Studio → Create API Key → paste in Settings → Account & API Keys.",
    highlights: "Supports multimodal vision, PDFs, and image generation.",
  },
  {
    name: "NVIDIA NIM",
    prefix: "nvapi-…",
    tier: "FREE TIER",
    url: "https://build.nvidia.com",
    urlLabel: "build.nvidia.com",
    steps: "Sign in at build.nvidia.com → Get API Key → paste in Settings → Account & API Keys.",
    highlights: "Nemotron Ultra 550B, DeepSeek, and Vision (VL) models.",
  },
  {
    name: "Groq",
    prefix: "gsk_…",
    tier: "FREE TIER",
    url: "https://console.groq.com/keys",
    urlLabel: "console.groq.com/keys",
    steps: "Visit console.groq.com/keys → Create API Key → paste in Settings → Account & API Keys.",
    highlights: "Ultra-fast Llama & Qwen inference.",
  },
  {
    name: "Anthropic Claude",
    prefix: "sk-ant-…",
    tier: "BYOK",
    url: "https://console.anthropic.com/",
    urlLabel: "console.anthropic.com",
    steps: "Paste your key in Settings → Account & API Keys.",
    highlights: "Auto-detected provider with dynamic model sync.",
  },
  {
    name: "OpenAI",
    prefix: "sk-…",
    tier: "BYOK",
    url: "https://platform.openai.com/api-keys",
    urlLabel: "platform.openai.com/api-keys",
    steps: "Paste your key in Settings → Account & API Keys.",
    highlights: "Auto-detected provider with dynamic model sync.",
  },
  {
    name: "OpenRouter",
    prefix: "sk-or-…",
    tier: "FREE & PAID",
    url: "https://openrouter.ai/keys",
    urlLabel: "openrouter.ai/keys",
    steps: "Paste your key in Settings → Account & API Keys.",
    highlights: "Unified gateway with auto-detected models and dynamic model sync.",
  },
];

export default function ApiKeysPage() {
  return (
    <div className="space-y-6">
      <header className="nb-card p-6">
        <div className="font-mono text-[11px] font-bold uppercase text-[var(--text-muted)]">
          MODULE 03 // BRING YOUR OWN KEY (BYOK)
        </div>
        <h1 className="mt-1 font-mono text-2xl font-black uppercase tracking-tight sm:text-3xl">
          AI API KEYS &amp; AUTO-FAILOVER
        </h1>
        <p className="mt-2 text-sm text-[var(--text-secondary)]">
          Connect <strong>2 or more keys</strong> in <strong>Settings → Account &amp; API Keys</strong> for automatic mid-task failover.
        </p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2">
        {PROVIDERS.map((p) => (
          <div key={p.name} className="nb-card flex flex-col justify-between p-5">
            <div>
              <div className="flex items-center justify-between gap-2 border-b-2 border-[var(--border-color)] pb-2.5">
                <h2 className="font-mono text-sm font-black uppercase">{p.name}</h2>
                <span className="border-2 border-[var(--border-color)] bg-[var(--bg-invert)] px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-[var(--text-invert)]">
                  {p.tier}
                </span>
              </div>
              <div className="mt-2.5 inline-block border border-[var(--border-color)] bg-[var(--bg-muted)] px-2 py-0.5 font-mono text-xs font-bold">
                PREFIX: {p.prefix}
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-[var(--text-secondary)]">{p.steps}</p>
              <p className="mt-1.5 text-xs text-[var(--text-muted)]">{p.highlights}</p>
            </div>

            <a
              href={p.url}
              target="_blank"
              rel="noreferrer"
              className="nb-btn mt-4 inline-flex items-center justify-between bg-[var(--bg-surface)] px-3 py-1.5 font-mono text-xs font-bold"
            >
              <span>{p.urlLabel}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="nb-card p-5">
          <div className="font-mono text-xs font-black uppercase">MID-TASK AUTO-FAILOVER</div>
          <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
            Transient network drops and <code>429</code>/<code>500</code>/<code>502</code>/<code>503</code>/<code>504</code> errors automatically retry. If a primary provider hits quota, Freefall fails over to your next configured key while preserving all staged edits.
          </p>
        </div>
        <div className="nb-card p-5">
          <div className="font-mono text-xs font-black uppercase">HARDWARE-BACKED STORAGE</div>
          <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
            All keys are stored on-device in <code>EncryptedSharedPreferences</code> (<code>SecureCredentialStore</code>) and scrubbed from terminal buffers, error banners, and logs.
          </p>
        </div>
      </div>
    </div>
  );
}
