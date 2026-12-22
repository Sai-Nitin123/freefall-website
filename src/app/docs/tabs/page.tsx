"use client";

import { useState } from "react";

const TABS = ["ALL", "AGENTS", "STAGING", "FILES", "TERM", "SETTINGS"] as const;

export default function TabsDocsPage() {
  const [selected, setSelected] = useState<(typeof TABS)[number]>("ALL");
  const show = (tab: (typeof TABS)[number]) => selected === "ALL" || selected === tab;

  return (
    <div className="space-y-6">
      <header className="nb-card p-6">
        <div className="font-mono text-[11px] font-bold uppercase text-[var(--text-muted)]">
          MODULE 02 // CORE APP REFERENCE
        </div>
        <h1 className="mt-1 font-mono text-2xl font-black uppercase tracking-tight sm:text-3xl">
          CORE TABS: AGENTS, STAGING, FILES, TERM, SETTINGS
        </h1>
        <p className="mt-2 text-sm text-[var(--text-secondary)]">
          Filter by tab below or inspect all five primary workspaces inside Freefall IDE.
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {TABS.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setSelected(t)}
              className={`nb-btn px-3 py-1.5 font-mono text-xs font-black uppercase ${
                selected === t
                  ? "bg-[var(--bg-invert)] text-[var(--text-invert)]"
                  : "bg-[var(--bg-surface)] text-[var(--text-primary)]"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </header>

      {show("AGENTS") && (
        <section className="nb-card p-6 space-y-4">
          <div className="border-b-2 border-[var(--border-color)] pb-3 font-mono text-base font-black uppercase">
            01 // AGENTS — AI CODING ASSISTANT &amp; MULTIMODAL CHAT
          </div>
          <ul className="space-y-2.5 text-sm text-[var(--text-secondary)]">
            <li>
              <strong className="text-[var(--text-primary)]">Coder vs. Architect Mode:</strong>{" "}
              <em>Coder</em> stages edits directly into Shadow Staging and runs verification commands;{" "}
              <em>Architect</em> plans, analyzes, and reviews before editing.
            </li>
            <li>
              <strong className="text-[var(--text-primary)]">Effort Levels:</strong>
              <div className="mt-2 grid gap-2 sm:grid-cols-3">
                <div className="border-2 border-[var(--border-color)] bg-[var(--bg-muted)] p-3 font-mono text-xs">
                  <div className="font-black uppercase">LOW (≤ 14 TURNS)</div>
                  <div className="mt-1 font-sans text-[var(--text-secondary)]">Quick questions &amp; single-file tweaks.</div>
                </div>
                <div className="border-2 border-[var(--border-color)] bg-[var(--bg-muted)] p-3 font-mono text-xs">
                  <div className="font-black uppercase">MEDIUM (≤ 28 TURNS)</div>
                  <div className="mt-1 font-sans text-[var(--text-secondary)]">Standard multi-file features &amp; bug fixes.</div>
                </div>
                <div className="border-2 border-[var(--border-color)] bg-[var(--bg-muted)] p-3 font-mono text-xs">
                  <div className="font-black uppercase">HIGH (≤ 48 TURNS)</div>
                  <div className="mt-1 font-sans text-[var(--text-secondary)]">Complex multi-file builds &amp; deep debugging.</div>
                </div>
              </div>
            </li>
            <li>
              <strong className="text-[var(--text-primary)]">Attachments:</strong> Camera photos, gallery images, PDFs (including scanned PDFs), and Office documents (<code>.docx</code>, <code>.pptx</code>, <code>.xlsx</code>, <code>.odt</code>, <code>.rtf</code>).
            </li>
            <li>
              <strong className="text-[var(--text-primary)]">Auto-Failover &amp; Recovery:</strong> Transient network drops and <code>429</code>/<code>500</code>/<code>502</code>/<code>503</code>/<code>504</code> errors retry automatically; if a primary provider hits quota and you have another key configured, Freefall fails over while preserving all staged edits.
            </li>
          </ul>
        </section>
      )}

      {show("STAGING") && (
        <section className="nb-card p-6 space-y-4">
          <div className="border-b-2 border-[var(--border-color)] pb-3 font-mono text-base font-black uppercase">
            02 // STAGING — SHADOW STAGING &amp; OUTBOX QUEUE
          </div>
          <ul className="space-y-2.5 text-sm text-[var(--text-secondary)]">
            <li>
              <strong className="text-[var(--text-primary)]">How Shadow Staging Works:</strong> AI edits, manual editor saves, and imported device files <strong>never</strong> overwrite your PC or GitHub repo blindly. Every change lands in <strong>STAGING</strong> first with a unified diff and SHA-256 verification.
            </li>
            <li>
              <strong className="text-[var(--text-primary)]">Write to PC Disk:</strong> Applies approved changes to your paired PC host (creates a safety Git stash first).
            </li>
            <li>
              <strong className="text-[var(--text-primary)]">Approve &amp; Queue (Offline):</strong> Marks edits <code>APPROVED_QUEUED</code> and coalesces them in the <strong>Outbox</strong> by <code>[branch:&lt;name&gt;]</code> so duplicate edits don&apos;t stack up.
            </li>
            <li>
              <strong className="text-[var(--text-primary)]">Push to GitHub / Open PR:</strong> Commits directly to your target GitHub branch (supports binary/base64 images too) and clears matching Outbox entries.
            </li>
          </ul>
        </section>
      )}

      {show("FILES") && (
        <section className="nb-card p-6 space-y-4">
          <div className="border-b-2 border-[var(--border-color)] pb-3 font-mono text-base font-black uppercase">
            03 // FILES — EXPLORER, SORA EDITOR &amp; DEVICE IMPORT
          </div>
          <ul className="space-y-2.5 text-sm text-[var(--text-secondary)]">
            <li>
              <strong className="text-[var(--text-primary)]">Hierarchical Tree &amp; Search:</strong> Browse all mirrored and staged files, or toggle code search to jump straight to any line in the Sora code editor.
            </li>
            <li>
              <strong className="text-[var(--text-primary)]">+ NEW FILE → Create or Import from Device Storage:</strong> Type a path (e.g., <code>src/utils.ts</code>) to create a new file in Staging, or tap <strong>Select File or Image from Device Storage</strong> to import code, text, <code>.pdf</code>, or images (<code>.png</code>, <code>.jpg</code>, <code>.webp</code>, <code>.gif</code>, <code>.svg</code>, up to 2 MB) directly from your phone—works <strong>100% offline</strong>.
            </li>
            <li className="border-2 border-[var(--border-color)] bg-[var(--bg-muted)] p-3 font-mono text-xs">
              TIP: Type a folder prefix like <code>assets/</code> before tapping <strong>Select File or Image from Device Storage</strong> to place imported files inside that folder.
            </li>
            <li>
              <strong className="text-[var(--text-primary)]">Branch Switcher &amp; Commit Graph:</strong> Switch GitHub branches, create feature branches, and inspect recent commits.
            </li>
          </ul>
        </section>
      )}

      {show("TERM") && (
        <section className="nb-card p-6 space-y-4">
          <div className="border-b-2 border-[var(--border-color)] pb-3 font-mono text-base font-black uppercase">
            04 // TERM — 3 EXECUTION MODES + CLOUD BUILD
          </div>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse border-2 border-[var(--border-color)] text-left text-xs">
              <thead>
                <tr className="bg-[var(--bg-invert)] font-mono uppercase text-[var(--text-invert)]">
                  <th className="border border-[var(--border-color)] p-2.5">Mode</th>
                  <th className="border border-[var(--border-color)] p-2.5">Backing Runtime</th>
                  <th className="border border-[var(--border-color)] p-2.5">Best For</th>
                  <th className="border border-[var(--border-color)] p-2.5">Offline?</th>
                </tr>
              </thead>
              <tbody className="text-[var(--text-secondary)]">
                <tr>
                  <td className="border border-[var(--border-color)] p-2.5 font-mono font-black text-[var(--text-primary)]">MOBILE</td>
                  <td className="border border-[var(--border-color)] p-2.5">In-app V8 + virtual <code>fs</code>/<code>path</code> + WebView</td>
                  <td className="border border-[var(--border-color)] p-2.5">Static HTML/CSS/JS, <code>node &lt;file.js&gt;</code>, React/Next.js <code>.tsx</code>/<code>.jsx</code> UI preview, <code>git init/status/add/commit/push</code></td>
                  <td className="border border-[var(--border-color)] p-2.5">Yes (except <code>git push/pull</code>)</td>
                </tr>
                <tr>
                  <td className="border border-[var(--border-color)] p-2.5 font-mono font-black text-[var(--text-primary)]">TERMUX</td>
                  <td className="border border-[var(--border-color)] p-2.5">On-device ARM64 Linux via Termux</td>
                  <td className="border border-[var(--border-color)] p-2.5">Real <code>python</code>, <code>pip</code>, <code>pytest</code>, <code>node</code>, <code>npm</code>, <code>go</code>, <code>clang</code>, and <code>localhost:&lt;port&gt;</code> preview</td>
                  <td className="border border-[var(--border-color)] p-2.5">Yes</td>
                </tr>
                <tr>
                  <td className="border border-[var(--border-color)] p-2.5 font-mono font-black text-[var(--text-primary)]">PC SHELL</td>
                  <td className="border border-[var(--border-color)] p-2.5">Paired PC daemon over LAN/Tailscale WebSocket</td>
                  <td className="border border-[var(--border-color)] p-2.5">Full native builds (<code>./gradlew</code>, <code>npm run build</code>, <code>docker</code>, <code>cargo</code>), interactive PTY (<code>vim</code>, <code>htop</code>)</td>
                  <td className="border border-[var(--border-color)] p-2.5">Local LAN / Tailscale</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      )}

      {show("SETTINGS") && (
        <section className="nb-card p-6 space-y-4">
          <div className="border-b-2 border-[var(--border-color)] pb-3 font-mono text-base font-black uppercase">
            05 // SETTINGS — ACCOUNT, KEYS, THEMES &amp; EXTENSIONS
          </div>
          <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
            <li>
              <strong className="text-[var(--text-primary)]">Themes &amp; UI:</strong> Switch between <strong>Neo-Brutal</strong> and <strong>Liquid Glass</strong> styles, Light/Dark modes, and color palettes.
            </li>
            <li>
              <strong className="text-[var(--text-primary)]">Account &amp; API Keys:</strong> Link Google/GitHub, configure your community profile badge (<code>username</code>, optional <code>role</code>/designation), and manage all AI provider keys.
            </li>
            <li>
              <strong className="text-[var(--text-primary)]">Extensions &amp; Marketplace:</strong> Toggle built-in Skill Packs, connect HTTPS/localhost MCP JSON-RPC servers, or search/install compatible Open VSX <code>.vsix</code> extensions.
            </li>
          </ul>
        </section>
      )}
    </div>
  );
}
