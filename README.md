# Advisory On-Demand — Deployment Guide

## What's in this folder

- `src/app/page.js` — The full chat interface
- `src/app/api/chat/route.js` — Secure API route (keeps your API key private)
- `package.json` — Project dependencies

---

## Step 1: Get your Anthropic API key

1. Go to https://console.anthropic.com
2. Create an account and add a payment method
3. Click "API Keys" in the left sidebar
4. Click "Create Key" — copy it and save it somewhere safe

---

## Step 2: Deploy to Vercel

1. Go to https://vercel.com and sign up for a free account
2. Click "Add New Project"
3. Choose "Upload" and drag this entire folder in
4. Before clicking Deploy, click "Environment Variables"
5. Add a new variable:
   - Name: `ANTHROPIC_API_KEY`
   - Value: (paste your key from Step 1)
6. Click Deploy

Vercel will give you a live URL like `advisory-on-demand.vercel.app`

---

## Step 3: Embed in Squarespace

1. In Squarespace, go to your member-gated page
2. Add a "Code Block"
3. Paste this, replacing YOUR_VERCEL_URL with your actual URL:

```html
<iframe
  src="https://YOUR_VERCEL_URL.vercel.app"
  width="100%"
  height="850px"
  frameborder="0"
  style="border: none;"
></iframe>
```

---

## Updating the app

Any time you want to change the look, copy, or AI behavior — work with Claude to update `src/app/page.js`, then re-upload the folder to Vercel. Changes go live in under a minute.
