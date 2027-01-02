import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, ChevronRight } from "lucide-react";
import { getTutorialBySlug, tutorialsData } from "@/data/tutorials";
import { CodeBlock } from "@/components/CodeBlock";

export function generateStaticParams() {
  return tutorialsData.map((t) => ({ slug: t.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const tutorial = getTutorialBySlug(params.slug);
  return {
    title: tutorial ? tutorial.title : "Not Found",
    description: tutorial?.summary,
  };
}

export default function TutorialDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const tutorial = getTutorialBySlug(params.slug);

  if (!tutorial) {
    notFound();
  }

  return (
    <div className="container-page section">
      <Link
        href="/tutorials"
        className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors mb-8"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to Tutorials
      </Link>

      <header className="mb-12 space-y-3 border-b border-[var(--border-color)] pb-8">
        <div className="flex items-center gap-3 text-sm">
          <span className="badge-primary">{tutorial.category}</span>
          <span className="inline-flex items-center gap-1 text-[var(--text-muted)]">
            <Clock className="h-4 w-4" aria-hidden="true" />
            {tutorial.duration}
          </span>
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
          {tutorial.title}
        </h1>
        <p className="text-lg text-[var(--text-secondary)] leading-relaxed max-w-3xl">
          {tutorial.summary}
        </p>
      </header>

      <ol className="space-y-8">
        {tutorial.steps.map((step, index) => (
          <li key={step.title} className="space-y-4">
            <div className="flex items-start gap-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--brand-light)] text-brand-600 dark:text-brand-400 font-bold text-lg font-mono">
                {index + 1}
              </span>
              <div>
                <h2 className="text-xl font-semibold text-[var(--text-primary)]">{step.title}</h2>
                <p className="mt-1 text-[var(--text-secondary)] leading-relaxed">{step.description}</p>
              </div>
            </div>
            {step.code && (
              <CodeBlock
                title={step.code.title}
                language={step.code.language}
                content={step.code.content}
              />
            )}
          </li>
        ))}
      </ol>

      <nav className="mt-12 flex items-center justify-between border-t border-[var(--border-color)] pt-8" aria-label="Tutorial navigation">
        <Link
          href="/tutorials"
          className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
        >
          <ChevronRight className="h-4 w-4 rotate-180" aria-hidden="true" />
          All Tutorials
        </Link>
        <Link
          href="/docs"
          className="inline-flex items-center gap-2 text-sm font-medium text-brand-600 dark:text-brand-400 hover:text-brand-500 dark:hover:text-brand-300 transition-colors"
        >
          Documentation
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </nav>
    </div>
  );
}