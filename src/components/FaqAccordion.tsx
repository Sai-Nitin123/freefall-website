"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/data/faq";

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <details
            key={item.question}
            className="card group"
            open={isOpen}
            onToggle={() => setOpenIndex(isOpen ? null : idx)}
          >
            <summary className="flex items-center justify-between cursor-pointer list-none px-5 py-4">
              <span className="font-medium text-[var(--text-primary)] pr-4">{item.question}</span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-[var(--text-muted)] transition-transform duration-200 ${
                  isOpen ? "rotate-180 text-brand-600 dark:text-brand-400" : ""
                }`}
                aria-hidden="true"
              />
            </summary>
            <div className="border-t border-[var(--border-color)] px-5 pb-4 pt-2 text-[var(--text-secondary)] leading-relaxed animate-slide-down">
              {item.answer}
            </div>
          </details>
        );
      })}
    </div>
  );
}