"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { docCategories, docsData } from "@/data/docs";

const referenceLinks = [
  { href: "/docs/tabs", title: "Core App Tabs" },
  { href: "/docs/api-keys", title: "AI API Keys (BYOK)" },
  { href: "/docs/termux-pc", title: "Termux & PC Pairing" },
  { href: "/docs/cloud-build", title: "Cloud Build & APKs" },
  { href: "/docs/workspaces", title: "Workspaces" },
  { href: "/docs/security", title: "Security & Privacy" },
];

export function DocsSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-full md:w-64 shrink-0">
      <div className="md:sticky md:top-24 space-y-6 rounded-2xl border border-surface-border bg-surface-card/70 p-4 backdrop-blur-sm">
        <Link
          href="/docs"
          className={`block rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
            pathname === "/docs"
              ? "bg-brand-600/20 text-brand-300"
              : "text-slate-300 hover:bg-surface hover:text-white"
          }`}
        >
          Overview
        </Link>

        {docCategories.map((category) => {
          const items = docsData.filter((doc) => doc.category === category);
          return (
            <div key={category} className="space-y-1.5">
              <p className="px-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
                {category}
              </p>
              <ul className="space-y-1">
                {items.map((doc) => {
                  const href = `/docs/${doc.slug}`;
                  const active = pathname === href;
                  return (
                    <li key={doc.slug}>
                      <Link
                        href={href}
                        className={`block rounded-lg px-3 py-1.5 text-sm transition-colors ${
                          active
                            ? "bg-brand-600/20 font-medium text-brand-300"
                            : "text-slate-400 hover:bg-surface hover:text-white"
                        }`}
                      >
                        {doc.title}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}

        <div className="space-y-1.5 border-t border-surface-border/70 pt-4">
          <p className="px-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
            Reference
          </p>
          <ul className="space-y-1">
            {referenceLinks.map((item) => {
              const active = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`block rounded-lg px-3 py-1.5 text-sm transition-colors ${
                      active
                        ? "bg-brand-600/20 font-medium text-brand-300"
                        : "text-slate-400 hover:bg-surface hover:text-white"
                    }`}
                  >
                    {item.title}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </aside>
  );
}
