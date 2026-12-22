import { CodeBlock } from "@/components/CodeBlock";

export default function CloudBuildPage() {
  return (
    <div className="space-y-6">
      <header className="nb-card p-6">
        <div className="font-mono text-[11px] font-bold uppercase text-[var(--text-muted)]">
          MODULE 05 // MOBILE-ONLY CI/CD &amp; HOSTING
        </div>
        <h1 className="mt-1 font-mono text-2xl font-black uppercase tracking-tight sm:text-3xl">
          CLOUD BUILD (GITHUB ACTIONS) &amp; WEBSITES
        </h1>
        <p className="mt-2 text-sm text-[var(--text-secondary)]">
          Tapping the <strong>Cloud</strong> icon in <strong>TERM</strong> opens <strong>Cloud Build · Actions</strong> for your linked GitHub repository.
        </p>
      </header>

      <section className="nb-card p-6 space-y-4">
        <div className="border-b-2 border-[var(--border-color)] pb-2.5 font-mono text-base font-black uppercase">
          1-TAP SETUP CI WORKFLOW (.github/workflows/ci.yml)
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="border-2 border-[var(--border-color)] bg-[var(--bg-muted)] p-4">
            <div className="font-mono text-xs font-black uppercase">ANDROID GRADLE</div>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
              Builds <code>./gradlew assembleDebug</code> and uploads <code>app-debug-apk</code> as a downloadable artifact.
            </p>
          </div>
          <div className="border-2 border-[var(--border-color)] bg-[var(--bg-muted)] p-4">
            <div className="font-mono text-xs font-black uppercase">NODE / REACT / NEXT.JS</div>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
              Runs <code>npm install</code> (or <code>npm ci</code> when <code>package-lock.json</code> exists), <code>npm run build --if-present</code>, and <code>npm test --if-present</code>.
            </p>
          </div>
          <div className="border-2 border-[var(--border-color)] bg-[var(--bg-muted)] p-4">
            <div className="font-mono text-xs font-black uppercase">PYTHON</div>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
              Sets up Python 3.11, installs <code>requirements.txt</code>, and runs <code>pytest</code>.
            </p>
          </div>
        </div>
      </section>

      <div className="grid gap-4 md:grid-cols-2">
        <section className="nb-card p-5 space-y-2">
          <div className="font-mono text-sm font-black uppercase">IN-APP APK INSTALLER</div>
          <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
            When an Android CI run succeeds, tap <strong>INSTALL &lt;artifact&gt;</strong> directly inside the Cloud Build dialog to download and install the APK on your phone.
          </p>
          <p className="font-mono text-[11px] text-[var(--text-muted)]">
            Requires <code>actions/upload-artifact@v4</code> pointing to <code>**/build/outputs/apk/debug/*.apk</code>.
          </p>
        </section>

        <section className="nb-card p-5 space-y-2">
          <div className="font-mono text-sm font-black uppercase">FAILED LOG READER &amp; &quot;FIX WITH AI&quot;</div>
          <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
            If a Cloud Build fails, Freefall automatically fetches the failing job&apos;s error lines. Tap <strong>FIX WITH AI</strong> to send the exact log to the coding agent so it can repair your code or workflow YAML.
          </p>
        </section>
      </div>

      <section className="nb-card p-6 space-y-3">
        <div className="font-mono text-sm font-black uppercase">
          LIVE WEBSITE HOSTING (GITHUB PAGES)
        </div>
        <p className="text-sm text-[var(--text-secondary)]">
          Use <strong>Deploy to GitHub Pages</strong> (<code>deploy-pages.yml</code>) for a live <code>https://&lt;user&gt;.github.io/&lt;repo&gt;/</code> URL. If <code>Set up Node.js</code> or <code>npm ci</code> fails, remove <code>cache: &apos;npm&apos;</code> when no <code>package-lock.json</code> exists, or tap <strong>REPAIR CI YAML</strong>.
        </p>

        <CodeBlock
          label="ANDROID APK UPLOAD-ARTIFACT"
          code={`- name: Upload Debug APK\n  uses: actions/upload-artifact@v4\n  with:\n    name: app-debug-apk\n    path: '**/build/outputs/apk/debug/*.apk'`}
        />
      </section>
    </div>
  );
}
