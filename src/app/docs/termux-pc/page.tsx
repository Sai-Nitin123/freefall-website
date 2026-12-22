import { CodeBlock } from "@/components/CodeBlock";

export default function TermuxPcPage() {
  return (
    <div className="space-y-6">
      <header className="nb-card p-6">
        <div className="font-mono text-[11px] font-bold uppercase text-[var(--text-muted)]">
          MODULE 04 // EXECUTION ENVIRONMENTS
        </div>
        <h1 className="mt-1 font-mono text-2xl font-black uppercase tracking-tight sm:text-3xl">
          TERMUX LINUX &amp; WIRELESS PC PAIRING
        </h1>
        <p className="mt-2 text-sm text-[var(--text-secondary)]">
          Run on-device ARM64 Linux via Termux, or pair with your Windows PC over LAN or Tailscale.
        </p>
      </header>

      <section className="nb-card p-6 space-y-4">
        <div className="border-b-2 border-[var(--border-color)] pb-2.5 font-mono text-base font-black uppercase">
          01 // TERMUX SETUP (PHONE-ONLY LINUX)
        </div>

        <div className="border-2 border-[var(--border-color)] bg-[var(--bg-invert)] p-3.5 font-mono text-xs text-[var(--text-invert)]">
          CRITICAL: Install Termux from <strong>F-Droid or GitHub Releases</strong>. The Google Play Store build is deprecated and blocks external commands.
        </div>

        <ol className="list-decimal space-y-2 pl-5 text-sm text-[var(--text-secondary)]">
          <li>Install <strong>Termux</strong> from F-Droid or GitHub Releases.</li>
          <li>
            In Freefall <strong>TERM → TERMUX</strong>, tap <strong>Copy Setup &amp; Open Termux</strong> and paste the one-line bootstrap command into Termux. This enables <code>allow-external-apps = true</code> in <code>~/.termux/termux.properties</code> and installs core dev tools.
          </li>
          <li>Grant Android <strong>&quot;Display over other apps&quot;</strong> permission to Termux if background execution requires it.</li>
          <li>
            Return to Freefall and tap <strong>Test Connection</strong> until you see <code>● Termux Verified &amp; Connected</code>.
          </li>
        </ol>

        <CodeBlock
          label="TERMUX RELOAD COMMAND"
          code={`# Confirm allow-external-apps = true in ~/.termux/termux.properties\ntermux-reload-settings`}
        />
      </section>

      <section className="nb-card p-6 space-y-4">
        <div className="border-b-2 border-[var(--border-color)] pb-2.5 font-mono text-base font-black uppercase">
          02 // WIRELESS PC COMPANION PAIRING
        </div>

        <ol className="list-decimal space-y-2 pl-5 text-sm text-[var(--text-secondary)]">
          <li>Run the <strong>Freefall Desktop / Daemon</strong> app on your Windows PC.</li>
          <li>
            In Freefall Android, tap the <strong>Pair PC Host</strong> pill (top bar) or <strong>Settings → Wireless PC Pairing</strong> and scan the QR code (or tap <strong>Auto-Scan LAN</strong>).
          </li>
          <li>
            For mobile data / away-from-home access, enable <strong>Tailscale</strong> on both your PC and phone and connect using your Tailscale IP.
          </li>
        </ol>

        <div className="border-2 border-[var(--border-color)] bg-[var(--bg-muted)] p-3.5 font-mono text-xs">
          ENDPOINT FORMAT: <strong>100.x.y.z:4890</strong> // Authenticated via <code>crypto.timingSafeEqual</code> Bearer token.
        </div>
      </section>
    </div>
  );
}
