# Diamond Dossier — MLB Matchup Oracle

AI-powered MLB matchup predictor. Pick two teams, and Claude pulls live records,
recent form, head-to-heads, probable pitchers, and lineups via web search to
predict the winner.

## Architecture

```
┌─────────────────┐         ┌──────────────────┐         ┌──────────────┐
│  React + Vite   │  /api/  │  Express server  │  https  │  Anthropic   │
│  (port 5173)    │ ──────► │   (port 3001)    │ ──────► │     API      │
└─────────────────┘         └──────────────────┘         └──────────────┘
       browser                  Node.js proxy            holds API key
```

The Express server is a thin proxy that holds your `ANTHROPIC_API_KEY` and
forwards requests. The browser never sees the key.

## Setup (5 minutes)

### 1. Install Node.js

You need Node.js 18 or newer. Check with:

```bash
node --version
```

If you don't have it: https://nodejs.org (LTS version)

### 2. Get an Anthropic API key

1. Go to https://console.anthropic.com
2. Create an account (or log in)
3. Add a payment method and load some credits ($5 is plenty to start)
4. Go to **Settings → API Keys** and create a new key
5. Copy it (starts with `sk-ant-api03-...`)

### 3. Install dependencies

From inside this folder:

```bash
npm install
```

This pulls in React, Vite, Tailwind, Express, and a few utilities.

### 4. Add your API key

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

Open `.env` and paste your key after `ANTHROPIC_API_KEY=`.

### 5. Run it

```bash
npm run dev
```

This starts both servers at once. You'll see:

```
[server] ✓ Diamond Dossier API running on http://localhost:3001
[vite]   ➜  Local: http://localhost:5173/
```

Open http://localhost:5173 in your browser.

## Usage

1. Pick two teams from the dropdowns
2. Click **Predict the Winner**
3. Wait 20–40 seconds while Claude does live web research
4. Read the verdict, stats comparison, probable pitchers, strengths/weaknesses,
   and reasoning

## Cost

Each prediction makes one API call with web search enabled. Roughly:

- ~$0.02–0.05 per prediction with `claude-sonnet-4-6`
- Web search adds a small per-search fee

You can swap to `claude-haiku-4-5-20251001` in `src/App.jsx` for cheaper but less
detailed predictions, or `claude-opus-4-7` for sharper analysis at higher cost.

## Project structure

```
diamond-dossier-mlb/
├── package.json          # Dependencies + npm scripts
├── vite.config.js        # Vite dev server + /api proxy to Express
├── tailwind.config.js    # Tailwind content paths
├── postcss.config.js     # PostCSS plugins
├── index.html            # HTML entry
├── server.js             # Express proxy (forwards to Anthropic API)
├── .env                  # YOUR API KEY (gitignored)
├── .env.example          # Template
└── src/
    ├── main.jsx          # React entry
    ├── App.jsx           # Main UI component
    └── index.css         # Tailwind imports
```

## Troubleshooting

**"Missing ANTHROPIC_API_KEY in .env file"**
You skipped step 4. Copy `.env.example` to `.env` and add your key.

**"API error 401"**
Your API key is invalid or has no credits. Check the Anthropic console.

**"API error 404" mentioning the model**
Anthropic has retired or renamed the model. Open `src/App.jsx`, find the
`model:` line in the `analyze` function, and update it. Current options:
`claude-opus-4-7`, `claude-sonnet-4-6`, `claude-haiku-4-5-20251001`.

**"Could not parse analysis response"**
Claude returned text the parser couldn't read. Try again — the model occasionally
wraps JSON in extra prose.

**Port already in use**
Something else is on 3001 or 5173. Change `PORT` in `.env` (and `vite.config.js`
to match), or stop the other process.

## Going further

- Deploy: build with `npm run build`, serve `dist/` from any static host, and
  deploy `server.js` to a Node host (Railway, Render, Fly.io, Heroku). Set
  `ANTHROPIC_API_KEY` as an env var on the host.
- Cache predictions for the same matchup within a day to save API spend.
- Add a "three-game series" mode that runs three predictions with different
  probable starters.
