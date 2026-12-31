import React from "react";
import Link from "next/link";
import {
  LayoutDashboard,
  Activity,
  Users,
  Zap,
  Clock,
  TrendingUp,
  TrendingDown,
  Mail,
  Bell,
  Settings,
  ChevronRight,
  Copy,
  Play,
  ArrowUpRight,
  Shield,
  Database,
  Cloud,
  MoreHorizontal,
  Plus,
  Key,
  Search,
} from "lucide-react";

const NAV_ITEMS = [
  { name: "Overview", icon: LayoutDashboard, href: "/" },
  { name: "Services", icon: Activity, href: "/services" },
  { name: "Workspaces", icon: Users, href: "/workspaces" },
  { name: "API Keys", icon: Shield, href: "/api-keys" },
  { name: "Cloud Build", icon: Cloud, href: "/cloud-build" },
  { name: "Settings", icon: Settings, href: "/settings" },
];

const STAT_CARDS = [
  {
    title: "API Requests",
    value: "48.2k",
    change: "+12.4%",
    trend: "up",
    icon: Activity,
    gradient: "from-brand-500 to-brand-700",
  },
  {
    title: "Avg Latency",
    value: "142ms",
    change: "-8.1%",
    trend: "down",
    icon: Clock,
    gradient: "from-brand-400 to-brand-600",
  },
  {
    title: "Error Rate",
    value: "0.12%",
    change: "-2.3%",
    trend: "down",
    icon: Zap,
    gradient: "from-brand-300 to-brand-500",
  },
  {
    title: "Uptime",
    value: "99.98%",
    change: "+0.02%",
    trend: "up",
    icon: Shield,
    gradient: "from-brand-500 to-brand-700",
  },
];

const QUICK_ACTIONS = [
  { name: "New Workspace", icon: Plus, href: "/workspaces/new" },
  { name: "Create API Key", icon: Key, href: "/api-keys/new" },
  { name: "Deploy Build", icon: Play, href: "/cloud-build" },
  { name: "Invite Team", icon: Users, href: "/workspaces/invite" },
];

type ActivityType = "success" | "info" | "warning" | "error";

const RECENT_ACTIVITY: { user: string; action: string; target: string; time: string; type: ActivityType }[] = [
  {
    user: "Sofia Martinez",
    action: "deployed build #4821",
    target: "production",
    time: "2m ago",
    type: "success",
  },
  {
    user: "Daniel Kim",
    action: "created API key",
    target: "staging-env",
    time: "14m ago",
    type: "info",
  },
  {
    user: "James Wilson",
    action: "updated workspace settings",
    target: "acme-corp",
    time: "1h ago",
    type: "warning",
  },
  {
    user: "Emily Davis",
    action: "invited 3 members",
    target: "team-slack",
    time: "3h ago",
    type: "success",
  },
  {
    user: "Robert Chen",
    action: "rolled back deployment",
    target: "api-gateway",
    time: "5h ago",
    type: "error",
  },
];

type ServiceStatus = "healthy" | "degraded" | "maintenance";

const SERVICES: { name: string; status: ServiceStatus; latency: string; req: string }[] = [
  { name: "API Gateway", status: "healthy", latency: "45ms", req: "12.4k/hr" },
  { name: "Auth Service", status: "healthy", latency: "32ms", req: "8.1k/hr" },
  { name: "Agent Runner", status: "degraded", latency: "210ms", req: "3.2k/hr" },
  { name: "Staging Buffer", status: "healthy", latency: "18ms", req: "15.6k/hr" },
  { name: "Sync Engine", status: "maintenance", latency: "—", req: "—" },
  { name: "Telemetry", status: "healthy", latency: "8ms", req: "44k/hr" },
];

type ServiceStatus = "healthy" | "degraded" | "maintenance";
type ActivityType = "success" | "info" | "warning" | "error";

const SERVICE_STATUS_CONFIG: Record<ServiceStatus, { label: string; color: string; bg: string }> = {
  healthy: { label: "Healthy", color: "text-emerald-600", bg: "bg-emerald-500/10" },
  degraded: { label: "Degraded", color: "text-amber-600", bg: "bg-amber-500/10" },
  maintenance: { label: "Maintenance", color: "text-slate-600", bg: "bg-slate-500/10" },
};

const ACTIVITY_STATUS_CONFIG: Record<ActivityType, { label: string; color: string; bg: string }> = {
  success: { label: "Success", color: "text-emerald-600", bg: "bg-emerald-500/10" },
  info: { label: "Info", color: "text-brand-600", bg: "bg-brand-500/10" },
  warning: { label: "Warning", color: "text-amber-600", bg: "bg-amber-500/10" },
  error: { label: "Error", color: "text-rose-600", bg: "bg-rose-500/10" },
};

export function QuickStartDashboard() {
  return (
    <div className="w-full min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] font-sans selection:bg-brand-500/30">
      {/* Top Bar */}
      <header className="sticky top-0 z-20 bg-[var(--bg-surface)]/80 backdrop-blur-md border-b border-[var(--border-color)]">
        <div className="flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-xl bg-gradient-brand flex items-center justify-center text-white shadow-lg shadow-brand-500/25">
              <LayoutDashboard className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-sm font-bold tracking-tight text-[var(--text-primary)]">Freefall</h1>
              <p className="text-[10px] text-[var(--text-muted)] uppercase tracking-wider">Control Plane</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative hidden sm:block">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-[var(--text-muted)]" />
              </div>
              <input
                type="text"
                placeholder="Search services, logs, docs..."
                className="block w-48 pl-9 pr-3 py-1.5 text-xs text-[var(--text-primary)] placeholder-[var(--text-muted)] bg-[var(--bg-muted)] border border-[var(--border-color)] rounded-lg focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all"
              />
            </div>

            <button className="relative p-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors">
              <Bell className="h-4 w-4" />
              <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-rose-500 border-2 border-[var(--bg-surface)]"></span>
            </button>

            <div className="flex items-center gap-2 pl-4 border-l border-[var(--border-color)]">
              <div className="text-right hidden sm:block">
                <p className="text-xs font-medium text-[var(--text-primary)]">Alex Rivera</p>
                <p className="text-[10px] text-[var(--text-muted)]">admin@freefall.dev</p>
              </div>
              <div className="h-8 w-8 rounded-full bg-gradient-brand flex items-center justify-center text-white text-xs font-bold shadow-lg shadow-brand-500/30">
                AR
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside className="hidden lg:flex lg:w-64 flex-col border-r border-[var(--border-color)] bg-[var(--bg-surface)]">
          <nav className="p-4 space-y-1">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium transition-colors hover:bg-[var(--bg-muted)] hover:text-brand-400"
              >
                <item.icon className="h-4 w-4" />
                {item.name}
              </Link>
            ))}
          </nav>

          <div className="mt-auto p-4 border-t border-[var(--border-color)]">
            <div className="flex items-center gap-3 p-2 rounded-xl hover:bg-[var(--bg-muted)] cursor-pointer transition-colors">
              <MoreHorizontal className="h-4 w-4 text-[var(--text-muted)]" />
              <span className="text-xs text-[var(--text-secondary)]">Workspace settings</span>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="text-xl font-bold tracking-tight">Overview</h2>
              <p className="text-sm text-[var(--text-secondary)]">System health and key metrics at a glance.</p>
            </div>
            <div className="flex gap-2">
              <button className="px-3 py-1.5 rounded-lg bg-[var(--bg-muted)] border border-[var(--border-color)] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-brand-500/10 hover:border-brand-500/30 transition-colors">
                Export
              </button>
              <button className="px-3 py-1.5 rounded-lg bg-brand-500 border border-brand-500/30 text-xs font-bold text-white shadow-lg shadow-brand-500/25 hover:bg-brand-600 transition-all">
                Refresh
              </button>
            </div>
          </div>

          {/* Stat Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {STAT_CARDS.map((card) => (
              <div
                key={card.title}
                className="nb-card p-5 relative overflow-hidden group"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="p-2.5 rounded-lg bg-[var(--bg-muted)] text-brand-400">
                    <card.icon className="h-4 w-4" />
                  </div>
                  <div className="h-2 w-6 rounded-full bg-gradient-to-r from-brand-400 to-brand-600 opacity-20 group-hover:opacity-40 transition-opacity" />
                </div>
                <p className="text-xs font-medium text-[var(--text-muted)] mb-1">{card.title}</p>
                <div className="flex items-baseline gap-1 mb-2">
                  <span className="text-2xl font-bold text-[var(--text-primary)]">{card.value}</span>
                  <span className={`text-xs font-bold ${card.trend === "up" ? "text-emerald-500" : "text-rose-500"}`}>
                    {card.change}
                  </span>
                </div>
                <div className="h-1 w-full bg-[var(--bg-muted)] rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-brand w-3/4" />
                </div>
              </div>
            ))}
          </div>

          {/* Main Grid: Chart + Services */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            {/* Large Chart Card */}
            <div className="lg:col-span-2 nb-card p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-sm font-bold text-[var(--text-primary)]">Request Volume</h3>
                <div className="flex gap-2">
                  {["24h", "7d", "30d"].map((period) => (
                    <button
                      key={period}
                      className={`px-2 py-1 rounded text-xs font-medium transition-colors ${
                        period === "24h"
                          ? "bg-brand-500/10 text-brand-400 border border-brand-500/30"
                          : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                      }`}
                    >
                      {period}
                    </button>
                  ))}
                </div>
              </div>
              <div className="h-64 w-full flex items-end gap-1.5 px-2 pb-4 relative">
                {[12, 18, 24, 32, 28, 40, 35, 48, 42, 55, 50, 62, 58, 70, 65, 78, 72, 85, 80, 92, 88, 95, 102, 98].map(
                  (val, i) => (
                    <div
                      key={i}
                      className="flex flex-col items-center justify-end gap-1 w-full"
                      style={{ height: `${val}%` }}
                    >
                      <div className={`h-full w-full rounded-t-sm bg-gradient-brand opacity-80 group-hover:opacity-100 transition-opacity`} />
                      <span className="text-[9px] text-[var(--text-muted)]">{val}k</span>
                    </div>
                  )
                )}
              </div>
            </div>

            {/* Services List */}
            <div className="nb-card p-5">
              <h3 className="text-sm font-bold text-[var(--text-primary)] mb-4">System Services</h3>
              <div className="space-y-3">
                {SERVICES.map((service) => {
                  const config = SERVICE_STATUS_CONFIG[service.status];
                  return (
                    <div key={service.name} className="flex items-center justify-between p-2.5 rounded-lg bg-[var(--bg-muted)]/50 border border-transparent hover:border-[var(--border-color)]/50 transition-colors">
                      <div className="flex items-center gap-3">
                        <div className="h-2 w-2 rounded-full bg-brand-500 animate-pulse" />
                        <div>
                          <p className="text-xs font-medium text-[var(--text-primary)]">{service.name}</p>
                          <p className="text-[10px] text-[var(--text-muted)]">{service.req}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-xs">
                        <span className={`px-2 py-0.5 rounded ${config.bg} ${config.color} font-medium`}>
                          {config.label}
                        </span>
                        <span className="text-[var(--text-muted)]">{service.latency}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Bottom Row: Activity + Quick Actions */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Recent Activity */}
            <div className="lg:col-span-2 nb-card p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-bold text-[var(--text-primary)]">Recent Activity</h3>
                <Link href="#" className="text-xs font-medium text-brand-400 hover:text-brand-300">
                  View all <ChevronRight className="h-3 w-3 inline ml-1" />
                </Link>
              </div>
              <div className="space-y-3">
                {RECENT_ACTIVITY.map((item, idx) => {
                  const config = ACTIVITY_STATUS_CONFIG[item.type];
                  return (
                    <div key={idx} className="flex items-start gap-3 p-2.5 rounded-lg bg-[var(--bg-muted)]/30">
                      <div className={`h-2 w-2 rounded-full ${config.color} shrink-0 mt-0.5`} />
                      <div className="flex-1">
                        <p className="text-xs text-[var(--text-primary)]">
                          <span className="font-medium">{item.user}</span>{" "}
                          <span className="text-[var(--text-secondary)]">{item.action}</span>{" "}
                          <span className="text-[var(--text-muted)]">to</span>{" "}
                          <span className="font-medium text-brand-400">{item.target}</span>
                        </p>
                        <p className="text-[10px] text-[var(--text-muted)] mt-0.5">{item.time}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="nb-card p-5">
              <h3 className="text-sm font-bold text-[var(--text-primary)] mb-4">Quick Actions</h3>
              <div className="grid grid-cols-2 gap-3">
                {QUICK_ACTIONS.map((action) => (
                  <Link
                    key={action.name}
                    href={action.href}
                    className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg border border-[var(--border-color)] bg-[var(--bg-muted)]/50 text-sm font-medium text-[var(--text-primary)] hover:bg-brand-500/10 hover:border-brand-500/30 hover:text-brand-400 transition-colors group"
                  >
                    <action.icon className="h-4 w-4 text-[var(--text-muted)] group-hover:text-brand-400 transition-colors" />
                    {action.name}
                    <ChevronRight className="h-3 w-3 ml-auto text-[var(--text-muted)] group-hover:text-brand-400 transition-colors" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}