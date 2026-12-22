export default function SecurityPage() {
  return (
    <div className="space-y-6">
      <header className="nb-card p-6">
        <div className="font-mono text-[11px] font-bold uppercase text-[var(--text-muted)]">
          MODULE 07 // TRUST &amp; HARDENING
        </div>
        <h1 className="mt-1 font-mono text-2xl font-black uppercase tracking-tight sm:text-3xl">
          SECURITY &amp; PRIVACY ARCHITECTURE
        </h1>
        <p className="mt-2 text-sm text-[var(--text-secondary)]">
          Hardware-backed credential storage, automatic secret scrubbing, Shadow Staging, and strict path protection.
        </p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="nb-card p-5 space-y-2">
          <div className="font-mono text-sm font-black uppercase">ENCRYPTED ON-DEVICE STORAGE</div>
          <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
            All AI API keys, GitHub tokens, and PC Bearer tokens are stored in Android hardware-backed <code>EncryptedSharedPreferences</code> (<code>SecureCredentialStore</code>) and are never logged or exported in plain text.
          </p>
        </div>

        <div className="nb-card p-5 space-y-2">
          <div className="font-mono text-sm font-black uppercase">AUTOMATIC SECRET REDACTION</div>
          <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
            API keys (<code>AIza…</code>, <code>nvapi-…</code>, <code>gsk_…</code>, <code>sk-ant-…</code>, <code>sk-or-…</code>, <code>ghp_…</code>, <code>github_pat_…</code>) and Bearer tokens are scrubbed from terminal buffers, error banners, and logs before display.
          </p>
        </div>

        <div className="nb-card p-5 space-y-2">
          <div className="font-mono text-sm font-black uppercase">SCREEN &amp; PATH PROTECTION</div>
          <ul className="space-y-1.5 text-xs text-[var(--text-secondary)]">
            <li>• <code>FLAG_SECURE</code> blocks screenshots/recents previews on Auth, Pairing, and Settings screens.</li>
            <li>• <code>SensitiveFilePolicy</code> blocks reading or pushing <code>.env</code>, keystores, and private keys.</li>
            <li>• <code>GithubWebAuthDialog</code> disables <code>file://</code> and mixed-content access.</li>
          </ul>
        </div>

        <div className="nb-card p-5 space-y-2">
          <div className="font-mono text-sm font-black uppercase">PC DAEMON AUTHENTICATION</div>
          <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
            Local companion requests require <code>crypto.timingSafeEqual</code> Bearer token verification, and desktop control routes are restricted to loopback (<code>127.0.0.1</code>).
          </p>
        </div>
      </div>

      <div className="nb-card bg-[var(--bg-invert)] p-5 font-mono text-xs text-[var(--text-invert)]">
        SHADOW STAGING GUARANTEE: Every AI edit, manual save, and imported file goes through <strong>STAGING</strong> with a unified diff and SHA-256 verification before any write to PC disk (creates a safety Git stash first) or GitHub push.
      </div>
    </div>
  );
}
