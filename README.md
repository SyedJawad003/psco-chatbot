# Pakistan Society of Clinical Oncology Website

The PSCO website is a Next.js project configured for static export. `npm run build` creates the deployable site in `out/`, which can be uploaded to a static host such as Hostinger.

## Run and build the website

```sh
npm install
npm run dev
```

Set `NEXT_PUBLIC_CHAT_API_URL` in `.env.local` before building. The current example is in `.env.example`. Then run:

```sh
npm run build
```

The floating PSCO Assistant sends chat messages to that URL. The URL is public website configuration; never put private API keys in `NEXT_PUBLIC_*` variables.

## PSCO Assistant backend

The separate Vercel serverless API is in [`psco-chat-api/`](./psco-chat-api/). Configure that directory as the Vercel project root and follow its [deployment instructions](./psco-chat-api/README.md).

Set `GEMINI_API_KEY` and `PSCO_CHAT_ALLOWED_ORIGINS` only in the backend's Vercel environment. Do not put the Gemini key in the static website environment.
