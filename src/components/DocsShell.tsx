"use client";

import { useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Menu, X, ChevronRight, Search } from "lucide-react";
import { docsData } from "@/data/docs";
import { DocsSidebar } from "./DocsSidebar";

export function DocsShell({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const currentDoc = docsData.find((d) => `/docs/${d.slug}` === pathname);
  const currentCategory = currentDoc?.category;

  return (
    <div className="flex min-h-[calc(100vh-4rem)] pt-16">
      <button
        type="button"
        className="fixed left-4 top-20 z-30 md:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--bg-surface)] border border-[var(--border-color)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-muted)] transition-colors shadow-lg"
        onClick={() => setSidebarOpen(true)}
        aria-label="Open sidebar"
      >
        <Menu className="h-5 w-5" />
      </button>

      <aside
        className={`fixed left-0 top-16 z-40 h-[calc(100vh-4rem)] w-72 transform transition-transform duration-200 ease-out lg:relative lg:translate-x-0 lg:z-auto ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        aria-label="Documentation sidebar"
      >
        <div className="h-full flex flex-col bg-[var(--bg-surface)] border-r border-[var(--border-color)] lg:rounded-none lg:border-r lg:border-[var(--border-color)]">
          <div className="flex items-center justify-between border-b border-[var(--border-color)] p-4 lg:hidden">
            <span className="font-semibold text-[var(--text-primary)]">Documentation</span>
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-muted)] transition-colors"
              aria-label="Close sidebar"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <DocsSidebar currentCategory={currentCategory} currentSlug={currentDoc?.slug} />
        </div>
      </aside>

      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/50 md:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      <main className="flex-1 min-w-0 lg:pl-0">
        <div className="container-page py-8 lg:py-12">
          <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <nav className="mb-2 flex items-center gap-1.5 text-sm text-[var(--text-muted)]" aria-label="Breadcrumb">
                <Link href="/docs" className="hover:text-[var(--text-primary)] transition-colors">
                  Docs
                </Link>
                {currentDoc && (
                  <>
                    <ChevronRight className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
                    <span className="truncate max-w-[200px]">{currentDoc.title}</span>
                  </>
                )}
              </nav>
              <h1 className="text-3xl font-bold tracking-tight text-[var(--text-primary)]">
                {currentDoc?.title ?? "Documentation"}
              </h1>
            </div>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" aria-hidden="true" />
              <input
                type="search"
                placeholder="Search docs… (⌘K)"
                className="input pl-10 pr-10 w-64 sm:w-80"
                aria-label="Search documentation"
              />
              <kbd className="absolute right-3 top-1/2 -translate-y-1/2 hidden sm:inline-flex items-center gap-1 rounded bg-[var(--bg-muted)] px-1.5 text-[10px] font-mono text-[var(--text-muted)]">
                <span>⌘</span>K
              </kbd>
            </div>
          </div>
          <article className="prose prose-slate dark:prose-invert max-w-none">
            {children}
          </article>
        </div>
      </main>
    </div>
  );
}