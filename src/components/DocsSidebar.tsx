import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, FileText, FolderOpen, Terminal, Key, Cloud, Layers } from "lucide-react";
import { docsData } from "@/data/docs";

const categoryIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  "Getting Started": FileText,
  "Workspace": FolderOpen,
  "Editor": Terminal,
  "Security": Key,
  "Cloud": Cloud,
  "Advanced": Layers,
};

export function DocsSidebar({
  currentCategory,
  currentSlug,
}: {
  currentCategory?: string;
  currentSlug?: string;
}) {
  const pathname = usePathname();

  const categories = [...new Set(docsData.map((d) => d.category))];

  return (
    <nav className="flex-1 overflow-y-auto p-4 lg:p-6" aria-label="Documentation sections">
      <ul className="space-y-6">
        {categories.map((category) => {
          const Icon = categoryIcons[category] || FileText;
          const pages = docsData.filter((d) => d.category === category);
          const isActiveCategory = category === currentCategory;

          return (
            <li key={category}>
              <div className="mb-2 flex items-center gap-2 px-2 py-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                <Icon className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
                {category}
              </div>
              <ul className="space-y-1 ml-6 border-l border-[var(--border-color)] pl-3">
                {pages.map((page) => {
                  const isActive = page.slug === currentSlug;
                  const href = `/docs/${page.slug}`;

                  return (
                    <li key={page.slug}>
                      <Link
                        href={href}
                        className={`block rounded-lg px-3 py-2 text-sm transition-colors ${
                          isActive
                            ? "bg-[var(--brand-light)] text-brand-700 dark:text-brand-300 font-medium"
                            : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-muted)]"
                        }`}
                        aria-current={isActive ? "page" : undefined}
                      >
                        {page.title}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </li>
          );
        })}
      </ul>

      <div className="mt-8 border-t border-[var(--border-color)] pt-6">
        <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
          Resources
        </p>
        <ul className="space-y-1">
          <li>
            <Link
              href="/tutorials"
              className="block rounded-lg px-3 py-2 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-muted)] transition-colors"
            >
              Tutorials
            </Link>
          </li>
          <li>
            <Link
              href="/faq"
              className="block rounded-lg px-3 py-2 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-muted)] transition-colors"
            >
              FAQ
            </Link>
          </li>
          <li>
            <Link
              href="https://github.com/freefall-ide/freefall"
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-lg px-3 py-2 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-muted)] transition-colors"
            >
              GitHub Repository
            </Link>
          </li>
          <li>
            <Link
              href="https://github.com/freefall-ide/freefall/issues"
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-lg px-3 py-2 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-muted)] transition-colors"
            >
              Report an Issue
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}