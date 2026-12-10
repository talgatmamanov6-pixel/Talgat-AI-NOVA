# Talgat AI 2.1.1 — staging

Universal AI assistant with guest-first chat, Netlify Functions, a curated starter knowledge corpus, PWA shell, and an Android WebView wrapper.

## Current safe deployment path

- Repository: https://github.com/talgatmamanov6-pixel/Talgat-AI-NOVA
- Work branch: `talgat-ai-direct-staging`
- Staging branch: `talgat-ai-2-staging`
- Netlify project: `talgat-ai`
- Staging URL: https://talgat-ai-2-staging--talgat-ai.netlify.app/
- Production URL: https://talgat-ai.netlify.app/

Changes on the work branch do not alter production. Merge to the staging branch only after CI passes. Do not merge to `main` until the owner has tested staging and approved production.

## Guest access and accounts

- Main chat opens in guest mode; mandatory sign-in and email confirmation are not required for chat, voice, transcription and image routes.
- Guest chat history and interface preferences are stored locally on the device.
- Existing account sign-in, registration, password recovery, owner permissions, account-specific local histories and paid-account endpoints remain separate and optional.
- Account and owner endpoints continue to require a verified Identity session.
- Commercial metering permits guest requests to run without creating an account wallet; per-IP rate limits still apply.
- Do not remove Identity tables, passwords, owner email configuration or existing account records.

## API

- `GET /api/status`: reports whether the Groq key is configured; this is not a live provider health check.
- `POST /api/chat`: main Groq chat endpoint; retrieves up to four matching local knowledge documents before calling the model.
- `GET /api/knowledge`: actual document count, subject distribution and source metadata.
- `POST /api/knowledge`: subject-filtered keyword retrieval.
- `GET /api/speech`: reports which TTS providers are configured without exposing keys.
- `POST /api/speech`: speech synthesis, only for configured providers.
- `POST /api/transcribe`: speech-to-text via Groq when configured.
- `POST /api/images`: image generation when Google/Gemini credentials and model access are configured.

## Knowledge corpus

See [KNOWLEDGE_AUDIT.md](KNOWLEDGE_AUDIT.md). Current corpus: 39 records total, of which 36 are curated subject summaries and 3 are project-internal documents. It is a starter corpus, not all of Wikipedia or a complete academic library.

## Build and tests

Requirements: Node.js 22+, npm, JDK 17, Android SDK / Gradle 8.9 for Android.

```bash
npm ci --ignore-scripts
npm test
node --check netlify/functions/api.mjs
node --check netlify/functions/knowledge.mjs
node --check netlify/functions/speech.mjs
node --check netlify/functions/transcribe.mjs
node --check web/app.js
node --check src/account.mjs
```

GitHub Actions:
- `.github/workflows/staging-checks.yml`: syntax, API/voice/commerce/knowledge tests and PWA files.
- `.github/workflows/android-install.yml`: Android unit tests, lint, Android 13 emulator smoke test, signed non-debuggable test APK and SHA-256 checksum.

The CI APK uses a one-time signing key created inside the workflow. It is suitable for sideloaded testing, not a Play Store release and not an in-place upgrade path. The permanent release signing key must be generated and stored by the publisher outside this repository.

## PWA

The web app has a manifest and an offline shell service worker. Chat, AI, transcription, TTS and image generation still require internet. Offline mode only makes the cached interface available.

## Server environment variables (names only)

- Chat and transcription: `GROQ_API_KEY`, optional `GROQ_MODEL`.
- Image generation: `GEMINI_API_KEY` or `GOOGLE_API_KEY`, optional `TALGAT_IMAGE_MODEL`.
- Optional TTS: `TALGAT_TTS_API_KEY`, `FISH_API_KEY`, `FISH_VOICE_ID`, `FISH_MODEL`, `HEYGEN_API_KEY`, `HEYGEN_VOICE_ID`, `HEYGEN_VOICE_MODEL`, `QWEN_VOICE_URL`, `QWEN_VOICE_TOKEN`.
- Optional commercial accounts: `TALGAT_COMMERCIAL_MODE`, `TALGAT_OWNER_EMAIL`.

Never print or commit secret values. A configured flag is not proof that the provider will answer successfully; verify with real requests and account billing settings.

## Store preparation

See [MARKETPLACE_LISTING.md](MARKETPLACE_LISTING.md) and the draft [Privacy Policy](web/privacy.html). The privacy page still requires a real publisher contact before public release. Store age rating, data safety forms, screenshots, icon assets, AAB, stable signing key and physical-device testing remain publisher release tasks.

## Important limits

- No complete Wikipedia or full world-science corpus is bundled.
- AI answers can be wrong; code and factual claims require review.
- TTS/image functions work only when their provider credentials and access are configured.
- The app does not have unrestricted access to the phone or other user accounts.
- Production has not been updated by this staging work.
