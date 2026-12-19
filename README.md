# CodeEditor IDE - Mobile Coding | Official Web Portal & Download Hub 🌐

### *The Official Landing Page, Device Check & APK Distribution Platform for CodeEditor IDE - Mobile Coding on Android*

[![Official Website](https://img.shields.io/badge/Website-Live_Portal-7C3AED?style=for-the-badge&logo=cloudflare&logoColor=white)](https://termcode-ide-website.pages.dev/)
[![GitHub Release](https://img.shields.io/badge/GitHub_Release-v1.43.1_Live-success?style=for-the-badge&logo=github&logoColor=white)](https://github.com/raj40870-pixel/CodeEditor-IDE/releases/tag/apk)
[![Indus Appstore](https://img.shields.io/badge/Indus_Appstore-v1.42_Live_·_v1.43.1_Review-00C853?style=for-the-badge&logo=googleplay&logoColor=white)](https://www.phonepeappstore.com/apps/education/code-editor/app.code.editor/?page=details&id=app.code.editor)
[![License](https://img.shields.io/badge/License-MIT-orange?style=for-the-badge)](LICENSE)

---

## 🌐 Official Website Portal

- 🔗 **Official Website Portal**: [https://termcode-ide-website.pages.dev/](https://termcode-ide-website.pages.dev/)
- 🏪 **Official Store Listing (Indus Appstore)**: [CodeEditor IDE on Indus Appstore](https://www.phonepeappstore.com/apps/education/code-editor/app.code.editor/?page=details&id=app.code.editor)
- 💻 **GitHub App Releases**: [raj40870-pixel/CodeEditor-IDE/releases/tag/apk](https://github.com/raj40870-pixel/CodeEditor-IDE/releases/tag/apk)
- 📱 **Latest GitHub Release**: **`v1.43.1`** (`versionCode = 41`, Target SDK 36, `arm64-v8a` 64-bit only, package `app.code.editor`)

---

## 📦 Releases & Version Status (`v1.43` Live · `v1.43.1` Live)

- **GitHub APK (`v1.43`, `versionCode = 40` — Live):** [`CodeEditor-v1.43.apk`](https://github.com/raj40870-pixel/CodeEditor-IDE/releases/tag/apk) (`3,676,246 bytes`, `aarch64`) — **Live and available on GitHub Releases.**
- **Latest GitHub APK (`v1.43.1`, `versionCode = 41` — Live):** [`CodeEditor-v1.43.1.final.apk`](https://github.com/raj40870-pixel/CodeEditor-IDE/releases/download/apk/CodeEditor-v1.43.1.final.apk) (`3,557,231 bytes` / `3.39 MB`, 64-bit-only `arm64-v8a`, Target SDK 36) — **Published and live on GitHub Releases.** Submitted to Indus Appstore (currently under review).
  - **SHA-256:** `782B00DA7EE97AA3FE77963FB9CF3EF1E4255BD3D3FC434D0C0E3068465C59E2`
  - **What's New:** 64-bit-only `arm64-v8a`, AI terminal confirmation guard, storage checks, `stderr` visibility, and Scala/Vala/D/C#/Bun fixes.
- **Indus Appstore (`v1.42` — Live):** Currently live on Indus Appstore (`app.code.editor`) while `v1.43.1` completes store review.

---

## ✨ Key Features (`v1.43.1`)

- **43 Live Programming Languages** — Write, compile, and run code natively on Android (`arm64-v8a` / `aarch64`) with zero root required and one-tap auto-toolchain setup.
- **Built-in BYOK AI Coding Assistant** — ChatGPT-style interface using your own API key (Gemini, OpenAI, Groq, OpenRouter, or Custom) encrypted locally via `AndroidKeyStore` (`AES-256-GCM`), with live working-model verification, persisted model selector, smart quota detection, voice-to-text mic, **Image (`JPG`/`PNG`/`WebP`), PDF, PPTX & text/code attachments**, saved chat history, and workspace-scoped coding/terminal tools with terminal confirmation guard.
- **Pro Multi-Tab Developer Browser** — Chrome-style tab switcher, `:8080` Live Dev Server (**HTML, CSS & JavaScript — Python Server**), Mobile/Desktop viewport toggle, and built-in **Developer Console** (live JS execution + HTML Source viewer).
- **Built-in Termux Linux Terminal** — Real `aarch64` Linux shell environment with `bash`, environment variables, interactive `stdin`/`stdout`, and clear `stderr` visibility.
- **On-Demand Toolchain Manager** — Downloads only the compilers/runtimes you need over HTTPS with pre-flight storage checks and **SHA-256** verification.
- **Smart Code Editor & Git UI** — Syntax highlighting, multi-tab editing, auto-completion, quick-insert symbol bar, and flat-dark GitHub integration (PAT, Clone, Pull, Status, Commit, Push).

---

## 🚀 Version Evolution

### ⚡ What's New in Version 1.43.1 (`versionCode = 41`, Target SDK 36) — Live on GitHub!
- 📱 **43 Offline Languages**: Run verified programming languages offline on Android with zero root required.
- 🤖 **6-Tab Pro UI with BYOK AI Assistant**: AI, Editor, Terminal, Runtime, Explorer, and Linux tabs with built-in DevTools and GitHub PAT support.
- 🛡️ **Safety & Stability Upgrades**: 64-bit-only `arm64-v8a` build, AI terminal confirmation guard, pre-flight storage checks, and clearer `stderr` visibility.
- 🔧 **Compiler Fixes**: Resolved Scala, Vala, D, C#, and Bun execution issues.

### ⚡ Version 1.43 (`versionCode = 40`, `aarch64`) — Live on GitHub!
- Published and available as [`CodeEditor-v1.43.apk`](https://github.com/raj40870-pixel/CodeEditor-IDE/releases/tag/apk) (`3,676,246 bytes`) on GitHub Releases.

### ⚡ Version 1.41 (`versionCode = 38`, Target SDK 36)
- 📱 **15 Offline Languages**: Initial expanded offline runtime bundle on Android with zero root required.
- 🧰 **5-Tab Pro UI**: Browser, Editor, Terminal, Git, and Explorer, with built-in DevTools and GitHub PAT support.
- 🏪 **Indus Appstore Release**: Officially published for package `app.code.editor`.

### ⚡ Version 1.40 (`versionCode = 37`, Target SDK 36)
- 🌐 **Built-in Linux Environment CDN Integration**:
  - Hosted official Linux bootstrap environment (`bootstrap-aarch64.zip`, 32.8 MB) directly on the `library` CDN (`v1.3.1`), bypassing external Termux server 504 Gateway Time-out failures.
  - Multi-hop redirect handling with automatic fallback mirrors for 1-click Linux environment installation.
- ⚡ **Multi-Hop CDN Redirect Handling for Compiler Toolchains**:
  - Upgraded `ToolchainInstaller.java` to support multi-hop redirect chains up to 6 hops across GitHub Releases CDN and Azure cloud blob storage with 45s connect / 120s read timeouts and SHA-256 verification.
- 🛠️ **Official Terminal `install.sh` Integration**:
  - Deployed official `install.sh` on `main` branch of the library repository supporting both `app.code.editor` and custom `$PREFIX` paths.

### 🛠️ Version 1.4.9 (`versionCode = 36`, Target SDK 36)
- 📂 **Smart Java Class Sync to Build Cache (`$HOME/.bin_cache`)**:
  - Zero duplicate `.java` files in user workspaces, isolated build cache execution, exact filename retention, and 24-hour cache cleanup.

---

## 🌟 Overview

This repository hosts the pure static frontend source code (HTML5, CSS3, vanilla JS), assets, and deployment configuration for the **CodeEditor IDE - Mobile Coding** official web portal, deployed live at [**https://termcode-ide-website.pages.dev/**](https://termcode-ide-website.pages.dev/) — no backend server, database, or API routes required.

The portal serves official APK download links, interactive `v1.43.1` app walkthroughs, a Device Compatibility Checker (`device-check.html`), and compiler setup guides.

---

## ✨ Portal Features

- **⚡ Official APK Download Hub**: Links directly to the latest verified release [`CodeEditor-v1.43.1.final.apk`](https://github.com/raj40870-pixel/CodeEditor-IDE/releases/download/apk/CodeEditor-v1.43.1.final.apk) (`versionCode = 41`, Target SDK 36, `arm64-v8a`, package `app.code.editor`), `v1.43`, and the Indus Appstore listing.
- **📱 Interactive App Preview Stage**: Switchable `v1.43.1` phone frame showcasing all 6 tabs (AI, Editor, Terminal, Runtime, Explorer, Linux) with arrow/keyboard controls and tap-to-zoom lightbox.
- **🧪 Device Check (`device-check.html`)**: Helps Android users verify architecture (`arm64-v8a`), Android version, RAM, and storage readiness before installing.
- **📦 Standardized Package Name (`app.code.editor`)**: Clean, store-compliant package ID for Indus Appstore and Android.
- **⚡ Compiler & Runtime Engines**: Pure Java Kotlin compilation, direct Mono C# execution, universal `/system/bin/sh` fallback, self-healing environment wrappers, zero-ELOOP extraction, and physical shared library materialization.
- **🎨 Modern Developer-Focused UI**: Semantic HTML5, modern CSS tokens, and vanilla JavaScript—fast first contentful paint and full mobile responsiveness.

---

## 🗺️ Search Engine Optimization & Google Search Console

- 🌐 **Live XML Sitemap**: [https://code-eidter-apk-website.vercel.app/sitemap.xml](https://code-eidter-apk-website.vercel.app/sitemap.xml)
- 🤖 **Live Robots.txt**: [https://code-eidter-apk-website.vercel.app/robots.txt](https://code-eidter-apk-website.vercel.app/robots.txt)
- 🔍 **Google Search Console Verification**: `google61d8850f40d616b0.html` (Domain Ownership Verified)
- 📄 **Indexed Pages**:
  - `/` (Home / Official App Portal & Setup Guide)
  - `/device-check.html` (Android Device Compatibility Check)
  - `/privacy` (Privacy Policy & Compliance)
  - `/version.json` (In-App Version Manifest)

---

## 📄 Published APK Metadata (`version.json`)

The existing `public/version.json` file in this repository is currently pinned to the hosted `pages.dev` `v1.40` manifest (`versionCode = 37`):

```json
{
  "versionCode": 37,
  "versionName": "1.40",
  "storeUrl": "https://www.phonepeappstore.com/apps/education/code-editor/app.code.editor/?page=details&id=app.code.editor",
  "apkUrl": "https://termcode-ide-website.pages.dev/apk/CodeEditor-v1.40.apk",
  "latestApkUrl": "https://termcode-ide-website.pages.dev/apk/CodeEditor-v1.40.apk",
  "websiteUrl": "https://termcode-ide-website.pages.dev/",
  "sha256": "c713779391a326d7333a08b52906417e47bee83ebfe6d2627f9637289afdd63a",
  "fileSize": "3.43 MB",
  "fileSizeBytes": 3594580,
  "releaseNotes": "CodeEditor IDE v1.40 (versionCode 37, Target SDK 36, package app.code.editor): Official latest download with 15 verified offline programming languages, embedded Linux environment, 5-tab Pro UI, Git and GitHub PAT support, and built-in Browser and DevTools.",
  "publishedAt": "2026-12-07"
}
```

---

## 🚀 How to Publish a New APK Release

1. **Upload the Release APK** to GitHub Releases under `raj40870-pixel/CodeEditor-IDE` (`tag/apk`).
2. **Update `public/version.json`** (when ready to switch the in-app OTA manifest to the new build URL, `versionCode`, `versionName`, `sha256`, and `releaseNotes`).
3. **Update Download Links** in `public/index.html` and release notes in `README.md`.
4. **Commit & Push**:
   ```bash
   git add public/version.json public/index.html README.md
   git commit -m "chore: release CodeEditor IDE v1.x.x"
   git push origin main
   ```

---

## 📂 Repository Structure

```text
code-editor-website/
├── server.js                   # Lightweight static file preview server on port 3000 (no API/backend)
├── public/
│   ├── assets/                 # App logos, banners, and v1.43.1 screenshots
│   ├── css/
│   │   └── style.css           # Website stylesheet matching brand theme
│   ├── js/
│   │   └── main.js             # Hero phone stage, lightbox & interactive logic
│   ├── index.html              # Main web portal and download landing page
│   ├── device-check.html       # Android device compatibility checker
│   ├── about.html              # About page
│   ├── privacy.html            # Privacy policy
│   ├── version.json            # In-app OTA update verification manifest
│   └── vercel.json             # Vercel caching, headers & routing configuration
└── README.md                   # Web portal documentation
```

---

## 📄 License

This website portal and documentation are licensed under the [MIT License](LICENSE).

CodeEditor IDE - Mobile Coding is free and open-source software built for developers worldwide! 💻📱
