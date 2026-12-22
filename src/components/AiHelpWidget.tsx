"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Maximize2, MessageSquareText } from "lucide-react";
import { AiChatPanel } from "./AiChatPanel";

export function AiHelpWidget() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  if (pathname === "/assistant") return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 sm:bottom-6 sm:right-6">
      {open ? (
        <div className="flex h-[min(78vh,580px)] w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-surface-border bg-surface-card shadow-2xl shadow-black/60 sm:w-[410px]">
          <div className="flex shrink-0 items-center justify-between border-b border-surface-border bg-surface px-4 py-2 text-xs">
            <span className="font-medium text-slate-400">Quick Help</span>
            <Link
              href="/assistant"
              onClick={() => setOpen(false)}
              className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 font-medium text-brand-300 transition-colors hover:bg-brand-600/15 hover:text-brand-200"
            >
              <Maximize2 className="h-3 w-3" />
              <span>Full page</span>
            </Link>
          </div>
          <div className="min-h-0 flex-1">
            <AiChatPanel compact onClose={() => setOpen(false)} />
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-4 py-3 text-sm font-medium text-white shadow-lg shadow-brand-900/40 transition-all hover:bg-brand-500 hover:shadow-brand-900/60 focus:outline-none focus:ring-2 focus:ring-brand-400 focus:ring-offset-2 focus:ring-offset-surface"
          aria-label="Open Freefall AI Assistant"
        >
          <MessageSquareText className="h-4 w-4" />
          <span>Ask Freefall AI</span>
        </button>
      )}
    </div>
  );
}
