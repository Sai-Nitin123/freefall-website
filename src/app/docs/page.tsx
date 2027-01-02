import Link from "next/link";
import { ArrowRight, FileText, FolderOpen, Terminal, Key, Cloud, Layers } from "lucide-react";
import { docsData } from "@/data/docs";

const categoryIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  "Getting Started": FileText,
  "Workspace": FolderOpen,
  "Editor": Terminal,
  "Security": Key,
  "Cloud": Cloud,
  "Advanced": Layers,
};

export const metadata = {
  title: "Documentation",
};

export default function DocsIndexPage() {
  return (
    <div className="container-page section">
      <header className="mb-12 max-w-3xl">
        <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-400">
          Documentation
        </p>
        <h1 className="text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
          Freefall IDE Docs
        </h1>
        <p className="mt-4 text-lg text-[var(--text-secondary)] leading-relaxed">
          Learn how to set up Freefall IDE on Android, organize projects, and streamline your mobile coding workflow.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {docsData.map((doc) => {
          const Icon = categoryIcons[doc.category] || FileText;
          return (
            <Link
              key={doc.slug}
              href={`/docs/${doc.slug}`}
              className="card-interactive p-6 group"
            >
              <div className="mb-4 flex items-center gap-2">
                <span className="badge-primary">{doc.category}</span>
                <Icon className="ml-auto h-5 w-5 text-[var(--text-muted)] group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors" aria-hidden="true" />
              </div>
              <h2 className="mb-2 text-xl font-semibold text-[var(--text-primary)] group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                {doc.title}
              </h2>
              <p className="mb-4 text-[var(--text-secondary)] leading-relaxed line-clamp-3">
                {doc.description}
              </p>
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-600 dark:text-brand-400">
                Read guide
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}