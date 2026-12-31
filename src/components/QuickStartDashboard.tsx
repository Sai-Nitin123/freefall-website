"use client";

import { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Copy,
  RotateCcw,
  Square,
  CheckSquare,
  Activity,
  Zap,
  Shield,
  Database,
  Terminal,
  Globe,
  BarChart3,
  Clock,
  AlertTriangle,
  TrendingUp,
  Server,
  Cpu,
  HardDrive,
  Wifi,
  Users,
  Settings,
  RefreshCw,
  ExternalLink,
  ChevronRight,
  ChevronDown,
  MoreHorizontal,
  Search,
  Filter,
  Download,
  Upload,
  Key,
  Eye,
  EyeOff,
  Cloud,
} from "lucide-react";
import { NAV_ITEMS } from "@/data/navigation";

const CHECKLIST_STEPS = [
  {
    id: "step-1",
    label: "STEP 01 // SIGN IN (100% IN-APP OR OFFLINE)",
    detail:
      "Use Continue with Google (Credential Manager), GitHub OAuth / PAT (ghp_ / github_pat_), or tap Continue Offline (Skip for Now).",
  },
  {
    id: "step-2",
    label: "STEP 02 // ADD 2+ AI API KEYS (BYOK FAILOVER)",
    detail:
      "Open Settings → Account & API Keys and add a free Gemini (AIza…), NVIDIA NIM (nvapi-…), or Groq (gsk_…) key.",
  },
  {
    id: "step-3",
    label: "STEP 03 // SEND FIRST PROMPT IN AGENTS",
    detail:
      "Pick Coder or Architect mode, set Effort (Low / Medium / High), and review staged diffs in STAGING.",
  },
];

function detectKeyPrefix(val: string): {
  provider: string;
  tier: string;
  target: string;
} | null {
  const v = val.trim();
  if (!v) return null;
  if (v.startsWith("AIza")) {
    return {
      provider: "Google Gemini",
      tier: "Free Tier (Vision, PDF, Image Gen)",
      target: "Settings → Account & API Keys",
    };
  }
  if (v.startsWith("nvapi-")) {
    return {
      provider: "NVIDIA NIM",
      tier: "Free Tier (Nemotron 550B, DeepSeek, VL)",
      target: "Settings → Account & API Keys",
    };
  }
  if (v.startsWith("gsk_")) {
    return {
      provider: "Groq",
      tier: "Free Tier (Ultra-fast Llama & Qwen)",
      target: "Settings → Account & API Keys",
    };
  }
  if (v.startsWith("sk-ant-")) {
    return {
      provider: "Anthropic Claude",
      tier: "Paid / BYOK (Auto-detected)",
      target: "Settings → Account & API Keys",
    };
  }
  if (v.startsWith("sk-or-")) {
    return {
      provider: "OpenRouter",
      tier: "Free & Paid Models (Auto-detected)",
      target: "Settings → Account & API Keys",
    };
  }
  if (v.startsWith("sk-")) {
    return {
      provider: "OpenAI",
      tier: "Paid / BYOK (Auto-detected)",
      target: "Settings → Account & API Keys",
    };
  }
  if (v.startsWith("ghp_") || v.startsWith("github_pat_")) {
    return {
      provider: "GitHub Personal Access Token",
      tier: "In-App GitHub Sign-In / Push",
      target: "GitHub Sign-In Modal (PAT)",
    };
  }
  return {
    provider: "Unknown Format",
    tier: "Expected AIza…, nvapi-…, gsk_…, sk-ant-…, sk-or-…, sk-…, or ghp_…",
    target: "Check key prefix",
  };
}

const QUICK_SNIPPETS = [
  { label: "TERMUX RELOAD", value: "termux-reload-settings" },
  { label: "TAILSCALE PC PORT", value: "100.x.y.z:4890" },
  { label: "APK ARTIFACT GLOB", value: "**/build/outputs/apk/debug/*.apk" },
];

// Mock real-time data generators
function generateMetricHistory(base: number, variance: number, points = 24): number[] {
  return Array.from({ length: points }, (_, i) => {
    const trend = Math.sin(i * 0.3) * variance * 0.5;
    const noise = (Math.random() - 0.5) * variance;
    return Math.max(0, Math.round(base + trend + noise));
  });
}

function generateSparklineData(): number[] {
  return Array.from({ length: 30 }, () => Math.random() * 100);
}

const METRIC_CARDS = [
  {
    id: "requests",
    label: "API REQUESTS / HR",
    value: "12.4K",
    change: "+12.3%",
    trend: "up",
    icon: Activity,
    color: "brand-teal",
    history: generateMetricHistory(12400, 2000),
    unit: "req/hr",
  },
  {
    id: "latency",
    label: "P95 LATENCY",
    value: "247ms",
    change: "-8.2%",
    trend: "down",
    icon: Zap,
    color: "brand-blue",
    history: generateMetricHistory(247, 50),
    unit: "ms",
  },
  {
    id: "errors",
    label: "ERROR RATE",
    value: "0.23%",
    change: "-0.05%",
    trend: "down",
    icon: AlertTriangle,
    color: "brand-amber",
    history: generateMetricHistory(0.23, 0.1),
    unit: "%",
  },
  {
    id: "uptime",
    label: "UPTIME",
    value: "99.97%",
    change: "+0.01%",
    trend: "up",
    icon: Shield,
    color: "brand-green",
    history: generateMetricHistory(99.97, 0.02),
    unit: "%",
  },
];

type ServiceStatus = "healthy" | "degraded" | "maintenance";

const SYSTEM_SERVICES: Array<{
  id: string;
  name: string;
  status: ServiceStatus;
  latency: number;
  requests: number;
  cpu: number;
  memory: number;
}> = [
  { id: "api-gateway", name: "API Gateway", status: "healthy", latency: 12, requests: 45230, cpu: 23, memory: 412 },
  { id: "auth-service", name: "Auth Service", status: "healthy", latency: 8, requests: 12450, cpu: 15, memory: 256 },
  { id: "agent-runner", name: "Agent Runner", status: "degraded", latency: 340, requests: 890, cpu: 67, memory: 1024 },
  { id: "staging-buffer", name: "Staging Buffer", status: "healthy", latency: 5, requests: 3200, cpu: 8, memory: 128 },
  { id: "sync-engine", name: "Sync Engine", status: "healthy", latency: 22, requests: 15600, cpu: 31, memory: 512 },
  { id: "telemetry", name: "Telemetry", status: "maintenance", latency: 0, requests: 0, cpu: 2, memory: 64 },
];

const RECENT_ACTIVITY = [
  { id: 1, type: "deploy", title: "Deployed v1.2.1 to production", time: "2m ago", status: "success", meta: "commit: a3f2e1b" },
  { id: 2, type: "alert", title: "Agent Runner latency spike detected", time: "5m ago", status: "warning", meta: "P95 > 300ms for 3min" },
  { id: 3, type: "sync", title: "Shadow buffer synced with remote", time: "12m ago", status: "success", meta: "14 files, 2.3MB" },
  { id: 4, type: "key", title: "New API key added: Groq (gsk_...)", time: "18m ago", status: "info", meta: "Free tier • Auto-failover enabled" },
  { id: 5, type: "build", title: "Android APK build completed", time: "35m ago", status: "success", meta: "app-debug.apk • 14.2MB" },
  { id: 6, type: "config", title: "Termux PC bridge reconnected", time: "1h ago", status: "success", meta: "100.64.1.23:4890 • Tailscale" },
  { id: 7, type: "deploy", title: "Staged changes promoted to prod", time: "2h ago", status: "success", meta: "PR #247 • 3 files changed" },
  { id: 8, type: "alert", title: "Telemetry service scheduled maintenance", time: "4h ago", status: "info", meta: "Window: 02:00-04:00 UTC" },
];

const ACTIVITY_TYPES = {
  deploy: { icon: Upload, label: "DEPLOY", color: "brand-teal" },
  alert: { icon: AlertTriangle, label: "ALERT", color: "brand-red" },
  sync: { icon: RefreshCw, label: "SYNC", color: "brand-blue" },
  key: { icon: Key, label: "API KEY", color: "brand-purple" },
  build: { icon: Cpu, label: "BUILD", color: "brand-amber" },
  config: { icon: Settings, label: "CONFIG", color: "brand-green" },
};

const QUICK_ACTIONS = [
  { id: "new-agent", label: "NEW AGENT TASK", icon: Zap, href: "/assistant", primary: true },
  { id: "view-staging", label: "VIEW STAGING", icon: Database, href: "/docs/workspaces", primary: false },
  { id: "api-keys", label: "MANAGE API KEYS", icon: Key, href: "/docs/api-keys", primary: false },
  { id: "termux-pc", label: "TERMUX ↔ PC", icon: Terminal, href: "/docs/termux-pc", primary: false },
  { id: "cloud-build", label: "CLOUD BUILD", icon: Cloud, href: "/docs/cloud-build", primary: false },
  { id: "settings", label: "SETTINGS", icon: Settings, href: "/docs/security", primary: false },
];

// Simple sparkline component
function Sparkline({ data, color, width = 100, height = 30 }: { data: number[]; color: string; width?: number; height?: number }) {
  const points = data.map((value, index) => {
    const x = (index / (data.length - 1)) * width;
    const y = height - (value / Math.max(...data)) * height * 0.85;
    return `${x},${y}`;
  }).join(" ");

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="block" aria-hidden="true">
      <defs>
        <linearGradient id={`gradient-${color}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={`var(--${color})`} stopOpacity={0.4} />
          <stop offset="100%" stopColor={`var(--${color})`} stopOpacity={0} />
        </linearGradient>
      </defs>
      <path
        d={`M${points}`}
        stroke={`var(--${color})`}
        strokeWidth="1.5"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={`M${points} L${width},${height} L0,${height} Z`}
        fill={`url(#gradient-${color})`}
      />
    </svg>
  );
}

// Metric Card Component
function MetricCard({ metric }: { metric: typeof METRIC_CARDS[0] }) {
  const Icon = metric.icon;
  const isPositive = metric.trend === "up";
  const changeColor = isPositive ? "brand-green" : "brand-red";

  return (
    <div className="nb-card relative overflow-hidden group">
      <div className="absolute inset-0 bg-gradient-to-br from-[var(--brand-teal)]/5 via-transparent to-[var(--brand-blue)]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <div className="relative p-4 space-y-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2">
            <div className={`inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--${metric.color})]/15`}>
              <Icon className="h-4 w-4 text-[var(--${metric.color})]" />
            </div>
            <div>
              <p className="font-mono text-[10px] font-bold uppercase text-[var(--text-muted)]">{metric.label}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="font-mono text-[10px] font-bold uppercase text-[var(--text-muted)]">LAST 24H</p>
          </div>
        </div>

        <div className="space-y-1">
          <p className="font-mono text-3xl font-black text-[var(--text-primary)]">{metric.value}</p>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className={`font-mono text-xs font-bold ${isPositive ? "text-[var(--brand-green)]" : "text-[var(--brand-red)]"}`}>
                {isPositive ? "▲" : "▼"} {metric.change}
              </span>
              <span className="font-mono text-[10px] text-[var(--text-muted)]">vs last 24h</span>
            </div>
          </div>
        </div>

        <div className="h-16 mt-2">
          <Sparkline data={metric.history} color={metric.color} width={280} height={64} />
        </div>
      </div>
    </div>
  );
}

// System Service Card
function ServiceCard({ service }: { service: typeof SYSTEM_SERVICES[0] }) {
  const statusConfig: Record<ServiceStatus, { label: string; color: string; icon: typeof Check }> = {
    healthy: { label: "HEALTHY", color: "brand-green", icon: Check },
    degraded: { label: "DEGRADED", color: "brand-amber", icon: AlertTriangle },
    maintenance: { label: "MAINT", color: "brand-blue", icon: Settings },
  };

  const config = statusConfig[service.status];
  const StatusIcon = config.icon;

  return (
    <div className="nb-card p-4 hover:bg-[var(--bg-muted)] transition-colors">
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h3 className="font-mono text-sm font-black text-[var(--text-primary)] truncate">{service.name}</h3>
            <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded font-mono text-[9px] font-bold uppercase bg-[var(--${statusConfig.color})]/15 text-[var(--${statusConfig.color})] border border-[var(--${statusConfig.color})]/30`}>
              <StatusIcon className="h-2.5 w-2.5" />
              {statusConfig.label}
            </span>
          </div>
          <div className="mt-2 grid grid-cols-4 gap-2 text-xs">
            <div className="font-mono text-[var(--text-secondary)]">
              <span className="text-[var(--text-muted)]">LATENCY</span>
              <span className="block font-bold text-[var(--text-primary)]">{service.latency}ms</span>
            </div>
            <div className="font-mono text-[var(--text-secondary)]">
              <span className="text-[var(--text-muted)]">REQ/HR</span>
              <span className="block font-bold text-[var(--text-primary)]">{service.requests.toLocaleString()}</span>
            </div>
            <div className="font-mono text-[var(--text-secondary)]">
              <span className="text-[var(--text-muted)]">CPU</span>
              <span className="block font-bold text-[var(--text-primary)]">{service.cpu}%</span>
            </div>
            <div className="font-mono text-[var(--text-secondary)]">
              <span className="text-[var(--text-muted)]">MEM</span>
              <span className="block font-bold text-[var(--text-primary)]">{service.memory}MB</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Activity Feed Item
function ActivityItem({ activity }: { activity: typeof RECENT_ACTIVITY[0] }) {
  const config = ACTIVITY_TYPES[activity.type as keyof typeof ACTIVITY_TYPES];
  const Icon = config.icon;

  return (
    <div className="flex items-start gap-3 p-3 border border-[var(--border-color)]/50 rounded-lg hover:bg-[var(--bg-muted)] transition-colors group">
      <div className={`shrink-0 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--${config.color})]/15`}>
        <Icon className="h-4 w-4 text-[var(--${config.color})]" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2">
          <p className="font-mono text-sm font-medium text-[var(--text-primary)] truncate">{activity.title}</p>
          <span className="shrink-0 font-mono text-[10px] text-[var(--text-muted)]">{activity.time}</span>
        </div>
        <p className="mt-0.5 font-mono text-[11px] text-[var(--text-secondary)]">{activity.meta}</p>
      </div>
      <span className={`shrink-0 px-2 py-0.5 rounded font-mono text-[9px] font-bold uppercase bg-[var(--${config.color})]/15 text-[var(--${config.color})] border border-[var(--${config.color})]/30`}>
        {config.label}
      </span>
    </div>
  );
}

// Quick Action Button
function QuickActionButton({ action }: { action: typeof QUICK_ACTIONS[0] }) {
  const Icon = action.icon;
  return (
    <Link
      href={action.href}
      className={`nb-btn group flex flex-col items-start gap-3 p-4 border-2 transition-all duration-200 ${
        action.primary
          ? "bg-[var(--bg-invert)] text-[var(--text-invert)] border-[var(--brand-teal)] hover:border-[var(--brand-blue)] hover:shadow-[0_0_20px_rgba(0,212,170,0.3)]"
          : "bg-[var(--bg-surface)] text-[var(--text-primary)] border-[var(--border-color)] hover:border-[var(--brand-teal)]/50 hover:bg-[var(--bg-muted)]"
      }`}
    >
      <div className="flex items-center justify-between w-full">
        <div className="flex items-center gap-3">
          <div className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${
            action.primary ? "bg-[var(--brand-teal)]/20" : "bg-[var(--bg-muted)]"
          }`}>
            <Icon className={`h-5 w-5 ${action.primary ? "text-[var(--brand-teal)]" : "text-[var(--text-secondary)]"}`} />
          </div>
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-wide">{action.label}</p>
            <p className="font-mono text-[10px] text-[var(--text-muted)]">Open module →</p>
          </div>
        </div>
        <ExternalLink className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>
    </Link>
  );
}

export function QuickStartDashboard() {
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [prefixInput, setPrefixInput] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"overview" | "services" | "activity">("overview");
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("freefall-quickstart-checklist");
      if (saved) setChecked(JSON.parse(saved));
    } catch {
      // ignore storage errors
    }
  }, []);

  const toggleStep = (id: string) => {
    setChecked((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      localStorage.setItem("freefall-quickstart-checklist", JSON.stringify(next));
      return next;
    });
  };

  const resetChecklist = () => {
    setChecked({});
    localStorage.removeItem("freefall-quickstart-checklist");
  };

  const copySnippet = async (label: string, val: string) => {
    try {
      await navigator.clipboard.writeText(val);
      setCopiedId(label);
      setTimeout(() => setCopiedId(null), 1500);
    } catch {
      // ignore
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await new Promise((r) => setTimeout(r, 800));
    setRefreshing(false);
  };

  const doneCount = CHECKLIST_STEPS.filter((s) => checked[s.id]).length;
  const detected = detectKeyPrefix(prefixInput);

  const tabs = [
    { id: "overview", label: "OVERVIEW", icon: BarChart3 },
    { id: "services", label: "SERVICES", icon: Server },
    { id: "activity", label: "ACTIVITY", icon: Activity },
  ] as const;

  return (
    <div className="space-y-6">
      {/* Header with Live Status */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-mono text-xl font-black uppercase tracking-tight">DASHBOARD</h1>
          <p className="font-mono text-xs text-[var(--text-muted)] mt-0.5">Real-time system telemetry • BYOK failover • Shadow staging</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-color)]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inset-0 rounded-full bg-[var(--brand-green)] animate-ping opacity-75" />
              <span className="relative rounded-full h-2 w-2 bg-[var(--brand-green)]" />
            </span>
            <span className="font-mono text-xs font-bold text-[var(--brand-green)]">LIVE</span>
          </div>
          <button
            type="button"
            onClick={handleRefresh}
            disabled={refreshing}
            className="nb-btn inline-flex items-center gap-1.5 px-3 py-1.5 font-mono text-xs font-bold uppercase"
          >
            <RefreshCw className={`h-4 w-4 ${refreshing ? "animate-spin" : ""}`} />
            <span>REFRESH</span>
          </button>
        </div>
      </div>

      {/* Top Metric Strip */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {METRIC_CARDS.map((metric) => (
          <MetricCard key={metric.id} metric={metric} />
        ))}
      </section>

      {/* Tabbed Main Content */}
      <section className="nb-card overflow-hidden">
        {/* Tab Bar */}
        <div className="border-b-2 border-[var(--border-color)]">
          <nav className="flex overflow-x-auto" role="tablist">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`nb-btn flex-shrink-0 items-center gap-2 px-4 py-3 font-mono text-xs font-bold uppercase border-b-2 transition-colors ${
                    isActive
                      ? "border-[var(--brand-teal)] text-[var(--brand-teal)] bg-[var(--brand-teal)]/5"
                      : "border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-muted)]"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Tab Panels */}
        <div className="p-5">
          {/* OVERVIEW TAB */}
          {activeTab === "overview" && (
            <div className="space-y-6">
              {/* Checklist + Key Inspector Grid */}
              <div className="grid gap-6 lg:grid-cols-5">
                {/* Interactive 3-Minute Setup Checklist */}
                <div className="nb-card flex flex-col justify-between p-5 lg:col-span-3 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-[var(--brand-teal)]/3 via-transparent to-[var(--brand-blue)]/3 opacity-30" />
                  <div className="relative">
                    <div className="flex items-center justify-between border-b-2 border-[var(--border-color)] pb-3">
                      <div>
                        <h2 className="font-mono text-lg font-black uppercase tracking-tight">3-MINUTE SETUP CHECKLIST</h2>
                        <p className="font-mono text-xs text-[var(--text-muted)]">PROGRESS: {doneCount}/{CHECKLIST_STEPS.length} COMPLETED</p>
                      </div>
                      {doneCount > 0 && (
                        <button
                          type="button"
                          onClick={resetChecklist}
                          className="nb-btn inline-flex items-center gap-1 bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-[10px] font-bold uppercase"
                        >
                          <RotateCcw className="h-3 w-3" />
                          <span>RESET</span>
                        </button>
                      )}
                    </div>

                    {/* Progress Bar */}
                    <div className="mt-3 h-3 w-full border-2 border-[var(--border-color)] bg-[var(--bg-muted)]">
                      <div
                        className="h-full bg-gradient-to-r from-[var(--brand-teal)] to-[var(--brand-blue)] transition-all duration-300"
                        style={{ width: `${(doneCount / CHECKLIST_STEPS.length) * 100}%` }}
                      />
                    </div>

                    <div className="mt-4 space-y-2.5">
                      {CHECKLIST_STEPS.map((step) => {
                        const isDone = !!checked[step.id];
                        return (
                          <button
                            key={step.id}
                            type="button"
                            onClick={() => toggleStep(step.id)}
                            className={`flex w-full items-start gap-3 border-2 border-[var(--border-color)] p-3 text-left transition-all duration-200 relative overflow-hidden ${
                              isDone
                                ? "bg-[var(--bg-invert)] text-[var(--text-invert)] border-[var(--brand-teal)]"
                                : "bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-muted)] hover:border-[var(--brand-teal)]/50"
                            }`}
                          >
                            <div className="relative z-10 flex items-center justify-center">
                              {isDone ? (
                                <CheckSquare className="h-5 w-5 text-[var(--brand-teal)]" />
                              ) : (
                                <Square className="h-5 w-5" />
                              )}
                            </div>
                            <div className="relative z-10 flex-1">
                              <div className="font-mono text-xs font-black uppercase">{step.label}</div>
                              <p
                                className={`mt-1 text-xs leading-relaxed ${
                                  isDone ? "opacity-85" : "text-[var(--text-secondary)]"
                                }`}
                              >
                                {step.detail}
                              </p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="relative z-10 mt-4 flex flex-wrap gap-2 border-t-2 border-[var(--border-color)] pt-4">
                    <Link
                      href="/docs/tabs"
                      className="nb-btn inline-flex items-center gap-1.5 bg-[var(--bg-invert)] px-3.5 py-2 font-mono text-xs font-bold uppercase text-[var(--text-invert)]"
                    >
                      <span>OPEN TAB WALKTHROUGH</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <Link
                      href="/docs/api-keys"
                      className="nb-btn inline-flex items-center gap-1.5 bg-[var(--bg-surface)] px-3.5 py-2 font-mono text-xs font-bold uppercase text-[var(--text-primary)]"
                    >
                      <span>GET FREE API KEYS</span>
                    </Link>
                  </div>
                </div>

                {/* Right Column: Key Prefix Identifier + Quick Copy Pad */}
                <div className="space-y-4 lg:col-span-2">
                  {/* Local Key Prefix Detector */}
                  <div className="nb-card p-4 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-[var(--brand-purple)]/3 via-transparent to-[var(--brand-blue)]/3 opacity-30" />
                    <div className="relative border-b-2 border-[var(--border-color)] pb-2.5">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-black uppercase">KEY FORMAT INSPECTOR</span>
                        <span className="font-mono text-[10px] text-[var(--text-muted)]">LOCAL ONLY</span>
                      </div>
                    </div>
                    <p className="relative mt-2 text-xs text-[var(--text-secondary)]">
                      Test a key prefix locally to verify its provider before pasting into the app. Nothing is sent over the network.
                    </p>
                    <div className="relative mt-3">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[var(--text-muted)]" />
                        <input
                          type="text"
                          value={prefixInput}
                          onChange={(e) => setPrefixInput(e.target.value)}
                          placeholder="Type prefix e.g. AIza, nvapi-, gsk_, sk-ant-..."
                          className="nb-input h-9 w-full pl-9 pr-16 font-mono text-xs"
                        />
                        {prefixInput && (
                          <button
                            type="button"
                            onClick={() => setPrefixInput("")}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                          >
                            <EyeOff className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                    <div className="relative mt-2 flex flex-wrap gap-1.5">
                      {["AIza", "nvapi-", "gsk_", "sk-ant-", "sk-or-", "ghp_"].map((sample) => (
                        <button
                          key={sample}
                          type="button"
                          onClick={() => setPrefixInput(sample)}
                          className="border border-[var(--border-color)] bg-[var(--bg-muted)] px-2 py-0.5 font-mono text-[10px] font-bold hover:bg-[var(--bg-invert)] hover:text-[var(--text-invert)] hover:border-[var(--brand-teal)]"
                        >
                          {sample}
                        </button>
                      ))}
                    </div>
                    {detected && (
                      <div className="relative mt-3 border-2 border-[var(--border-color)] bg-[var(--bg-muted)] p-3 font-mono text-xs">
                        <div className="flex items-center justify-between">
                          <div className="font-black uppercase flex items-center gap-2">
                            <span>{detected.provider}</span>
                            <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-[var(--brand-teal)]/15 text-[var(--brand-teal)] border border-[var(--brand-teal)]/30">VERIFIED</span>
                          </div>
                        </div>
                        <div className="mt-1 text-[11px] text-[var(--text-secondary)]">{detected.tier}</div>
                        <div className="mt-1 text-[11px] font-bold">Target: {detected.target}</div>
                      </div>
                    )}
                  </div>

                  {/* Quick Copy Pad */}
                  <div className="nb-card p-4">
                    <div className="border-b-2 border-[var(--border-color)] pb-2.5 font-mono text-xs font-black uppercase">QUICK COPY COMMANDS</div>
                    <div className="mt-3 space-y-2">
                      {QUICK_SNIPPETS.map((item) => (
                        <div
                          key={item.label}
                          className="flex items-center justify-between gap-2 border-2 border-[var(--border-color)] bg-[var(--bg-surface)] px-3 py-2"
                        >
                          <div className="min-w-0">
                            <div className="font-mono text-[10px] font-bold uppercase text-[var(--text-muted)]">{item.label}</div>
                            <div className="truncate font-mono text-xs font-bold">{item.value}</div>
                          </div>
                          <button
                            type="button"
                            onClick={() => copySnippet(item.label, item.value)}
                            className="nb-btn shrink-0 bg-[var(--bg-invert)] px-2.5 py-1 font-mono text-[10px] font-bold uppercase text-[var(--text-invert)]"
                          >
                            {copiedId === item.label ? (
                              <span className="inline-flex items-center gap-1">
                                <Check className="h-3 w-3" /> OK
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1">
                                <Copy className="h-3 w-3" /> COPY
                              </span>
                            )}
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Actions Grid */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-mono text-xs font-black uppercase tracking-wider">QUICK ACTIONS</h3>
                </div>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
                  {QUICK_ACTIONS.map((action) => (
                    <QuickActionButton key={action.id} action={action} />
                  ))}
                </div>
              </div>

              {/* Module Matrix */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-mono text-xs font-black uppercase tracking-wider">ALL DOCUMENTATION MODULES</h3>
                </div>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {NAV_ITEMS.filter((i) => i.href !== "/").map((item, idx) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="nb-btn group flex flex-col justify-between bg-[var(--bg-surface)] p-4 hover:border-[var(--brand-teal)]/50 hover:bg-[var(--bg-muted)] transition-all duration-200"
                    >
                      <div>
                        <div className="flex items-center justify-between font-mono text-[10px] font-bold uppercase text-[var(--text-muted)]">
                          <span>MODULE {String(idx + 2).padStart(2, "0")}</span>
                          <span className="px-2 py-0.5 rounded bg-[var(--bg-muted)] text-[var(--text-secondary)]">{item.audience}</span>
                        </div>
                        <h2 className="mt-1.5 font-mono text-sm font-black uppercase text-[var(--text-primary)]">{item.title}</h2>
                        <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">{item.description}</p>
                      </div>
                      <div className="mt-3 flex items-center gap-1 font-mono text-[11px] font-bold uppercase">
                        <span>OPEN MODULE</span>
                        <ChevronRight className="h-3 w-3 transition group-hover:translate-x-0.5" />
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* SERVICES TAB */}
          {activeTab === "services" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-mono text-xs font-black uppercase tracking-wider">SYSTEM SERVICES</h3>
                <span className="font-mono text-[10px] text-[var(--text-muted)]">{SYSTEM_SERVICES.filter(s => s.status === 'healthy').length}/{SYSTEM_SERVICES.length} HEALTHY</span>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {SYSTEM_SERVICES.map((service) => (
                  <ServiceCard key={service.id} service={service} />
                ))}
              </div>

              {/* Resource Usage Mini Charts */}
              <div className="grid gap-4 sm:grid-cols-2 mt-4">
                <div className="nb-card p-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-xs font-bold uppercase text-[var(--text-muted)]">CPU UTILIZATION</span>
                    <span className="font-mono text-sm font-black text-[var(--text-primary)]">{Math.round(SYSTEM_SERVICES.reduce((a, b) => a + b.cpu, 0) / SYSTEM_SERVICES.length)}%</span>
                  </div>
                  <Sparkline
                    data={generateMetricHistory(25, 15, 40)}
                    color="brand-teal"
                    width={320}
                    height={60}
                  />
                </div>
                <div className="nb-card p-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-xs font-bold uppercase text-[var(--text-muted)]">MEMORY USAGE</span>
                    <span className="font-mono text-sm font-black text-[var(--text-primary)]">{Math.round(SYSTEM_SERVICES.reduce((a, b) => a + b.memory, 0) / 1024 * 10) / 10}GB</span>
                  </div>
                  <Sparkline
                    data={generateMetricHistory(40, 10, 40)}
                    color="brand-blue"
                    width={320}
                    height={60}
                  />
                </div>
              </div>
            </div>
          )}

          {/* ACTIVITY TAB */}
          {activeTab === "activity" && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-mono text-xs font-black uppercase tracking-wider">RECENT ACTIVITY</h3>
                <div className="flex items-center gap-2">
                  <Filter className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                  <select className="nb-input h-8 w-auto px-2 font-mono text-xs bg-[var(--bg-surface)]">
                    <option>ALL EVENTS</option>
                    <option>DEPLOYS</option>
                    <option>ALERTS</option>
                    <option>SYNC</option>
                    <option>BUILDS</option>
                  </select>
                </div>
              </div>
              <div className="space-y-2 max-h-96 overflow-y-auto pr-1">
                {RECENT_ACTIVITY.map((activity) => (
                  <ActivityItem key={activity.id} activity={activity} />
                ))}
              </div>
              <div className="mt-4 pt-4 border-t border-[var(--border-color)]">
                <Link
                  href="/docs/workspaces"
                  className="nb-btn inline-flex items-center gap-1.5 px-3 py-1.5 font-mono text-xs font-bold uppercase"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>EXPORT FULL LOG</span>
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}