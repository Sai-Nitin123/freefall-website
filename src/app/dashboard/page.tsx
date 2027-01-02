import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { QuickStartDashboard } from "@/components/QuickStartDashboard";

export const metadata: Metadata = {
  title: "Dashboard",
  description:
    "Interactive Freefall IDE control plane dashboard for workspaces, telemetry, runtime services, and cloud builds.",
};

export default function DashboardPage() {
  return (
    <div className="min-h-screen pt-20 pb-16 bg-[var(--bg-canvas)]">
      <div className="container-page space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="badge-brand mb-2">Control Plane</span>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
              Freefall Workspace Dashboard
            </h1>
            <p className="text-sm text-[var(--text-secondary)] mt-1">
              Monitor runtime services, inspect build telemetry, and jump straight into docs.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/docs" className="btn-secondary text-xs px-3.5 py-2">
              <BookOpen className="h-3.5 w-3.5" />
              Browse Docs
            </Link>
            <Link href="/tutorials" className="btn-primary text-xs px-3.5 py-2">
              Tutorials
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <QuickStartDashboard />
      </div>
    </div>
  );
}
