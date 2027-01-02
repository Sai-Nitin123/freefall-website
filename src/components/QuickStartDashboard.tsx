"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Activity,
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Cloud,
  Cpu,
  FolderGit2,
  KeyRound,
  Layers,
  LayoutDashboard,
  Plus,
  RefreshCw,
  Search,
  Server,
  ShieldCheck,
  Sparkles,
  Terminal,
  X,
} from "lucide-react";

type TimeRange = "24h" | "7d" | "30d";
type ChartMetric = "requests" | "builds" | "latency";
type NavTab = "overview" | "services" | "workspaces" | "security";
type ActivityFilter = "all" | "deploy" | "sync" | "auth";

interface StatCard {
  id: string;
  label: string;
  value: Record<TimeRange, string>;
  change: Record<TimeRange, string>;
  positive: boolean;
  sparkline: number[];
  accent: string;
}

interface ServiceItem {
  id: string;
  name: string;
  region: string;
  status: "healthy" | "degraded" | "maintenance";
  uptime: string;
  latency: string;
  load: number;
}

interface ActivityItem {
  id: string;
  category: Exclude<ActivityFilter, "all">;
  actor: string;
  action: string;
  target: string;
  time: string;
  status: "success" | "warning" | "info";
}

interface WorkspaceItem {
  id: string;
  name: string;
  branch: string;
  devices: number;
  status: "synced" | "building";
  updated: string;
}

const KPI_CARDS: StatCard[] = [
  {
    id: "requests",
    label: "API Requests",
    value: { "24h": "48.2k", "7d": "312.4k", "30d": "1.28M" },
    change: { "24h": "+12.4%", "7d": "+18.2%", "30d": "+24.1%" },
    positive: true,
    sparkline: [28, 34, 31, 45, 42, 58, 54, 67, 72, 69, 82, 88],
    accent: "#6366f1",
  },
  {
    id: "latency",
    label: "Avg Latency",
    value: { "24h": "142ms", "7d": "138ms", "30d": "149ms" },
    change: { "24h": "-8.1%", "7d": "-11.4%", "30d": "-5.2%" },
    positive: true,
    sparkline: [72, 68, 65, 69, 58, 54, 52, 48, 49, 44, 42, 39],
    accent: "#10b981",
  },
  {
    id: "success",
    label: "Build Success",
    value: { "24h": "99.8%", "7d": "99.6%", "30d": "99.4%" },
    change: { "24h": "+0.4%", "7d": "+0.7%", "30d": "+1.1%" },
    positive: true,
    sparkline: [91, 93, 94, 92, 95, 96, 97, 96, 98, 99, 98, 99.8],
    accent: "#06b6d4",
  },
  {
    id: "sandboxes",
    label: "Active Sandboxes",
    value: { "24h": "14", "7d": "28", "30d": "46" },
    change: { "24h": "+3 live", "7d": "+9 live", "30d": "+16 live" },
    positive: true,
    sparkline: [6, 8, 7, 10, 9, 11, 10, 12, 11, 13, 12, 14],
    accent: "#8b5cf6",
  },
];

const CHART_SERIES: Record<
  ChartMetric,
  Record<TimeRange, { points: number[]; labels: string[]; unit: string; peak: string }>
> = {
  requests: {
    "24h": {
      points: [32, 41, 38, 52, 49, 64, 71, 66, 84, 79, 92, 88],
      labels: ["00:00", "02:00", "04:00", "06:00", "08:00", "10:00", "12:00", "14:00", "16:00", "18:00", "20:00", "22:00"],
      unit: "k req/h",
      peak: "9.2k/hr",
    },
    "7d": {
      points: [44, 51, 48, 63, 72, 68, 86, 82, 91, 87, 95, 93],
      labels: ["Mon", "Mon PM", "Tue", "Tue PM", "Wed", "Wed PM", "Thu", "Thu PM", "Fri", "Fri PM", "Sat", "Sun"],
      unit: "k req/d",
      peak: "54.8k/d",
    },
    "30d": {
      points: [28, 35, 42, 39, 54, 59, 67, 64, 78, 83, 89, 96],
      labels: ["W1", "D4", "D7", "D10", "D13", "D16", "D19", "D22", "D25", "D27", "D29", "Today"],
      unit: "k req",
      peak: "68.4k",
    },
  },
  builds: {
    "24h": {
      points: [14, 19, 12, 26, 33, 29, 44, 51, 46, 62, 58, 69],
      labels: ["00:00", "02:00", "04:00", "06:00", "08:00", "10:00", "12:00", "14:00", "16:00", "18:00", "20:00", "22:00"],
      unit: "CI runs",
      peak: "69 runs",
    },
    "7d": {
      points: [22, 31, 29, 42, 48, 53, 61, 57, 74, 79, 82, 88],
      labels: ["Mon", "Mon PM", "Tue", "Tue PM", "Wed", "Wed PM", "Thu", "Thu PM", "Fri", "Fri PM", "Sat", "Sun"],
      unit: "CI runs",
      peak: "88 runs",
    },
    "30d": {
      points: [18, 25, 34, 41, 46, 52, 60, 68, 72, 81, 86, 94],
      labels: ["W1", "D4", "D7", "D10", "D13", "D16", "D19", "D22", "D25", "D27", "D29", "Today"],
      unit: "CI runs",
      peak: "340 runs",
    },
  },
  latency: {
    "24h": {
      points: [168, 162, 159, 174, 156, 148, 144, 149, 139, 142, 136, 134],
      labels: ["00:00", "02:00", "04:00", "06:00", "08:00", "10:00", "12:00", "14:00", "16:00", "18:00", "20:00", "22:00"],
      unit: "ms",
      peak: "134ms p50",
    },
    "7d": {
      points: [176, 169, 164, 158, 153, 149, 145, 147, 141, 138, 136, 135],
      labels: ["Mon", "Mon PM", "Tue", "Tue PM", "Wed", "Wed PM", "Thu", "Thu PM", "Fri", "Fri PM", "Sat", "Sun"],
      unit: "ms",
      peak: "135ms p50",
    },
    "30d": {
      points: [184, 178, 171, 166, 161, 155, 152, 148, 145, 143, 140, 138],
      labels: ["W1", "D4", "D7", "D10", "D13", "D16", "D19", "D22", "D25", "D27", "D29", "Today"],
      unit: "ms",
      peak: "138ms p50",
    },
  },
};

const INITIAL_SERVICES: ServiceItem[] = [
  { id: "gw", name: "API Gateway", region: "us-east-1", status: "healthy", uptime: "99.99%", latency: "38ms", load: 42 },
  { id: "auth", name: "Auth & BYOK Vault", region: "global-edge", status: "healthy", uptime: "99.98%", latency: "24ms", load: 31 },
  { id: "agent", name: "Agent Runner", region: "android-arm64", status: "healthy", uptime: "99.95%", latency: "118ms", load: 64 },
  { id: "staging", name: "Shadow Staging", region: "local-sandbox", status: "healthy", uptime: "100%", latency: "9ms", load: 27 },
  { id: "sync", name: "Tailscale Relay", region: "p2p-mesh", status: "degraded", uptime: "98.40%", latency: "194ms", load: 78 },
  { id: "ci", name: "GitHub Actions CI", region: "ubuntu-latest", status: "healthy", uptime: "99.92%", latency: "82ms", load: 51 },
];

const INITIAL_ACTIVITIES: ActivityItem[] = [
  { id: "a1", category: "deploy", actor: "Freefall CI", action: "Built signed APK artifact", target: "app-debug.apk", time: "2m ago", status: "success" },
  { id: "a2", category: "sync", actor: "Pixel 9 Pro", action: "Staged 4 file diffs", target: "QuickStartDashboard.tsx", time: "9m ago", status: "info" },
  { id: "a3", category: "auth", actor: "BYOK Vault", action: "Verified provider key", target: "Gemini 2.5 Flash", time: "24m ago", status: "success" },
  { id: "a4", category: "sync", actor: "PC Companion", action: "High relay jitter detected", target: "INV-4921", time: "41m ago", status: "warning" },
  { id: "a5", category: "deploy", actor: "GitHub Pages", action: "Published static export", target: "main@3f8c2a", time: "1h ago", status: "success" },
];

const INITIAL_WORKSPACES: WorkspaceItem[] = [
  { id: "w1", name: "freefall-ide-docs", branch: "main", devices: 2, status: "synced", updated: "Just now" },
  { id: "w2", name: "compose-notes-apk", branch: "feat/sync", devices: 3, status: "building", updated: "4m ago" },
  { id: "w3", name: "fastapi-gateway", branch: "prod", devices: 1, status: "synced", updated: "2h ago" },
];

function buildSmoothPath(coords: { x: number; y: number }[]): string {
  if (coords.length === 0) return "";
  if (coords.length === 1) return `M ${coords[0].x} ${coords[0].y}`;
  let path = `M ${coords[0].x} ${coords[0].y}`;
  for (let i = 0; i < coords.length - 1; i++) {
    const p0 = coords[i];
    const p1 = coords[i + 1];
    const cx = (p0.x + p1.x) / 2;
    path += ` C ${cx} ${p0.y}, ${cx} ${p1.y}, ${p1.x} ${p1.y}`;
  }
  return path;
}

export function QuickStartDashboard({ embedded = false }: { embedded?: boolean }) {
  const [activeNav, setActiveNav] = useState<NavTab>("overview");
  const [timeRange, setTimeRange] = useState<TimeRange>("24h");
  const [chartMetric, setChartMetric] = useState<ChartMetric>("requests");
  const [searchQuery, setSearchQuery] = useState("");
  const [activityFilter, setActivityFilter] = useState<ActivityFilter>("all");
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(8);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastSynced, setLastSynced] = useState("Just now");
  const [workspaces, setWorkspaces] = useState<WorkspaceItem[]>(INITIAL_WORKSPACES);
  const [showNewModal, setShowNewModal] = useState(false);
  const [newWorkspaceName, setNewWorkspaceName] = useState("");
  const [newWorkspaceBranch, setNewWorkspaceBranch] = useState("main");

  const activeSeries = CHART_SERIES[chartMetric][timeRange];

  const chartGeometry = useMemo(() => {
    const width = 640;
    const height = 210;
    const padX = 18;
    const padTop = 20;
    const padBottom = 18;
    const values = activeSeries.points;
    const minVal = Math.min(...values);
    const maxVal = Math.max(...values);
    const span = Math.max(maxVal - minVal, 1);

    const coords = values.map((val, idx) => {
      const x = padX + (idx / (values.length - 1)) * (width - padX * 2);
      const normalized = (val - minVal) / span;
      const y = height - padBottom - normalized * (height - padTop - padBottom);
      return { x, y, val, label: activeSeries.labels[idx] };
    });

    const linePath = buildSmoothPath(coords);
    const areaPath = `${linePath} L ${coords[coords.length - 1].x} ${height - padBottom} L ${coords[0].x} ${height - padBottom} Z`;

    return { width, height, padBottom, coords, linePath, areaPath };
  }, [activeSeries]);

  const filteredServices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return INITIAL_SERVICES;
    return INITIAL_SERVICES.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.region.toLowerCase().includes(q) ||
        s.status.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const filteredActivities = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return INITIAL_ACTIVITIES.filter((item) => {
      const matchesCat = activityFilter === "all" || item.category === activityFilter;
      const matchesSearch =
        !q ||
        item.action.toLowerCase().includes(q) ||
        item.target.toLowerCase().includes(q) ||
        item.actor.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [activityFilter, searchQuery]);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      setLastSynced("Updated 1s ago");
    }, 450);
  };

  const handleCreateWorkspace = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = newWorkspaceName.trim().toLowerCase().replace(/\s+/g, "-");
    if (!cleaned) return;
    setWorkspaces((prev) => [
      {
        id: `w-${Date.now()}`,
        name: cleaned,
        branch: newWorkspaceBranch.trim() || "main",
        devices: 1,
        status: "synced",
        updated: "Just now",
      },
      ...prev,
    ]);
    setNewWorkspaceName("");
    setShowNewModal(false);
    setActiveNav("workspaces");
  };

  const activePoint =
    hoveredIdx !== null && chartGeometry.coords[hoveredIdx]
      ? chartGeometry.coords[hoveredIdx]
      : chartGeometry.coords[chartGeometry.coords.length - 1];

  return (
    <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] shadow-xl overflow-hidden">
      <div className="flex flex-col lg:flex-row">
        {/* Left Navigation Rail */}
        <aside className="lg:w-60 shrink-0 border-b lg:border-b-0 lg:border-r border-[var(--border-color)] bg-[var(--bg-canvas)]/70 p-4 flex flex-col justify-between gap-4">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2 px-2 py-1.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-color)]">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="h-8 w-8 rounded-lg bg-brand-600/15 border border-brand-500/30 flex items-center justify-center text-brand-500 shrink-0">
                  <Terminal className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[var(--text-primary)] truncate">
                    Freefall Cloud
                  </p>
                  <div className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-[11px] font-mono text-[var(--text-muted)]">
                      prod · v1.2
                    </span>
                  </div>
                </div>
              </div>
              <span className="px-1.5 py-0.5 text-[10px] font-mono font-medium rounded bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                LIVE
              </span>
            </div>

            <nav
              aria-label="Dashboard sections"
              className="flex lg:flex-col gap-1 overflow-x-auto pb-1 lg:pb-0"
            >
              {[
                { id: "overview" as const, label: "Overview", icon: LayoutDashboard },
                { id: "services" as const, label: "Services", icon: Server },
                { id: "workspaces" as const, label: "Workspaces", icon: FolderGit2 },
                { id: "security" as const, label: "Security & Keys", icon: ShieldCheck },
              ].map((item) => {
                const Icon = item.icon;
                const active = activeNav === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveNav(item.id)}
                    className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
                      active
                        ? "bg-brand-600/15 text-brand-500 border border-brand-500/25 shadow-sm"
                        : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-muted)] border border-transparent"
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="hidden lg:block pt-3 border-t border-[var(--border-color)] space-y-2">
            <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-color)] p-3">
              <div className="flex items-center justify-between text-[11px] text-[var(--text-muted)] mb-1.5">
                <span>Shadow Buffer</span>
                <span className="font-mono text-emerald-500">98% free</span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-[var(--bg-muted)] overflow-hidden">
                <div className="h-full w-1/4 rounded-full bg-gradient-to-r from-brand-500 to-emerald-400" />
              </div>
            </div>
            {embedded ? (
              <Link
                href="/dashboard"
                className="flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-muted)] transition-colors"
              >
                <span>Open Full Console</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            ) : (
              <Link
                href="/docs"
                className="flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-muted)] transition-colors"
              >
                <span>Read Documentation</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            )}
          </div>
        </aside>

        {/* Main Workspace Content */}
        <div className="flex-1 min-w-0 p-4 sm:p-6 space-y-5">
          {/* Top Utility Toolbar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[var(--border-color)]">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-[var(--text-primary)]">
                  {activeNav === "overview" && "Workspace Overview"}
                  {activeNav === "services" && "Runtime Services"}
                  {activeNav === "workspaces" && "Active Workspaces"}
                  {activeNav === "security" && "Security & BYOK Vault"}
                </h2>
                <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-mono bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  All systems nominal
                </span>
              </div>
              <p className="text-xs text-[var(--text-muted)] mt-0.5">
                Last synced: <span className="font-mono text-[var(--text-secondary)]">{lastSynced}</span>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="relative flex-1 sm:flex-initial">
                <Search className="h-3.5 w-3.5 text-[var(--text-muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter services, logs..."
                  className="w-full sm:w-44 pl-8 pr-3 py-1.5 text-xs rounded-lg border border-[var(--border-color)] bg-[var(--bg-canvas)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-brand-500"
                />
              </div>

              <div className="inline-flex rounded-lg border border-[var(--border-color)] bg-[var(--bg-canvas)] p-0.5">
                {(["24h", "7d", "30d"] as const).map((range) => (
                  <button
                    key={range}
                    type="button"
                    onClick={() => setTimeRange(range)}
                    className={`px-2.5 py-1 rounded-md text-xs font-mono font-medium transition-colors ${
                      timeRange === range
                        ? "bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-sm border border-[var(--border-color)]"
                        : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {range}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={handleRefresh}
                className="inline-flex items-center justify-center h-8 w-8 rounded-lg border border-[var(--border-color)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
                title="Refresh metrics"
                aria-label="Refresh metrics"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${isRefreshing ? "animate-spin text-brand-500" : ""}`} />
              </button>

              <button
                type="button"
                onClick={() => setShowNewModal(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-brand-600 hover:bg-brand-700 text-white transition-colors shadow-sm"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>New Workspace</span>
              </button>
            </div>
          </div>

          {/* KPI Metric Strip */}
          <div className="grid grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4">
            {KPI_CARDS.map((card) => {
              const max = Math.max(...card.sparkline);
              const min = Math.min(...card.sparkline);
              const span = Math.max(max - min, 1);
              const pts = card.sparkline
                .map((v, i) => {
                  const x = (i / (card.sparkline.length - 1)) * 72;
                  const y = 24 - ((v - min) / span) * 20;
                  return `${x},${y}`;
                })
                .join(" ");

              return (
                <div
                  key={card.id}
                  className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-canvas)]/65 p-3.5 sm:p-4 hover:border-[var(--border-strong)] transition-colors"
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[11px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
                      {card.label}
                    </span>
                    <span className="inline-flex items-center px-1.5 py-0.5 rounded-md text-[11px] font-mono font-medium bg-emerald-500/10 text-emerald-500">
                      {card.change[timeRange]}
                    </span>
                  </div>
                  <div className="flex items-end justify-between gap-2">
                    <span className="text-xl sm:text-2xl font-semibold tracking-tight font-mono tabular-nums text-[var(--text-primary)]">
                      {card.value[timeRange]}
                    </span>
                    <svg width="72" height="26" viewBox="0 0 72 26" className="shrink-0 overflow-visible" aria-hidden="true">
                      <polyline
                        fill="none"
                        stroke={card.accent}
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        points={pts}
                      />
                    </svg>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Workspaces Quick View when activeNav === "workspaces" */}
          {activeNav === "workspaces" && (
            <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-canvas)]/65 p-4 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                  Synced Repositories ({workspaces.length})
                </h3>
                <Link
                  href="/docs/workspaces"
                  className="text-xs font-medium text-brand-500 hover:underline inline-flex items-center gap-1"
                >
                  Sync Guide <ArrowUpRight className="h-3 w-3" />
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {workspaces.map((ws) => (
                  <div
                    key={ws.id}
                    className="rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface)] p-3 flex flex-col justify-between gap-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-mono font-semibold text-[var(--text-primary)] truncate">
                        {ws.name}
                      </span>
                      <span
                        className={`px-1.5 py-0.5 rounded text-[10px] font-mono uppercase ${
                          ws.status === "synced"
                            ? "bg-emerald-500/10 text-emerald-500"
                            : "bg-amber-500/10 text-amber-500"
                        }`}
                      >
                        {ws.status}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-[var(--text-muted)]">
                      <span className="font-mono">{ws.branch}</span>
                      <span>{ws.devices} devices · {ws.updated}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Security Quick View when activeNav === "security" */}
          {activeNav === "security" && (
            <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-canvas)]/65 p-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface)] p-3">
                <div className="flex items-center gap-2 text-xs font-semibold text-[var(--text-primary)] mb-1">
                  <KeyRound className="h-4 w-4 text-brand-500" />
                  <span>Zero-Server BYOK</span>
                </div>
                <p className="text-xs text-[var(--text-secondary)]">
                  Provider API keys stay encrypted in your local Android keystore & session storage.
                </p>
              </div>
              <div className="rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface)] p-3">
                <div className="flex items-center gap-2 text-xs font-semibold text-[var(--text-primary)] mb-1">
                  <Layers className="h-4 w-4 text-emerald-500" />
                  <span>Shadow Staging</span>
                </div>
                <p className="text-xs text-[var(--text-secondary)]">
                  AI edits are isolated in staging until you review diffs and commit to disk.
                </p>
              </div>
              <div className="rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface)] p-3">
                <div className="flex items-center gap-2 text-xs font-semibold text-[var(--text-primary)] mb-1">
                  <ShieldCheck className="h-4 w-4 text-cyan-500" />
                  <span>Secret Redaction</span>
                </div>
                <p className="text-xs text-[var(--text-secondary)]">
                  Tokens and credentials are stripped before telemetry or CI logs leave the device.
                </p>
              </div>
            </div>
          )}

          {/* Middle Bento Row: Interactive Area Chart + Services Health */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
            {/* Interactive SVG Area Chart */}
            <div className="xl:col-span-2 rounded-xl border border-[var(--border-color)] bg-[var(--bg-canvas)]/65 p-4 flex flex-col justify-between">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                      Telemetry &amp; Build Volume
                    </h3>
                    <span className="px-2 py-0.5 rounded-md text-[11px] font-mono bg-brand-500/10 text-brand-500">
                      Peak {activeSeries.peak}
                    </span>
                  </div>
                  <p className="text-xs text-[var(--text-muted)] mt-0.5">
                    Hover or tap points to inspect exact {timeRange} readings
                  </p>
                </div>

                <div className="inline-flex rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface)] p-0.5 self-start">
                  {(
                    [
                      { id: "requests", label: "Requests" },
                      { id: "builds", label: "Builds" },
                      { id: "latency", label: "Latency" },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setChartMetric(tab.id)}
                      className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
                        chartMetric === tab.id
                          ? "bg-brand-600 text-white"
                          : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Active Tooltip Readout Bar */}
              <div className="flex items-center justify-between px-3 py-2 mb-2 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-color)] text-xs">
                <div className="flex items-center gap-2 text-[var(--text-secondary)]">
                  <Activity className="h-3.5 w-3.5 text-brand-500" />
                  <span>Window: <strong className="font-mono text-[var(--text-primary)]">{activePoint?.label}</strong></span>
                </div>
                <span className="font-mono font-semibold text-brand-500 tabular-nums">
                  {activePoint?.val} {activeSeries.unit}
                </span>
              </div>

              {/* Responsive Smooth Area SVG */}
              <div className="w-full overflow-hidden">
                <svg
                  viewBox={`0 0 ${chartGeometry.width} ${chartGeometry.height}`}
                  className="w-full h-48 sm:h-56 select-none"
                  role="img"
                  aria-label="Workspace telemetry chart"
                >
                  <defs>
                    <linearGradient id="freefallChartGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#6366f1" stopOpacity="0.34" />
                      <stop offset="100%" stopColor="#6366f1" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>

                  {/* Horizontal Dashed Gridlines */}
                  {[0.2, 0.45, 0.7, 0.92].map((ratio) => {
                    const y = chartGeometry.height * ratio;
                    return (
                      <line
                        key={ratio}
                        x1="12"
                        x2={chartGeometry.width - 12}
                        y1={y}
                        y2={y}
                        stroke="currentColor"
                        strokeOpacity="0.08"
                        strokeDasharray="4 4"
                      />
                    );
                  })}

                  <path d={chartGeometry.areaPath} fill="url(#freefallChartGrad)" />
                  <path
                    d={chartGeometry.linePath}
                    fill="none"
                    stroke="#6366f1"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />

                  {/* Interactive Points */}
                  {chartGeometry.coords.map((pt, idx) => {
                    const isActive = hoveredIdx === idx;
                    return (
                      <g
                        key={pt.label}
                        className="cursor-pointer"
                        onMouseEnter={() => setHoveredIdx(idx)}
                        onClick={() => setHoveredIdx(idx)}
                      >
                        {isActive && (
                          <line
                            x1={pt.x}
                            x2={pt.x}
                            y1={14}
                            y2={chartGeometry.height - chartGeometry.padBottom}
                            stroke="#6366f1"
                            strokeOpacity="0.35"
                            strokeDasharray="3 3"
                          />
                        )}
                        <circle
                          cx={pt.x}
                          cy={pt.y}
                          r={isActive ? 5 : 3}
                          fill={isActive ? "#6366f1" : "#11141c"}
                          stroke="#818cf8"
                          strokeWidth="2"
                        />
                        <circle cx={pt.x} cy={pt.y} r="14" fill="transparent" />
                      </g>
                    );
                  })}
                </svg>

                <div className="flex items-center justify-between px-2 pt-1 text-[10px] font-mono text-[var(--text-muted)]">
                  <span>{activeSeries.labels[0]}</span>
                  <span>{activeSeries.labels[Math.floor(activeSeries.labels.length / 3)]}</span>
                  <span>{activeSeries.labels[Math.floor((activeSeries.labels.length * 2) / 3)]}</span>
                  <span>{activeSeries.labels[activeSeries.labels.length - 1]}</span>
                </div>
              </div>
            </div>

            {/* Runtime Services Health */}
            <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-canvas)]/65 p-4 flex flex-col justify-between gap-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Cpu className="h-4 w-4 text-brand-500" />
                  <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                    System Services
                  </h3>
                </div>
                <span className="text-[11px] font-mono text-[var(--text-muted)]">
                  {filteredServices.length} nodes
                </span>
              </div>

              <div className="space-y-2">
                {filteredServices.length === 0 ? (
                  <p className="text-xs text-[var(--text-muted)] py-6 text-center">
                    No matching services for &ldquo;{searchQuery}&rdquo;
                  </p>
                ) : (
                  filteredServices.map((svc) => (
                    <div
                      key={svc.id}
                      className="rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface)] px-3 py-2.5 flex items-center justify-between gap-2 hover:border-[var(--border-strong)] transition-colors"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className={`h-2 w-2 rounded-full shrink-0 ${
                            svc.status === "healthy"
                              ? "bg-emerald-500"
                              : svc.status === "degraded"
                              ? "bg-amber-500 animate-pulse"
                              : "bg-slate-400"
                          }`}
                        />
                        <div className="min-w-0">
                          <p className="text-xs font-medium text-[var(--text-primary)] truncate">
                            {svc.name}
                          </p>
                          <p className="text-[10px] font-mono text-[var(--text-muted)] truncate">
                            {svc.region} · {svc.uptime}
                          </p>
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="inline-block px-1.5 py-0.5 rounded text-[11px] font-mono bg-[var(--bg-muted)] text-[var(--text-secondary)]">
                          {svc.latency}
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Bottom Bento Row: Recent Audit Feed + Quick Actions */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
            {/* Activity Feed */}
            <div className="xl:col-span-2 rounded-xl border border-[var(--border-color)] bg-[var(--bg-canvas)]/65 p-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-brand-500" />
                  <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                    Recent Activity
                  </h3>
                </div>
                <div className="inline-flex rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface)] p-0.5 self-start">
                  {(["all", "deploy", "sync", "auth"] as const).map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setActivityFilter(cat)}
                      className={`px-2 py-0.5 rounded text-[11px] font-medium capitalize transition-colors ${
                        activityFilter === cat
                          ? "bg-[var(--bg-muted)] text-[var(--text-primary)]"
                          : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="divide-y divide-[var(--border-color)]">
                {filteredActivities.length === 0 ? (
                  <p className="text-xs text-[var(--text-muted)] py-6 text-center">
                    No matching activity events.
                  </p>
                ) : (
                  filteredActivities.map((item) => (
                    <div
                      key={item.id}
                      className="py-2.5 flex items-center justify-between gap-3 text-xs"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        {item.status === "success" && (
                          <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                        )}
                        {item.status === "warning" && (
                          <AlertCircle className="h-4 w-4 text-amber-500 shrink-0" />
                        )}
                        {item.status === "info" && (
                          <Sparkles className="h-4 w-4 text-brand-500 shrink-0" />
                        )}
                        <div className="min-w-0">
                          <p className="text-[var(--text-primary)] truncate">
                            <span className="font-medium">{item.actor}</span>{" "}
                            <span className="text-[var(--text-secondary)]">{item.action}</span>
                          </p>
                          <p className="text-[11px] font-mono text-[var(--text-muted)] truncate">
                            {item.target}
                          </p>
                        </div>
                      </div>
                      <span className="text-[11px] font-mono text-[var(--text-muted)] shrink-0">
                        {item.time}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Quick Documentation Shortcuts */}
            <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-canvas)]/65 p-4 flex flex-col justify-between gap-3">
              <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                Quick Actions
              </h3>
              <div className="grid grid-cols-2 gap-2.5 flex-1">
                {[
                  {
                    title: "Workspaces",
                    desc: "INV-XXXX sync",
                    href: "/docs/workspaces",
                    icon: FolderGit2,
                  },
                  {
                    title: "API Keys",
                    desc: "BYOK setup",
                    href: "/docs/api-keys",
                    icon: KeyRound,
                  },
                  {
                    title: "Cloud Build",
                    desc: "1-tap APK CI",
                    href: "/docs/cloud-build",
                    icon: Cloud,
                  },
                  {
                    title: "Termux & PC",
                    desc: "Wireless link",
                    href: "/docs/termux-pc",
                    icon: Terminal,
                  },
                ].map((action) => {
                  const Icon = action.icon;
                  return (
                    <Link
                      key={action.href}
                      href={action.href}
                      className="rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface)] p-3 hover:border-brand-500/50 hover:bg-[var(--bg-muted)]/60 transition-all flex flex-col justify-between gap-2 group"
                    >
                      <div className="flex items-center justify-between">
                        <Icon className="h-4 w-4 text-brand-500" />
                        <ArrowUpRight className="h-3.5 w-3.5 text-[var(--text-muted)] group-hover:text-brand-500 transition-colors" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-[var(--text-primary)]">
                          {action.title}
                        </p>
                        <p className="text-[11px] text-[var(--text-muted)]">{action.desc}</p>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Create Workspace Modal */}
      {showNewModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="new-ws-title"
        >
          <div className="w-full max-w-md rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-5 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 id="new-ws-title" className="text-base font-semibold text-[var(--text-primary)]">
                Create Workspace
              </h3>
              <button
                type="button"
                onClick={() => setShowNewModal(false)}
                className="h-8 w-8 rounded-lg inline-flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-muted)]"
                aria-label="Close modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <form onSubmit={handleCreateWorkspace} className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-[var(--text-secondary)] mb-1">
                  Repository Name
                </label>
                <input
                  type="text"
                  required
                  value={newWorkspaceName}
                  onChange={(e) => setNewWorkspaceName(e.target.value)}
                  placeholder="e.g. mobile-payments-app"
                  className="input text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[var(--text-secondary)] mb-1">
                  Default Branch
                </label>
                <input
                  type="text"
                  value={newWorkspaceBranch}
                  onChange={(e) => setNewWorkspaceBranch(e.target.value)}
                  placeholder="main"
                  className="input text-sm font-mono"
                />
              </div>
              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowNewModal(false)}
                  className="btn-secondary text-xs px-3 py-2"
                >
                  Cancel
                </button>
                <button type="submit" className="btn-primary text-xs px-4 py-2">
                  Create &amp; Sync
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
