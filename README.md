# Industry English Mastery 🛢️

Adaptive B2 English quiz for Oil & Gas, Construction & Engineering professionals.
150 expressions · Phrasal Verbs · Verb/Noun/Adj + Preposition · AI-generated questions.

---

## Deploy to Vercel (free, 5 minutes)

### Step 1 — Get your Anthropic API key
1. Go to https://console.anthropic.com
2. Click **API Keys** → **Create Key**
3. Copy the key (starts with `sk-ant-...`)

### Step 2 — Put the project on GitHub
1. Create a free account at https://github.com if you don't have one
2. Click **New repository** → name it `english-mastery` → **Create**
3. Upload all these project files (drag & drop in the GitHub interface)

### Step 3 — Deploy on Vercel
1. Go to https://vercel.com → sign up free with your GitHub account
2. Click **Add New Project** → select your `english-mastery` repository
3. Click **Deploy** (Vercel auto-detects Vite)

### Step 4 — Add your API key
1. In Vercel, go to your project → **Settings** → **Environment Variables**
2. Add:
   - Name: `ANTHROPIC_API_KEY`
   - Value: `sk-ant-api03-...` (your key)
3. Click **Save** → go to **Deployments** → **Redeploy**

### Step 5 — Open on your phone
1. Your app is live at `https://english-mastery-xxx.vercel.app`
2. Open that URL in Safari (iPhone) or Chrome (Android)
3. **Add to Home Screen:**
   - iPhone: tap Share → "Add to Home Screen"
   - Android: tap ⋮ → "Add to Home Screen" or "Install App"
4. It now opens like a native app with no browser chrome!

---

## Run locally (optional)

```bash
npm install

# Create your local env file
cp .env.example .env.local
# Edit .env.local and add your ANTHROPIC_API_KEY

# For local dev you also need to run the API proxy separately.
# The easiest way is to install Vercel CLI:
npm i -g vercel
vercel dev
# This runs both the Vite frontend AND the /api/chat serverless function.

# App will be at http://localhost:3000
```

---

## Project structure

```
english-mastery/
├── api/
│   └── chat.js          ← Vercel serverless proxy (API key lives here)
├── src/
│   ├── main.jsx         ← React entry point
│   └── App.jsx          ← The full app (150 expressions, 3 tabs, AI questions)
├── index.html           ← PWA-ready HTML shell
├── vite.config.js       ← Vite build config
├── vercel.json          ← Vercel routing rules
├── package.json
└── .env.example         ← Copy to .env.local with your API key
```

---

## Security

- Your Anthropic API key is stored **only** in Vercel's environment variables
- The browser calls `/api/chat` (your own server) — never Anthropic directly
- The key never appears in the JavaScript bundle
- Optional: set `ALLOWED_ORIGIN` to your Vercel URL to block other sites from using your proxy
