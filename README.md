# Hubb Dating Backend

Node.js + Express + PostgreSQL backend for Hubb AI Dating Copilot.

## Setup

```bash
npm install
cp .env.example .env
# Edit .env with your keys
npm start
```

## Environment Variables

- `OPENAI_API_KEY` – OpenAI API key (GPT‑4o‑mini)
- `DATABASE_URL` – Render PostgreSQL connection string
- `APPLE_SHARED_SECRET` – App Store subscription validation secret
- `NODE_ENV` – `development` or `production`

## Deploy

- Push to GitHub
- Connect Render → "New Web Service" → choose this repo
- Add the environment variables above in Render dashboard

## API Routes

- `POST /api/suggestions` – Generate AI suggestions
- `POST /api/subscription/verify` – App Store receipt validation
- `GET /api/usage` – User usage stats

## DB Schema (see `db/migrations.sql`)

- users
- usage_logs
- subscriptions

---
