export default function WorkspacesPage() {
  return (
    <div className="space-y-6">
      <header className="nb-card p-6">
        <div className="font-mono text-[11px] font-bold uppercase text-[var(--text-muted)]">
          MODULE 06 // TEAMS &amp; MULTI-DEVICE
        </div>
        <h1 className="mt-1 font-mono text-2xl font-black uppercase tracking-tight sm:text-3xl">
          CROSS-DEVICE COLLABORATIVE WORKSPACES
        </h1>
        <p className="mt-2 text-sm text-[var(--text-secondary)]">
          Share mirrored files, staged diffs, and member attribution across devices in real time.
        </p>
      </header>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="nb-card p-5 space-y-2">
          <div className="inline-block border-2 border-[var(--border-color)] bg-[var(--bg-invert)] px-2 py-0.5 font-mono text-xs font-black text-[var(--text-invert)]">
            STEP 01
          </div>
          <h2 className="font-mono text-sm font-black uppercase">
            CREATE OR SELECT WORKSPACE
          </h2>
          <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
            Open the <strong>Workspace switcher</strong> (top bar) to create a shared workspace or switch between existing ones.
          </p>
        </div>

        <div className="nb-card p-5 space-y-2">
          <div className="inline-block border-2 border-[var(--border-color)] bg-[var(--bg-invert)] px-2 py-0.5 font-mono text-xs font-black text-[var(--text-invert)]">
            STEP 02
          </div>
          <h2 className="font-mono text-sm font-black uppercase">
            INVITE TEAMMATES (INV-XXXX)
          </h2>
          <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
            Invite by email (generates a short <code>INV-XXXX</code> code and live Firestore notification) or share the <strong>Workspace ID</strong>.
          </p>
        </div>

        <div className="nb-card p-5 space-y-2">
          <div className="inline-block border-2 border-[var(--border-color)] bg-[var(--bg-invert)] px-2 py-0.5 font-mono text-xs font-black text-[var(--text-invert)]">
            STEP 03
          </div>
          <h2 className="font-mono text-sm font-black uppercase">
            LIVE FILE &amp; DIFF SYNC
          </h2>
          <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
            Once accepted, mirrored files (<code>/workspaces/{"{id}"}/files</code>), staged diffs (<code>/workspaces/{"{id}"}/staged</code>), and member attribution badges sync in real time.
          </p>
        </div>
      </div>
    </div>
  );
}
