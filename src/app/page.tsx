import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Layers,
  Smartphone,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";
import { docsData } from "@/data/docs";
import { tutorialsData } from "@/data/tutorials";

const features = [
  {
    icon: Smartphone,
    title: "Built for Android",
    description:
      "Touch-first editor, quick symbol bar, and smooth gesture navigation crafted specifically for phones and tablets.",
  },
  {
    icon: Layers,
    title: "Shadow Staging",
    description:
      "Review diffs safely in an isolated buffer before committing edits to disk, keeping your repository clean.",
  },
  {
    icon: Zap,
    title: "Offline & Fast",
    description:
      "Browse files, search symbols, and keep shipping code even when you are offline or on the move.",
  },
];

export default function HomePage() {
  return (
    <div className="relative overflow-hidden">
      {/* Background radial spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-40 -z-10 flex justify-center overflow-hidden blur-3xl"
      >
        <div className="h-[360px] w-[720px] rounded-full bg-gradient-to-tr from-brand-600/25 via-indigo-500/20 to-purple-500/15 opacity-70" />
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Hero */}
        <section className="relative py-20 sm:py-28 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-brand-500/30 bg-brand-600/10 px-3.5 py-1.5 text-xs font-medium text-brand-300 shadow-sm backdrop-blur-sm mb-6">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-400 animate-pulse" />
            Official Help &amp; Documentation
          </div>

          <h1 className="mx-auto max-w-3xl text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
            Code anywhere with{" "}
            <span className="bg-gradient-to-r from-brand-300 via-brand-400 to-indigo-300 bg-clip-text text-transparent">
              Freefall IDE
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base sm:text-lg text-slate-400 leading-relaxed">
            Everything you need to install, customize, and master the first
            mobile-native IDE engineered exclusively for Android.
          </p>

          <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <Link
              href="/docs/getting-started"
              className="glow-brand inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-brand-600 px-6 py-3 text-sm font-semibold text-white hover:bg-brand-500 transition-all"
            >
              Read the Docs
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/tutorials"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-surface-border bg-surface-card/80 px-6 py-3 text-sm font-semibold text-slate-200 hover:border-slate-600 hover:bg-surface-card hover:text-white transition-all"
            >
              <BookOpen className="h-4 w-4" />
              Browse Tutorials
            </Link>
            <Link
              href="/assistant"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-brand-500/30 bg-brand-600/10 px-6 py-3 text-sm font-semibold text-brand-300 hover:bg-brand-600/20 hover:text-white transition-all"
            >
              <Sparkles className="h-4 w-4" />
              Ask Freefall AI
            </Link>
          </div>
        </section>

        {/* Feature Highlights */}
        <section className="py-12 border-t border-surface-border/70">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="group rounded-2xl border border-surface-border bg-surface-card/60 p-6 backdrop-blur-sm transition-all hover:border-brand-500/40 hover:bg-surface-card/90"
                >
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-600/15 border border-brand-500/20 text-brand-400 group-hover:scale-105 transition-transform">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h2 className="text-lg font-semibold text-white">
                    {feature.title}
                  </h2>
                  <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Quick Links */}
        <section className="py-14 border-t border-surface-border/70 grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <Terminal className="h-5 w-5 text-brand-400" />
                Documentation Guides
              </h2>
              <Link
                href="/docs"
                className="text-xs font-medium text-brand-400 hover:text-brand-300"
              >
                View all →
              </Link>
            </div>
            <div className="space-y-3">
              {docsData.map((doc) => (
                <Link
                  key={doc.slug}
                  href={`/docs/${doc.slug}`}
                  className="group flex items-center justify-between rounded-xl border border-surface-border bg-surface-card/50 p-4 hover:border-brand-500/50 hover:bg-surface-card/80 transition-all"
                >
                  <div>
                    <p className="font-semibold text-white group-hover:text-brand-300 transition-colors">
                      {doc.title}
                    </p>
                    <p className="mt-1 text-xs text-slate-400 leading-relaxed">
                      {doc.description}
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-slate-500 group-hover:translate-x-0.5 group-hover:text-brand-400 transition-all" />
                </Link>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-brand-400" />
                Featured Tutorials
              </h2>
              <Link
                href="/tutorials"
                className="text-xs font-medium text-brand-400 hover:text-brand-300"
              >
                View all →
              </Link>
            </div>
            <div className="space-y-3">
              {tutorialsData.map((tutorial) => (
                <Link
                  key={tutorial.slug}
                  href={`/tutorials/${tutorial.slug}`}
                  className="group block rounded-xl border border-surface-border bg-surface-card/50 p-4 hover:border-brand-500/50 hover:bg-surface-card/80 transition-all"
                >
                  <div className="flex items-center justify-between text-xs text-slate-400 mb-1.5">
                    <span className="rounded-full bg-brand-600/20 px-2.5 py-0.5 font-medium text-brand-300">
                      {tutorial.category}
                    </span>
                    <span>{tutorial.duration}</span>
                  </div>
                  <p className="font-semibold text-white group-hover:text-brand-300 transition-colors">
                    {tutorial.title}
                  </p>
                  <p className="mt-1 text-xs text-slate-400 leading-relaxed">
                    {tutorial.summary}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
