import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock } from "lucide-react";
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
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <Link
        href="/tutorials"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-white mb-6"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Tutorials
      </Link>

      <header className="space-y-3 border-b border-surface-border pb-6 mb-8">
        <div className="flex items-center gap-3 text-xs">
          <span className="rounded-full bg-brand-600/20 px-2.5 py-0.5 font-medium text-brand-300">
            {tutorial.category}
          </span>
          <span className="inline-flex items-center gap-1 text-slate-400">
            <Clock className="h-3.5 w-3.5" />
            {tutorial.duration}
          </span>
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-white">
          {tutorial.title}
        </h1>
        <p className="text-slate-400 leading-relaxed">{tutorial.summary}</p>
      </header>

      <ol className="space-y-8">
        {tutorial.steps.map((step, index) => (
          <li
            key={step.title}
            className="rounded-xl border border-surface-border bg-surface-card/60 p-6"
          >
            <div className="flex items-center gap-3 mb-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-600/20 text-xs font-semibold text-brand-300">
                {index + 1}
              </span>
              <h2 className="text-lg font-semibold text-white">{step.title}</h2>
            </div>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {step.description}
            </p>
            {step.code && (
              <CodeBlock
                language={step.code.language}
                content={step.code.content}
              />
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}
