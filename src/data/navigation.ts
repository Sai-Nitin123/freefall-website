export interface NavItem {
  title: string;
  href: string;
  description: string;
  audience: string;
  badge?: string;
}

export const NAV_ITEMS: NavItem[] = [
  {
    title: "Quick Start",
    href: "/",
    description: "3-minute setup: sign in, add a free AI key, send your first prompt",
    audience: "First-time users",
    badge: "3 min",
  },
  {
    title: "Core Tabs",
    href: "/docs/tabs",
    description: "Walkthrough of AGENTS, STAGING, FILES, TERM, and SETTINGS",
    audience: "All users",
  },
  {
    title: "AI API Keys (BYOK)",
    href: "/docs/api-keys",
    description: "Free & paid keys: Gemini, NVIDIA NIM, Groq, Claude, OpenAI, OpenRouter",
    audience: "All users",
    badge: "Free tiers",
  },
  {
    title: "Termux & PC Pairing",
    href: "/docs/termux-pc",
    description: "Termux Linux setup + Wireless PC Companion & Tailscale QR pairing",
    audience: "Power users",
  },
  {
    title: "Cloud Build & Pages",
    href: "/docs/cloud-build",
    description: "GitHub Actions 1-tap CI, APK installer, GitHub Pages deploy, AI log fixer",
    audience: "Mobile-only builders",
  },
  {
    title: "Workspaces & Sync",
    href: "/docs/workspaces",
    description: "Cross-device workspaces, INV-XXXX invitations, and live file/diff sync",
    audience: "Teams & multi-device",
  },
  {
    title: "Security & Privacy",
    href: "/docs/security",
    description: "Encryption, Shadow Staging, secret redaction, and path protection",
    audience: "Security-conscious devs",
  },
  {
    title: "Troubleshooting FAQ",
    href: "/faq",
    description: "Searchable solutions for common errors, Gradle, npm, Termux, and auth",
    audience: "All users",
  },
];
