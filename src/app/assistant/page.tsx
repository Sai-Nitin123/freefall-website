import type { Metadata } from "next";
import { BookOpen, Cpu, Sparkles, WifiOff } from "lucide-react";
import { AiChatPanel } from "@/components/AiChatPanel";

export const metadata: Metadata = {
  title: "AI Assistant",
  description:
    "Ask questions about Freefall IDE setup, features, tutorials, and troubleshooting using our docs-grounded AI assistant.",
};

const infoChips = [
  { icon: BookOpen, label: "Grounded in Freefall docs" },
  { icon: Cpu, label: "Multi-provider API support" },
  { icon: WifiOff, label: "Offline docs fallback" },
];

export default function AssistantPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <header className="mb-6">
        <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-brand-500/30 bg-brand-600/10 px-3 py-1 text-xs font-medium text-brand-300">
          <Sparkles className="h-3.5 w-3.5" />
          <span>Docs-Only Support Bot</span>
        </div>

        <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Freefall IDE AI Assistant
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-400">
          Get instant help with setup, Termux &amp; PC pairing, Cloud Builds,
          and error logs—scoped strictly to the official Freefall IDE
          documentation.
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {infoChips.map(({ icon: Icon, label }) => (
            <span
              key={label}
              className="inline-flex items-center gap-1.5 rounded-lg border border-surface-border bg-surface-card px-3 py-1.5 text-xs font-medium text-slate-300"
            >
              <Icon className="h-3.5 w-3.5 text-brand-400" />
              <span>{label}</span>
            </span>
          ))}
        </div>
      </header>

      <div className="h-[calc(100vh-19rem)] min-h-[520px] max-h-[780px]">
        <AiChatPanel />
      </div>
    </div>
  );
}
