"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

interface CodeBlockProps {
  title?: string;
  language: string;
  content: string;
}

export function CodeBlock({ title, language, content }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable in some non-HTTPS contexts
    }
  };

  return (
    <div className="my-4 overflow-hidden rounded-xl border border-surface-border bg-[#07090f]">
      <div className="flex items-center justify-between border-b border-surface-border px-4 py-2 text-xs text-slate-400">
        <span className="font-mono">{title ?? language}</span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-slate-300 hover:bg-surface-card hover:text-white transition-colors"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-400" />
              Copied
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              Copy
            </>
          )}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 text-sm leading-relaxed text-slate-200 font-mono">
        <code>{content}</code>
      </pre>
    </div>
  );
}
