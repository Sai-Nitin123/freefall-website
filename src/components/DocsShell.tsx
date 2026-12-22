"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Menu,
  MessageSquare,
  Search,
  Terminal,
  X,
} from "lucide-react";
import { NAV_ITEMS } from "@/data/navigation";
import { BrandMark } from "./BrandMark";
import { ThemeToggle } from "./ThemeToggle";

export function DocsShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [quickJump, setQuickJump] = useState("");

  const currentIndex = NAV_ITEMS.findIndex((item) => item.href === pathname);
  const prevItem = currentIndex > 0 ? NAV_ITEMS[currentIndex - 1] : null;
  const nextItem =
    currentIndex >= 0 && currentIndex < NAV_ITEMS.length - 1
      ? NAV_ITEMS[currentIndex + 1]
      : null;

  const handleQuickSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = quickJump.trim();
    if (!q) {
      router.push("/faq");
      return;
    }
    router.push(`/faq?q=${encodeURIComponent(q)}`);
    setQuickJump("");
  };

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      {/* Top Command Bar */}
      <header className="sticky top-0 z-40 border-b-2 border-[var(--border-color)] bg-[var(--bg-surface)]">
        <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="nb-btn inline-flex h-9 w-9 items-center justify-center bg-[var(--bg-surface)] text-[var(--text-primary)] lg:hidden"
              aria-label="Toggle navigation"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>

            <Link href="/" className="shrink-0">
              <BrandMark />
            </Link>
          </div>

          {/* Practical Quick Diagnostic Search */}
          <form onSubmit={handleQuickSearch} className="hidden max-w-sm flex-1 md:flex">
            <div className="relative flex w-full items-center">
              <Search className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-[var(--text-muted)]" />
              <input
                type="search"
                value={quickJump}
                onChange={(e) => setQuickJump(e.target.value)}
                placeholder="Search errors (28444, npm ci, Termux)..."
                className="nb-input h-9 w-full pl-9 pr-16 font-mono text-xs"
              />
              <button
                type="submit"
                className="absolute right-1 border border-[var(--border-color)] bg-[var(--bg-invert)] px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-[var(--text-invert)]"
              >
                FIND
              </button>
            </div>
          </form>

          <div className="flex items-center gap-2">
            <Link
              href="/assistant"
              className={`nb-btn inline-flex h-9 items-center gap-1.5 px-3 font-mono text-xs font-bold uppercase ${
                pathname === "/assistant"
                  ? "bg-[var(--bg-invert)] text-[var(--text-invert)]"
                  : "bg-[var(--bg-surface)] text-[var(--text-primary)]"
              }`}
            >
              <MessageSquare className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">SUPPORT DESK</span>
            </Link>

            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Dashboard Grid */}
      <div className="mx-auto flex max-w-[1400px] gap-6 px-4 py-6 sm:px-6">
        {/* Left Navigation Rail */}
        <aside className="hidden w-64 shrink-0 lg:block">
          <div className="sticky top-22 space-y-5">
            <div className="nb-card p-3">
              <div className="mb-2 border-b-2 border-[var(--border-color)] pb-2 font-mono text-[11px] font-black uppercase tracking-wider text-[var(--text-primary)]">
                INDEX // MODULES
              </div>
              <nav className="space-y-1.5">
                {NAV_ITEMS.map((item, idx) => {
                  const active = pathname === item.href;
                  const num = String(idx + 1).padStart(2, "0");
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`flex items-center justify-between border-2 px-2.5 py-2 font-mono text-xs font-bold transition ${
                        active
                          ? "border-[var(--border-color)] bg-[var(--bg-invert)] text-[var(--text-invert)]"
                          : "border-transparent text-[var(--text-primary)] hover:border-[var(--border-color)] hover:bg-[var(--bg-muted)]"
                      }`}
                    >
                      <span className="truncate">
                        {num} / {item.title.toUpperCase()}
                      </span>
                      {item.badge && (
                        <span
                          className={`ml-1.5 shrink-0 border px-1 py-0.5 text-[9px] uppercase ${
                            active
                              ? "border-[var(--text-invert)] text-[var(--text-invert)]"
                              : "border-[var(--border-color)] bg-[var(--bg-muted)] text-[var(--text-primary)]"
                          }`}
                        >
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  );
                })}
              </nav>
            </div>

            <div className="nb-card-sm p-3.5 font-mono text-xs">
              <div className="flex items-center gap-1.5 font-bold uppercase text-[var(--text-primary)]">
                <Terminal className="h-3.5 w-3.5" />
                <span>IN-APP ENTRYPOINT</span>
              </div>
              <p className="mt-1.5 text-[11px] leading-relaxed text-[var(--text-secondary)]">
                Linked from <span className="font-bold text-[var(--text-primary)]">Settings → Help &amp; Documentation</span> inside the Android app.
              </p>
              <Link
                href="/assistant"
                className="nb-btn mt-3 inline-flex w-full items-center justify-center bg-[var(--bg-invert)] px-3 py-1.5 text-[11px] font-bold uppercase text-[var(--text-invert)]"
              >
                OPEN FULL SUPPORT DESK →
              </Link>
            </div>
          </div>
        </aside>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 top-16 z-30 bg-black/70 lg:hidden">
            <nav className="h-full w-72 overflow-y-auto border-r-2 border-[var(--border-color)] bg-[var(--bg-surface)] p-4 space-y-1.5">
              {NAV_ITEMS.map((item, idx) => {
                const active = pathname === item.href;
                const num = String(idx + 1).padStart(2, "0");
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center justify-between border-2 px-3 py-2 font-mono text-xs font-bold ${
                      active
                        ? "border-[var(--border-color)] bg-[var(--bg-invert)] text-[var(--text-invert)]"
                        : "border-transparent text-[var(--text-primary)] hover:border-[var(--border-color)]"
                    }`}
                  >
                    <span>
                      {num} / {item.title.toUpperCase()}
                    </span>
                  </Link>
                );
              })}
              <Link
                href="/assistant"
                onClick={() => setMobileMenuOpen(false)}
                className={`mt-2 flex items-center gap-2 border-2 px-3 py-2 font-mono text-xs font-bold ${
                  pathname === "/assistant"
                    ? "border-[var(--border-color)] bg-[var(--bg-invert)] text-[var(--text-invert)]"
                    : "border-[var(--border-color)] bg-[var(--bg-muted)] text-[var(--text-primary)]"
                }`}
              >
                <MessageSquare className="h-3.5 w-3.5" />
                <span>09 / SUPPORT DESK</span>
              </Link>
            </nav>
          </div>
        )}

        {/* Main Workspace */}
        <main className="min-w-0 flex-1 pb-24">
          {children}

          {(prevItem || nextItem) && (
            <div className="mt-10 grid gap-4 border-t-2 border-[var(--border-color)] pt-6 sm:grid-cols-2">
              {prevItem ? (
                <Link
                  href={prevItem.href}
                  className="nb-btn flex items-center gap-3 bg-[var(--bg-surface)] p-4"
                >
                  <ArrowLeft className="h-4 w-4 shrink-0" />
                  <div>
                    <div className="font-mono text-[10px] font-bold uppercase text-[var(--text-muted)]">
                      PREVIOUS
                    </div>
                    <div className="font-mono text-sm font-bold uppercase text-[var(--text-primary)]">
                      {prevItem.title}
                    </div>
                  </div>
                </Link>
              ) : (
                <div />
              )}

              {nextItem && (
                <Link
                  href={nextItem.href}
                  className="nb-btn flex items-center justify-end gap-3 bg-[var(--bg-surface)] p-4 text-right"
                >
                  <div>
                    <div className="font-mono text-[10px] font-bold uppercase text-[var(--text-muted)]">
                      NEXT
                    </div>
                    <div className="font-mono text-sm font-bold uppercase text-[var(--text-primary)]">
                      {nextItem.title}
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </Link>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
