import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { docsData } from "@/data/docs";

export const metadata = {
  title: "Documentation",
};

export default function DocsIndexPage() {
  return (
    <div className="space-y-8">
      <header className="space-y-3 border-b border-surface-border pb-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-brand-400">
          Documentation
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-white">
          Freefall IDE Docs
        </h1>
        <p className="text-slate-400 max-w-2xl leading-relaxed">
          Learn how to set up Freefall IDE on Android, organize projects, and
          streamline your mobile coding workflow.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {docsData.map((doc) => (
          <Link
            key={doc.slug}
            href={`/docs/${doc.slug}`}
            className="group rounded-xl border border-surface-border bg-surface-card/70 p-5 hover:border-brand-500/50 transition-colors"
          >
            <p className="text-xs text-brand-300 font-medium mb-1">
              {doc.category}
            </p>
            <h2 className="text-lg font-semibold text-white group-hover:text-brand-300 transition-colors">
              {doc.title}
            </h2>
            <p className="mt-2 text-sm text-slate-400 leading-relaxed">
              {doc.description}
            </p>
            <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-brand-400">
              Read guide <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
