import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { tutorialsData } from "@/data/tutorials";

export const metadata = {
  title: "Tutorials",
  description: "Step-by-step tutorials for building apps inside Freefall IDE.",
};

export default function TutorialsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <header className="space-y-3 border-b border-surface-border pb-6 mb-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-brand-400">
          Tutorials
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-white">
          Step-by-Step Guides
        </h1>
        <p className="text-slate-400 max-w-2xl leading-relaxed">
          Practical walkthroughs to help you build, organize, and ship projects
          from your Android device using Freefall IDE.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {tutorialsData.map((tutorial) => (
          <Link
            key={tutorial.slug}
            href={`/tutorials/${tutorial.slug}`}
            className="group flex flex-col rounded-xl border border-surface-border bg-surface-card/70 p-6 hover:border-brand-500/50 transition-colors"
          >
            <div className="flex items-center justify-between text-xs mb-3">
              <span className="rounded-full bg-brand-600/20 px-2.5 py-0.5 font-medium text-brand-300">
                {tutorial.category}
              </span>
              <span className="inline-flex items-center gap-1 text-slate-400">
                <Clock className="h-3.5 w-3.5" />
                {tutorial.duration}
              </span>
            </div>
            <h2 className="text-lg font-semibold text-white group-hover:text-brand-300 transition-colors">
              {tutorial.title}
            </h2>
            <p className="mt-2 flex-1 text-sm text-slate-400 leading-relaxed">
              {tutorial.summary}
            </p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-brand-400">
              Start tutorial <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
