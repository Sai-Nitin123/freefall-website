import Link from "next/link";
import { ArrowRight, Download, LayoutDashboard, Smartphone, Terminal, Layers, Zap, CheckCircle } from "lucide-react";
import { siteConfig } from "@/data/site";
import { QuickStartDashboard } from "@/components/QuickStartDashboard";

const features = [
  {
    icon: Smartphone,
    title: "Native Android",
    description: "Built exclusively for Android — no desktop baggage, no compromises. Runs on Termux, UserLAnd, and native Linux environments.",
  },
  {
    icon: Terminal,
    title: "Full Terminal",
    description: "Complete shell access with fish, zsh, or bash. Git, SSH, Docker, and your favorite CLI tools work out of the box.",
  },
  {
    icon: Layers,
    title: "Workspace Management",
    description: "Multi-project workspaces, file trees, tabs, split views, and persistent sessions — everything you expect from a desktop IDE.",
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Optimized for mobile hardware. Cold start in milliseconds, minimal memory footprint, and battery-conscious background behavior.",
  },
];

const stats = [
  { label: "Cold Start", value: "< 500ms" },
  { label: "Memory", value: "< 50MB base" },
  { label: "Architectures", value: "arm64, x86_64" },
  { label: "Open Source", value: "MIT License" },
];

export default function HomePage() {
  return (
    <>
      <section className="section relative overflow-hidden" aria-labelledby="hero-heading">
        <div className="container-page">
          <div className="mx-auto max-w-4xl text-center">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-[var(--brand-light)] px-3 py-1 text-sm font-medium text-brand-700 dark:text-brand-300 animate-fade-in">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-500 opacity-75" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-brand-500" />
              </span>
              Version 1.2.0 released — Workspace tabs & LSP support
            </p>
            <h1 id="hero-heading" className="mb-6 text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl animate-slide-up">
              The IDE <span className="text-gradient-brand">built for Android</span>
            </h1>
            <p className="mb-10 text-lg text-[var(--text-secondary)] max-w-2xl mx-auto animate-slide-up" style={{ animationDelay: "100ms" }}>
              {siteConfig.tagline} Write, build, and ship code from your phone or tablet — no desktop required.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up" style={{ animationDelay: "200ms" }}>
              <Link
                href="/dashboard"
                className="btn-primary w-full sm:w-auto"
              >
                <LayoutDashboard className="h-4 w-4" />
                Open Dashboard
              </Link>
              <Link
                href="/docs/getting-started"
                className="btn-secondary w-full sm:w-auto"
              >
                Get Started
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="https://github.com/freefall-ide/freefall/releases"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost w-full sm:w-auto"
              >
                <Download className="h-4 w-4" />
                Download APK
              </Link>
            </div>
          </div>

          <div className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-4 animate-slide-up" style={{ animationDelay: "300ms" }}>
            {stats.map((stat) => (
              <div key={stat.label} className="text-center p-4">
                <div className="text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">{stat.value}</div>
                <div className="mt-1 text-sm text-[var(--text-muted)]">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Subtle background pattern */}
        <div className="pointer-events-none absolute inset-0 -z-10 opacity-50" aria-hidden="true">
          <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <defs>
              <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                <path d="M 10 0 L 0 0 0 10" fill="none" stroke="currentColor" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>
      </section>

      <section className="section pt-4" aria-labelledby="dashboard-preview-heading">
        <div className="container-page">
          <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="badge-brand mb-2">Interactive Console</span>
              <h2 id="dashboard-preview-heading" className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
                Workspace &amp; Telemetry Dashboard
              </h2>
              <p className="mt-1 text-sm sm:text-base text-[var(--text-secondary)]">
                Inspect live builds, runtime services, and staging sync from one clean view.
              </p>
            </div>
            <Link href="/dashboard" className="btn-secondary self-start text-xs px-3.5 py-2">
              Launch Full View
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <QuickStartDashboard embedded />
        </div>
      </section>

      <section className="section bg-[var(--bg-surface)]" aria-labelledby="features-heading">
        <div className="container-page">
          <header className="mb-16 text-center max-w-2xl mx-auto">
            <h2 id="features-heading" className="text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Everything you need to <span className="text-brand-600 dark:text-brand-400">code on mobile</span>
            </h2>
            <p className="mt-4 text-lg text-[var(--text-secondary)]">
              Freefall IDE brings desktop-class development to Android without the bloat.
            </p>
          </header>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <article
                key={feature.title}
                className="card-interactive p-6 group"
              >
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--brand-light)] text-brand-600 dark:text-brand-400 transition-colors group-hover:bg-brand-600 group-hover:text-white">
                  <feature.icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-[var(--text-primary)]">{feature.title}</h3>
                <p className="text-[var(--text-secondary)] leading-relaxed">{feature.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="quickstart-heading">
        <div className="container-page">
          <header className="mb-12 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <h2 id="quickstart-heading" className="text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
                Start in <span className="text-brand-600 dark:text-brand-400">three steps</span>
              </h2>
              <p className="mt-2 text-lg text-[var(--text-secondary)]">
                From zero to coding in under a minute.
              </p>
            </div>
            <Link
              href="/docs/getting-started"
              className="btn-primary self-start"
            >
              View Full Guide
              <ArrowRight className="h-4 w-4" />
            </Link>
          </header>

          <ol className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {[
              {
                step: "01",
                title: "Install",
                description: "Download the APK from GitHub Releases or F-Droid. Install on Android 8.0+ (Termux not required).",
                icon: Download,
              },
              {
                step: "02",
                title: "Open & Grant",
                description: "Launch Freefall IDE. Grant storage permission when prompted — this enables project access.",
                icon: Smartphone,
              },
              {
                step: "03",
                title: "Create Project",
                description: "Tap \"New Project\", pick a template (Node, Python, Rust, Go, or blank), and start coding.",
                icon: CheckCircle,
              },
            ].map((item) => (
              <li key={item.step} className="relative">
                <div className="mb-4 flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--brand-light)] text-brand-600 dark:text-brand-400 font-bold text-lg font-mono">
                    {item.step}
                  </span>
                  <div>
                    <h3 className="font-semibold text-[var(--text-primary)]">{item.title}</h3>
                    <p className="text-sm text-[var(--text-muted)]">{item.description}</p>
                  </div>
                </div>
                <div className="absolute left-5 top-10 bottom-0 w-0.5 bg-[var(--border-color)] hidden sm:block" aria-hidden="true" />
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section bg-[var(--bg-surface)]" aria-labelledby="cta-heading">
        <div className="container-page">
          <div className="mx-auto max-w-3xl text-center p-8 sm:p-12 rounded-2xl bg-[var(--bg-canvas)] border border-[var(--border-color)]">
            <h2 id="cta-heading" className="text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Ready to code from anywhere?
            </h2>
            <p className="mt-4 text-lg text-[var(--text-secondary)]">
              Join thousands of developers building on Android. Free, open source, and made for mobile.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="https://github.com/freefall-ide/freefall/releases"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <Download className="h-4 w-4" />
                Download Latest Release
              </Link>
              <Link
                href="/docs"
                className="btn-secondary"
              >
                Browse Documentation
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}