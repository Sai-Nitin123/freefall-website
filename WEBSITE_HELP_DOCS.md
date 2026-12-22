# Freefall IDE — Official Help Website & Dynamic AI Assistant Specification (`v1.2.1`)

> **Purpose:** Complete content, information architecture, troubleshooting guide, and **Dynamic AI Help Chatbot** specification for the official Freefall IDE Help & Documentation website (linked directly from **Settings → Help & Documentation** inside the Android app).

---

## 1. Website Structure & Navigation

| Route / Section | Purpose | Target Audience |
|---|---|---|
| `/` (Home / Quick Start) | 3-minute setup: install APK, sign in, add a free AI key, send first prompt | First-time users |
| `/docs/tabs` | Walkthrough of `AGENTS`, `STAGING`, `FILES`, `TERM`, and `SETTINGS` | All users |
| `/docs/api-keys` | Step-by-step guide for free & paid BYOK keys (Gemini, NVIDIA NIM, Groq, Claude, OpenAI, OpenRouter) | All users |
| `/docs/termux-pc` | Termux Linux setup + Wireless PC Companion & Tailscale QR pairing | Power users |
| `/docs/cloud-build` | GitHub Actions 1-tap CI, APK installer, GitHub Pages deploy, and AI log fixer | Mobile-only builders |
| `/docs/workspaces` | Cross-device workspaces, `INV-XXXX` invitations, and live file/diff sync | Teams & multi-device users |
| `/docs/security` | Encryption, Shadow Staging, secret redaction, and Firestore rules | Security-conscious devs |
| `/faq` | Searchable troubleshooting for common errors | All users |
| **Floating / Embedded AI Help Widget** | Dynamic AI chatbot grounded on all Freefall docs to answer any user question | All users |

---

## 2. Quick-Start Guide (First 3 Minutes)

### Step 1: Sign In (100% In-App)
- **Continue with Google:** Uses native Android Credential Manager inside the app (no external browser redirect).
- **Continue with GitHub:** Uses Freefall's in-app GitHub OAuth modal (`GithubWebAuthDialog`) or Personal Access Token (`ghp_` / `github_pat_`) / Device Flow.
- **Automatic Account Linking:** If your Google and GitHub accounts share the same email, Freefall automatically links both providers to one Firebase account and restores your cloud workspaces and settings.
- **Offline Mode:** Tap **Continue Offline (Skip for Now)** to code, edit files, import local assets, and run `MOBILE` terminal commands without an account.

### Step 2: Add an AI API Key (BYOK — Free Options Available)
Freefall works with **any** of the following providers—connect 2+ for automatic mid-task failover:
1. **Google Gemini (`AIza…`) — Free Tier:** Visit [aistudio.google.com/apikey](https://aistudio.google.com/apikey) → **Create API Key** → paste in **Settings → Account & API Keys**. Supports multimodal vision, PDFs, and image generation.
2. **NVIDIA NIM (`nvapi-…`) — Free Tier:** Sign in at [build.nvidia.com](https://build.nvidia.com) → **Get API Key** for Nemotron Ultra 550B, DeepSeek, and Vision (`VL`) models.
3. **Groq (`gsk_…`) — Free Tier:** Visit [console.groq.com/keys](https://console.groq.com/keys) → **Create API Key** for ultra-fast Llama & Qwen inference.
4. **Anthropic (`sk-ant-…`), OpenAI (`sk-…`), OpenRouter (`sk-or-…`):** Paste your key in **Settings → Account & API Keys**; Freefall auto-detects the provider and syncs available models dynamically.

### Step 3: Send Your First Prompt
- Open the **AGENTS** tab, choose your **Mode** (**Coder** or **Architect**) and **Effort** (**Low**, **Medium**, **High**), attach files/images if needed, and ask Freefall to inspect, build, or fix code.

---

## 3. Core App Tabs Reference

### `AGENTS` — AI Coding Assistant & Multimodal Chat
- **Coder vs. Architect Mode:** *Coder* stages edits directly into Shadow Staging and runs verification commands; *Architect* plans, analyzes, and reviews before editing.
- **Effort Levels:**
  - **Low (up to 14 turns):** Quick questions and single-file tweaks.
  - **Medium (up to 28 turns):** Standard multi-file features and bug fixes.
  - **High (up to 48 turns):** Complex multi-file builds, architecture refactors, and deep debugging.
- **Attachments:** Supports camera photos, gallery images, PDFs (including scanned PDFs), and Office documents (`.docx`, `.pptx`, `.xlsx`, `.odt`, `.rtf`).
- **Auto-Failover & Recovery:** Transient network drops and `429`/`500`/`502`/`503`/`504` errors automatically retry; if a primary provider hits quota/busy and you have another key configured, Freefall seamlessly fails over while preserving all staged edits.

### `STAGING` — Shadow Staging & Outbox Queue
- **How Shadow Staging Works:** AI edits, manual editor saves, and imported device files **never** overwrite your PC or GitHub repo blindly. Every change lands in **STAGING** first with a unified diff and SHA-256 verification.
- **Review Actions:**
  - **Write to PC Disk:** Applies approved changes to your paired PC host (creates a safety Git stash first).
  - **Approve & Queue (Offline):** Marks edits `APPROVED_QUEUED` and coalesces them in the **Outbox** by `[branch:<name>]` so duplicate edits don't stack up.
  - **Push to GitHub / Open PR:** Commits directly to your target GitHub branch (supports binary/base64 images too) and automatically clears matching Outbox entries.

### `FILES` — Workspace Explorer, Sora Editor & Device Import
- **Hierarchical Tree & Search:** Browse all mirrored and staged files, or toggle code search to jump straight to any line in the Sora code editor.
- **+ NEW FILE → Create or Import from Device Storage:**
  - Type a path (e.g., `src/utils.ts`) to create a new file in Staging.
  - Or tap **Select File or Image from Device Storage** to import code, text, `.pdf`, or images (`.png`, `.jpg`, `.webp`, `.gif`, `.svg`, up to 2 MB) directly from your phone—works **100% offline**.
  - *Tip:* Type a folder prefix like `assets/` before tapping **Select File or Image from Device Storage** to place imported files inside that folder.
- **Branch Switcher & Commit Graph:** Switch GitHub branches, create feature branches, and inspect recent commits.

### `TERM` — 3 Execution Modes + Cloud Build
| Mode | Backing Runtime | Best For | Offline? |
|---|---|---|---|
| **MOBILE** | In-app V8 + virtual `fs`/`path` + WebView | Static HTML/CSS/JS, `node <file.js>`, React/Next.js `.tsx`/`.jsx` UI preview, `git init/status/add/commit/push` | Yes (except `git push/pull`) |
| **TERMUX** | On-device ARM64 Linux via Termux | Real `python`, `pip`, `pytest`, `node`, `npm`, `go`, `clang`, and `localhost:<port>` preview | Yes |
| **PC SHELL** | Paired PC daemon over LAN/Tailscale WebSocket | Full native builds (`./gradlew`, `npm run build`, `docker`, `cargo`), interactive PTY with auto-resize & ANSI/alt-screen (`vim`, `htop`) | Local LAN / Tailscale |

### `SETTINGS` — Account, API Keys, Themes, Pairing & Extensions
- **Themes & UI:** Switch between **Neo-Brutal** and **Liquid Glass** styles, Light/Dark modes, and color palettes.
- **Account & API Keys:** Link Google/GitHub, configure your community profile badge (`username`, optional `role`/designation), and manage all AI provider keys.
- **Extensions & Marketplace:** Toggle built-in Skill Packs, connect HTTPS/localhost MCP JSON-RPC servers, or search/install compatible Open VSX `.vsix` extensions.

---

## 4. Setting Up Termux & Wireless PC Pairing

### Termux Setup (Phone-Only Linux)
1. Install **Termux from F-Droid or GitHub Releases** *(the Google Play Store build is deprecated and blocks external commands)*.
2. In Freefall **TERM → TERMUX**, tap **Copy Setup & Open Termux** and paste the one-line bootstrap command into Termux. This enables `allow-external-apps = true` in `~/.termux/termux.properties` and installs core dev tools.
3. Grant Android **"Display over other apps"** permission to Termux if background execution requires it.
4. Return to Freefall and tap **Test Connection** until you see `● Termux Verified & Connected`.

### Wireless PC Companion Pairing
1. Run the Freefall Desktop / Daemon app on your Windows PC.
2. In Freefall Android, tap the **Pair PC Host** pill (top bar) or **Settings → Wireless PC Pairing** and scan the QR code (or tap **Auto-Scan LAN**).
3. For mobile data / away-from-home access, enable **Tailscale** on both your PC and phone and connect using your Tailscale IP (`100.x.y.z:4890`).

---

## 5. Cloud Build (GitHub Actions) & Websites

Tapping the **Cloud** icon in **TERM** opens **Cloud Build · Actions** for your linked GitHub repository:
- **1-Tap Setup CI Workflow:** Automatically detects your project type and pushes `.github/workflows/ci.yml`:
  - **Android Gradle:** Builds `./gradlew assembleDebug` and uploads `app-debug-apk` as a downloadable artifact.
  - **Node / React / Vite / Next.js:** Runs `npm install` (or `npm ci` when `package-lock.json` exists), `npm run build --if-present`, and `npm test --if-present`.
  - **Python:** Sets up Python 3.11, installs `requirements.txt`, and runs `pytest`.
- **In-App APK Installer:** When an Android CI run succeeds, tap **INSTALL <artifact>** directly inside the Cloud Build dialog to download and install the APK on your phone.
- **Failed Log Reader & "Fix with AI":** If a Cloud Build fails, Freefall automatically fetches the failing job's error lines. Tap **FIX WITH AI** to send the exact log to the coding agent so it can repair your code or workflow YAML.
- **Live Website Hosting:** GitHub Actions CI builds & tests your site; to host a live public static/frontend site, use **Deploy to GitHub Pages** (`deploy-pages.yml`) for a `https://<user>.github.io/<repo>/` URL.

---

## 6. Cross-Device Collaborative Workspaces

1. **Create or Select a Workspace:** Open the Workspace switcher (top bar) to create a shared workspace.
2. **Invite Teammates:** Invite by email (generates a short `INV-XXXX` code and live Firestore notification) or share the **Workspace ID**.
3. **Live Sync:** Once teammates accept the invite, mirrored files (`/workspaces/{id}/files`), staged diffs (`/workspaces/{id}/staged`), and member attribution badges sync across devices in real time.

---

## 7. Security & Privacy Architecture

- **Encrypted On-Device Storage:** All AI API keys, GitHub tokens, and PC Bearer tokens are stored in Android hardware-backed `EncryptedSharedPreferences` (`SecureCredentialStore`) and are never logged or exported in plain text.
- **Automatic Secret Redaction:** API keys (`AIza…`, `nvapi-…`, `gsk_…`, `sk-ant-…`, `sk-or-…`, `ghp_…`, `github_pat_…`) and Bearer tokens are scrubbed from terminal buffers, error banners, and logs before display.
- **Screen & Path Protection:** `FLAG_SECURE` blocks screenshots/recents previews on Auth, Pairing, and Settings screens; `SensitiveFilePolicy` blocks reading or pushing `.env`, keystores, and private keys; `GithubWebAuthDialog` disables `file://` and mixed-content access.
- **PC Daemon Auth:** Local companion requests require `crypto.timingSafeEqual` Bearer token verification, and desktop control routes are restricted to loopback (`127.0.0.1`).

---

## 8. Troubleshooting FAQ

- **Q: My offline edits still show as `DIFF` after I tapped Approve & Queue. Did it save?**  
  **A:** Yes. In offline mode, edits stay in Shadow Staging (`N staged (M queued)`) until pushed to GitHub or flushed to your PC. Duplicate saves on the same branch coalesce automatically so they don't stack.
- **Q: Google Sign-In says developer console / SHA-1 error (`28444`).**  
  **A:** Ensure your app's signing `SHA-1` and `SHA-256` are added to your Firebase Android app (`com.freefall.ide`), the OAuth consent screen allows your account (or is Published), and `app/google-services.json` includes `"client_type": 1`.
- **Q: GitHub Actions failed at `Set up Node.js` or `npm ci`.**  
  **A:** Remove `cache: 'npm'` from `actions/setup-node` if your repo does not have a committed `package-lock.json` (or tap **REPAIR CI YAML** in Freefall's Cloud Build dialog).
- **Q: Android Cloud Build succeeded, but no Install APK button appeared.**  
  **A:** Your workflow needs an `actions/upload-artifact@v4` step pointing to `**/build/outputs/apk/debug/*.apk`. Tap **REPAIR CI YAML** to generate a working Android workflow automatically.
- **Q: Termux still asks for one-time setup after running the command.**  
  **A:** Confirm Termux was installed from **F-Droid or GitHub Releases** (not Google Play), verify `allow-external-apps = true` is uncommented in `~/.termux/termux.properties`, and run `termux-reload-settings` inside Termux.

---

## 9. Dynamic AI Help Chatbot Specification (For the Website)

### 9.1 UX & Placement
- **Widget:** Persistent bottom-right **"Ask Freefall AI"** floating button + expandable drawer (and full-page `/assistant` view for mobile browsers opened from inside the Freefall app).
- **Starter Prompt Chips:**
  - *"How do I get a free AI API key?"*
  - *"Why is Termux not connecting?"*
  - *"How do I build an Android APK with Cloud Build?"*
  - *"How do I import images or files from my phone?"*
  - *"How do Shadow Staging and Outbox work offline?"*

### 9.2 Backend / Inference Architecture
1. **Primary (Zero-Exposure Proxy):** Deploy a lightweight serverless endpoint (e.g., **Cloudflare Worker** or **Vercel Edge Function** at `/api/help-chat`) holding a server-side Gemini (`gemini-2.5-flash`) or Groq (`llama-3.3-70b-versatile`) key in environment secrets, with IP rate limiting (e.g., `20 req/min`).
2. **Optional Client Fallback:** Allow power users to paste their own temporary Gemini/Groq key in the web widget if they exceed the public free-tier rate limit.
3. **Grounding (RAG / Context Injection):**
   - Index Sections **2 through 8** of this Markdown file into chunked embeddings or pass a compact structured knowledge base (`~6 KB`) directly in the system prompt so answers are always **100% up-to-date with `v1.2.1`** and never hallucinate non-existent buttons.

### 9.3 Chatbot System Prompt (Copy-Paste Ready)
```text
You are the official Freefall IDE Support Assistant (v1.2.1).
Answer user questions clearly, concisely, and accurately using ONLY the Freefall IDE documentation provided below.

Rules:
1. Give exact button names, tab names (AGENTS, STAGING, FILES, TERM, SETTINGS), and step-by-step instructions.
2. If a user pastes an error log (Gradle, npm, GitHub Actions, Termux, or Firebase), diagnose the root cause and give the exact fix.
3. Never ask users to paste private API keys, passwords, or tokens into chat.
4. If a feature is not supported (e.g., iOS build or Docker inside Termux), state that honestly and suggest the supported path (e.g., GitHub Actions Cloud Build or PC Shell).
5. Keep replies scannable with short bullet points and copyable commands.
```

### 9.4 Recommended Tech Stack for Deploying This Site
- **Static Docs + Chatbot:** **VitePress**, **Astro Starlight**, or **Next.js (App Router)** hosted free on **GitHub Pages**, **Cloudflare Pages**, or **Vercel**.
- **In-App Link Integration:** Add the deployed URL (e.g., `https://freefall-ide.pages.dev`) to **Settings → Help & Documentation** in `SettingsScreen.kt` as a 1-tap **"Open Online Docs & AI Help ↗"** card.
