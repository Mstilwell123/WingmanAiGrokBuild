# WingmanAI (WingmanAi.us)

Calm AI coach for high-stakes moments. v1 is a Next.js App Router app with 85 categories, Medical and Car Accident worked flows, a scam-help path, and local-first notes.

## Docs

PRDs live in [`docs/prd/`](docs/prd/). Category data is in `src/data/categories.ts`. Partner map is in `src/data/partners.ts`.

## Develop

```bash
npm install
npm run dev
```

```bash
npm run lint
npx tsc --noEmit
npm run build
npm start
```

Optional checkout: set `NEXT_PUBLIC_WHOP_CHECKOUT_URL`. If it is unset, `/pricing` shows “Checkout link coming soon.”

## Guardrails

WingmanAI is an AI coach, not a lawyer, insurer, or emergency dispatcher — call 911 first if anyone is hurt. Partner cards appear only after coaching, with FTC disclosure. No runtime Exa calls.
