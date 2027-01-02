import Link from "next/link";
import { ArrowRight, Clock, Layers, Smartphone, Globe, Database } from "lucide-react";
import { tutorialsData } from "@/data/tutorials";

const categoryIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  "Getting Started": Layers,
  "Mobile Development": Smartphone,
  "Web Development": Globe,
  "Backend": Database,
};

export const metadata = {
  title: "Tutorials",
  description: "Step-by-step tutorials for building apps inside Freefall IDE.",
};

export default function TutorialsPage() {
  return (
    <div className="container-page section">
      <header className="mb-12 max-w-3xl">
        <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-400">
          Tutorials
        </p>
        <h1 className="text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
          Step-by-Step Guides
        </h1>
        <p className="mt-4 text-lg text-[var(--text-secondary)] leading-relaxed">
          Practical walkthroughs to help you build, organize, and ship projects from your Android device using Freefall IDE.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {tutorialsData.map((tutorial) => {
          const Icon = categoryIcons[tutorial.category] || Layers;
          return (
            <Link
              key={tutorial.slug}
              href={`/tutorials/${tutorial.slug}`}
              className="card-interactive p-6 group"
            >
              <div className="mb-4 flex items-center gap-2">
                <span className="badge-primary">{tutorial.category}</span>
                <Icon className="ml-auto h-5 w-5 text-[var(--text-muted)] group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors" aria-hidden="true" />
              </div>
              <h2 className="mb-2 text-xl font-semibold text-[var(--text-primary)] group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                {tutorial.title}
              </h2>
              <p className="mb-4 text-[var(--text-secondary)] leading-relaxed line-clamp-3">
                {tutorial.summary}
              </p>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-600 dark:text-brand-400">
                  Start tutorial
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
                <span className="inline-flex items-center gap-1 text-sm text-[var(--text-muted)]">
                  <Clock className="h-4 w-4" aria-hidden="true" />
                  {tutorial.duration}
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}