# PSCO chat API

Standalone Vercel Node.js function for the static PSCO website.

`vercel.json` selects Vercel's Other framework mode, leaves the output directory explicitly empty so Vercel skips a static build/output step, and applies the 30-second limit to the API function. `npm run build` is available as a local TypeScript check; it is not configured as a Vercel static build command.

## Deploy

Set this folder (`psco-chat-api`) as the Vercel project's root directory and select the "Other" framework preset. Leave any dashboard Build Command and Output Directory overrides blank. Vercel detects `api/psco-chat.ts` as a serverless function. Configure these environment variables in the Vercel project:

- `GEMINI_API_KEY`: private Gemini API key; keep it in Vercel and never add it to the static website.
- `PSCO_CHAT_ALLOWED_ORIGINS`: `https://psco.com.pk,http://localhost:3000` (replace or extend with the exact production site origins).

The function uses Google's stable `gemini-3.5-flash-lite` model with the Gemini API `generateContent` endpoint. Remove any old `GEMINI_MODEL` variable from the Vercel project; the handler selects the supported model directly.

The function endpoint will be `https://<your-vercel-project>.vercel.app/api/psco-chat`.

## Check locally

```sh
npm install
npm run build
```

The function accepts `POST` JSON `{ "messages": [{ "role": "user" | "assistant", "content": "..." }] }` and returns `{ "reply": "..." }`. It also answers CORS preflight `OPTIONS` requests.
