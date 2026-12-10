# Talgat AI 2.1.1 — runtime configuration audit

Checked: 10 December 2026. This is a configuration-presence audit of the existing Netlify project. It does not expose secret values and does not prove every external provider can complete a paid request.

## Netlify environment configuration observed

| Variable | Presence / scope | Meaning |
|---|---|---|
| `GROQ_API_KEY` | Configured for branch deploys, deploy previews and production | Main chat and transcription can call Groq |
| `HEYGEN_API_KEY` | Configured for branch deploys, deploy previews and production | HeyGen TTS key is present; voice access still requires a successful provider response |
| `TALGAT_COMMERCIAL_MODE` | Enabled | Account metering is active; guest bypass is required and covered by tests |
| `TALGAT_OWNER_EMAIL` | Configured | Owner matching remains server-side; the value is intentionally not reproduced here |

## Not configured in the inspected Netlify environment

- `GEMINI_API_KEY` / `GOOGLE_API_KEY`: image-generation route has no configured Google image key and should report that image generation is unavailable.
- `TALGAT_TTS_API_KEY`: OpenAI TTS route is not configured.
- `FISH_API_KEY` / `FISH_VOICE_ID`: Fish Audio route is not configured.
- `QWEN_VOICE_URL` / `QWEN_VOICE_TOKEN`: Qwen voice endpoint is not configured.
- `NOVA_LLM_ENDPOINT` / `NOVA_MODEL` / `NOVA_LLM_API_KEY`: separate NOVA chat endpoint is not configured; the primary app chat uses `/api/chat` and Groq.

## What is and is not verified

- CI mocks verify chat prompt construction, retrieval, error handling, voice endpoint behavior, guest metering, PWA files and account/commerce invariants.
- Android CI runs unit tests, lint and an Android 13 emulator smoke test for WebView load, microphone permission, file upload picker and file save.
- Live staging smoke checks (after the staging deployment) verify the anonymous chat route against the real configured Groq provider, knowledge endpoint, speech provider status, service worker and privacy page.
- The speech status endpoint can confirm that a provider key is configured, but this audit does not send a paid text-to-speech request. Actual audio output and voice quality should be checked on a physical phone.
- Image generation cannot be considered available until a Google/Gemini image key is configured and a real request is successfully tested.
- No external model provider guarantees factual accuracy; validate important answers and generated code.

## Security

Secret values were not copied into this file, source control, client assets or the final report. Keep all provider keys in Netlify's secret environment configuration with Functions scope. Rotate a key if it has ever been exposed in a public place.
