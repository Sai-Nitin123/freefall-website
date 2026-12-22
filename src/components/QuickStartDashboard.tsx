"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Copy, RotateCcw, Square, CheckSquare } from "lucide-react";
import { NAV_ITEMS } from "@/data/navigation";

const CHECKLIST_STEPS = [
  {
    id: "step-1",
    label: "STEP 01 // SIGN IN (100% IN-APP OR OFFLINE)",
    detail:
      "Use Continue with Google (Credential Manager), GitHub OAuth / PAT (ghp_ / github_pat_), or tap Continue Offline (Skip for Now).",
  },
  {
    id: "step-2",
    label: "STEP 02 // ADD 2+ AI API KEYS (BYOK FAILOVER)",
    detail:
      "Open Settings → Account & API Keys and add a free Gemini (AIza…), NVIDIA NIM (nvapi-…), or Groq (gsk_…) key.",
  },
  {
    id: "step-3",
    label: "STEP 03 // SEND FIRST PROMPT IN AGENTS",
    detail:
      "Pick Coder or Architect mode, set Effort (Low / Medium / High), and review staged diffs in STAGING.",
  },
];

function detectKeyPrefix(val: string): {
  provider: string;
  tier: string;
  target: string;
} | null {
  const v = val.trim();
  if (!v) return null;
  if (v.startsWith("AIza")) {
    return {
      provider: "Google Gemini",
      tier: "Free Tier (Vision, PDF, Image Gen)",
      target: "Settings → Account & API Keys",
    };
  }
  if (v.startsWith("nvapi-")) {
    return {
      provider: "NVIDIA NIM",
      tier: "Free Tier (Nemotron 550B, DeepSeek, VL)",
      target: "Settings → Account & API Keys",
    };
  }
  if (v.startsWith("gsk_")) {
    return {
      provider: "Groq",
      tier: "Free Tier (Ultra-fast Llama & Qwen)",
      target: "Settings → Account & API Keys",
    };
  }
  if (v.startsWith("sk-ant-")) {
    return {
      provider: "Anthropic Claude",
      tier: "Paid / BYOK (Auto-detected)",
      target: "Settings → Account & API Keys",
    };
  }
  if (v.startsWith("sk-or-")) {
    return {
      provider: "OpenRouter",
      tier: "Free & Paid Models (Auto-detected)",
      target: "Settings → Account & API Keys",
    };
  }
  if (v.startsWith("sk-")) {
    return {
      provider: "OpenAI",
      tier: "Paid / BYOK (Auto-detected)",
      target: "Settings → Account & API Keys",
    };
  }
  if (v.startsWith("ghp_") || v.startsWith("github_pat_")) {
    return {
      provider: "GitHub Personal Access Token",
      tier: "In-App GitHub Sign-In / Push",
      target: "GitHub Sign-In Modal (PAT)",
    };
  }
  return {
    provider: "Unknown Format",
    tier: "Expected AIza…, nvapi-…, gsk_…, sk-ant-…, sk-or-…, sk-…, or ghp_…",
    target: "Check key prefix",
  };
}

const QUICK_SNIPPETS = [
  { label: "TERMUX RELOAD", value: "termux-reload-settings" },
  { label: "TAILSCALE PC PORT", value: "100.x.y.z:4890" },
  { label: "APK ARTIFACT GLOB", value: "**/build/outputs/apk/debug/*.apk" },
];

export function QuickStartDashboard() {
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [prefixInput, setPrefixInput] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("freefall-quickstart-checklist");
      if (saved) setChecked(JSON.parse(saved));
    } catch {
      // ignore storage errors
    }
  }, []);

  const toggleStep = (id: string) => {
    setChecked((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      localStorage.setItem("freefall-quickstart-checklist", JSON.stringify(next));
      return next;
    });
  };

  const resetChecklist = () => {
    setChecked({});
    localStorage.removeItem("freefall-quickstart-checklist");
  };

  const copySnippet = async (label: string, val: string) => {
    try {
      await navigator.clipboard.writeText(val);
      setCopiedId(label);
      setTimeout(() => setCopiedId(null), 1500);
    } catch {
      // ignore
    }
  };

  const doneCount = CHECKLIST_STEPS.filter((s) => checked[s.id]).length;
  const detected = detectKeyPrefix(prefixInput);

  return (
    <div className="space-y-6">
      {/* Top Telemetry Strip */}
      <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <div className="nb-card-sm p-4">
          <div className="font-mono text-[10px] font-bold uppercase text-[var(--text-muted)]">
            RELEASE // SPEC
          </div>
          <div className="mt-1 font-mono text-2xl font-black">v1.2.1</div>
          <div className="mt-1 font-mono text-[11px] text-[var(--text-secondary)]">
            Android + PC Companion
          </div>
        </div>

        <div className="nb-card-sm p-4">
          <div className="font-mono text-[10px] font-bold uppercase text-[var(--text-muted)]">
            TERMINAL MODES
          </div>
          <div className="mt-1 font-mono text-2xl font-black">03</div>
          <div className="mt-1 font-mono text-[11px] text-[var(--text-secondary)]">
            MOBILE / TERMUX / PC SHELL
          </div>
        </div>

        <div className="nb-card-sm p-4">
          <div className="font-mono text-[10px] font-bold uppercase text-[var(--text-muted)]">
            BYOK PROVIDERS
          </div>
          <div className="mt-1 font-mono text-2xl font-black">06</div>
          <div className="mt-1 font-mono text-[11px] text-[var(--text-secondary)]">
            3 Free Tiers + Auto-Failover
          </div>
        </div>

        <div className="nb-card-sm p-4">
          <div className="font-mono text-[10px] font-bold uppercase text-[var(--text-muted)]">
            STAGING SAFETY
          </div>
          <div className="mt-1 font-mono text-2xl font-black">SHA-256</div>
          <div className="mt-1 font-mono text-[11px] text-[var(--text-secondary)]">
            Shadow Diff + Offline Outbox
          </div>
        </div>
      </section>

      {/* Main Practical Workspace: Checklist + Key Prefix Detector */}
      <section className="grid gap-6 lg:grid-cols-5">
        {/* Interactive 3-Minute Setup Checklist */}
        <div className="nb-card flex flex-col justify-between p-5 lg:col-span-3">
          <div>
            <div className="flex items-center justify-between border-b-2 border-[var(--border-color)] pb-3">
              <div>
                <h1 className="font-mono text-lg font-black uppercase tracking-tight">
                  3-MINUTE SETUP CHECKLIST
                </h1>
                <p className="font-mono text-xs text-[var(--text-muted)]">
                  PROGRESS: {doneCount}/{CHECKLIST_STEPS.length} COMPLETED
                </p>
              </div>
              {doneCount > 0 && (
                <button
                  type="button"
                  onClick={resetChecklist}
                  className="nb-btn inline-flex items-center gap-1 bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-[10px] font-bold uppercase"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>RESET</span>
                </button>
              )}
            </div>

            {/* Progress Bar */}
            <div className="mt-3 h-3 w-full border-2 border-[var(--border-color)] bg-[var(--bg-muted)]">
              <div
                className="h-full bg-[var(--bg-invert)] transition-all duration-200"
                style={{ width: `${(doneCount / CHECKLIST_STEPS.length) * 100}%` }}
              />
            </div>

            <div className="mt-4 space-y-2.5">
              {CHECKLIST_STEPS.map((step) => {
                const isDone = !!checked[step.id];
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => toggleStep(step.id)}
                    className={`flex w-full items-start gap-3 border-2 border-[var(--border-color)] p-3 text-left transition ${
                      isDone
                        ? "bg-[var(--bg-invert)] text-[var(--text-invert)]"
                        : "bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-muted)]"
                    }`}
                  >
                    {isDone ? (
                      <CheckSquare className="mt-0.5 h-4 w-4 shrink-0" />
                    ) : (
                      <Square className="mt-0.5 h-4 w-4 shrink-0" />
                    )}
                    <div>
                      <div className="font-mono text-xs font-black uppercase">
                        {step.label}
                      </div>
                      <p
                        className={`mt-1 text-xs leading-relaxed ${
                          isDone ? "opacity-85" : "text-[var(--text-secondary)]"
                        }`}
                      >
                        {step.detail}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2 border-t-2 border-[var(--border-color)] pt-4">
            <Link
              href="/docs/tabs"
              className="nb-btn inline-flex items-center gap-1.5 bg-[var(--bg-invert)] px-3.5 py-2 font-mono text-xs font-bold uppercase text-[var(--text-invert)]"
            >
              <span>OPEN TAB WALKTHROUGH</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/docs/api-keys"
              className="nb-btn inline-flex items-center gap-1.5 bg-[var(--bg-surface)] px-3.5 py-2 font-mono text-xs font-bold uppercase text-[var(--text-primary)]"
            >
              <span>GET FREE API KEYS</span>
            </Link>
          </div>
        </div>

        {/* Right Column: Key Prefix Identifier + Quick Copy Pad */}
        <div className="space-y-6 lg:col-span-2">
          {/* Local Key Prefix Detector */}
          <div className="nb-card p-5">
            <div className="border-b-2 border-[var(--border-color)] pb-2.5 font-mono text-xs font-black uppercase">
              KEY FORMAT INSPECTOR (LOCAL ONLY)
            </div>
            <p className="mt-2 text-xs text-[var(--text-secondary)]">
              Test a key prefix locally to verify its provider before pasting into the app. Nothing is sent over the network.
            </p>
            <input
              type="text"
              value={prefixInput}
              onChange={(e) => setPrefixInput(e.target.value)}
              placeholder="Type prefix e.g. AIza, nvapi-, gsk_, sk-ant-..."
              className="nb-input mt-3 h-9 w-full px-3 font-mono text-xs"
            />
            <div className="mt-2 flex flex-wrap gap-1.5">
              {["AIza", "nvapi-", "gsk_", "sk-ant-", "sk-or-", "ghp_"].map((sample) => (
                <button
                  key={sample}
                  type="button"
                  onClick={() => setPrefixInput(sample)}
                  className="border border-[var(--border-color)] bg-[var(--bg-muted)] px-2 py-0.5 font-mono text-[10px] font-bold hover:bg-[var(--bg-invert)] hover:text-[var(--text-invert)]"
                >
                  {sample}
                </button>
              ))}
            </div>
            {detected && (
              <div className="mt-3 border-2 border-[var(--border-color)] bg-[var(--bg-muted)] p-3 font-mono text-xs">
                <div className="font-black uppercase">{detected.provider}</div>
                <div className="mt-1 text-[11px] text-[var(--text-secondary)]">
                  {detected.tier}
                </div>
                <div className="mt-1 text-[11px] font-bold">
                  Target: {detected.target}
                </div>
              </div>
            )}
          </div>

          {/* Quick Copy Pad */}
          <div className="nb-card p-5">
            <div className="border-b-2 border-[var(--border-color)] pb-2.5 font-mono text-xs font-black uppercase">
              QUICK COPY COMMANDS
            </div>
            <div className="mt-3 space-y-2">
              {QUICK_SNIPPETS.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between gap-2 border-2 border-[var(--border-color)] bg-[var(--bg-surface)] px-3 py-2"
                >
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] font-bold uppercase text-[var(--text-muted)]">
                      {item.label}
                    </div>
                    <div className="truncate font-mono text-xs font-bold">
                      {item.value}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => copySnippet(item.label, item.value)}
                    className="nb-btn shrink-0 bg-[var(--bg-invert)] px-2.5 py-1 font-mono text-[10px] font-bold uppercase text-[var(--text-invert)]"
                  >
                    {copiedId === item.label ? (
                      <span className="inline-flex items-center gap-1">
                        <Check className="h-3 w-3" /> OK
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1">
                        <Copy className="h-3 w-3" /> COPY
                      </span>
                    )}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Module Matrix */}
      <section className="space-y-3">
        <div className="font-mono text-xs font-black uppercase tracking-wider">
          ALL DOCUMENTATION MODULES
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {NAV_ITEMS.filter((i) => i.href !== "/").map((item, idx) => (
            <Link
              key={item.href}
              href={item.href}
              className="nb-btn group flex flex-col justify-between bg-[var(--bg-surface)] p-4"
            >
              <div>
                <div className="flex items-center justify-between font-mono text-[10px] font-bold uppercase text-[var(--text-muted)]">
                  <span>MODULE {String(idx + 2).padStart(2, "0")}</span>
                  <span>{item.audience}</span>
                </div>
                <h2 className="mt-1.5 font-mono text-sm font-black uppercase text-[var(--text-primary)]">
                  {item.title}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {item.description}
                </p>
              </div>
              <div className="mt-3 flex items-center gap-1 font-mono text-[11px] font-bold uppercase">
                <span>OPEN MODULE</span>
                <ArrowRight className="h-3 w-3 transition group-hover:translate-x-0.5" />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
