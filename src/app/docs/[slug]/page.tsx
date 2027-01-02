import { notFound } from "next/navigation";
import { docsData, getDocBySlug } from "@/data/docs";
import { CodeBlock } from "@/components/CodeBlock";
import { Copy, ChevronRight } from "lucide-react";
import Link from "next/link";

export function generateStaticParams() {
  return docsData.map((doc) => ({ slug: doc.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const doc = getDocBySlug(params.slug);
  return {
    title: doc ? doc.title : "Not Found",
    description: doc?.description,
  };
}

export default function DocDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const doc = getDocBySlug(params.slug);

  if (!doc) {
    notFound();
  }

  return (
    <div className="space-y-10">
      <header className="space-y-3 border-b border-[var(--border-color)] pb-8">
        <div className="flex items-center gap-2">
          <Link
            href="/docs"
            className="text-sm text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
          >
            Documentation
          </Link>
          <ChevronRight className="h-4 w-4 text-[var(--text-muted)]" aria-hidden="true" />
          <span className="badge-primary">{doc.category}</span>
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
          {doc.title}
        </h1>
        <p className="text-lg text-[var(--text-secondary)] leading-relaxed max-w-3xl">
          {doc.description}
        </p>
      </header>

      <div className="space-y-10">
        {doc.sections.map((section) => (
          <section key={section.heading} className="space-y-4">
            <h2 className="text-2xl font-semibold text-[var(--text-primary)]">
              {section.heading}
            </h2>
            <div className="prose prose-slate dark:prose-invert max-w-none space-y-4">
              {section.body.map((paragraph, idx) => (
                <p key={idx} className="text-[var(--text-secondary)] leading-relaxed">
                  {paragraph}
                </p>
              ))}
              {section.bullets && (
                <ul className="list-disc space-y-2 pl-6 text-[var(--text-secondary)]">
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              )}
              {section.code && (
                <CodeBlock
                  title={section.code.title}
                  language={section.code.language}
                  content={section.code.content}
                />
              )}
            </div>
          </section>
        ))}
      </div>

      <nav className="flex items-center justify-between border-t border-[var(--border-color)] pt-8" aria-label="Documentation navigation">
        <Link
          href="/docs"
          className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
        >
          <ChevronRight className="h-4 w-4 rotate-180" aria-hidden="true" />
          All Docs
        </Link>
        <Link
          href="/tutorials"
          className="inline-flex items-center gap-2 text-sm font-medium text-brand-600 dark:text-brand-400 hover:text-brand-500 dark:hover:text-brand-300 transition-colors"
        >
          Tutorials
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </nav>
    </div>
  );
}