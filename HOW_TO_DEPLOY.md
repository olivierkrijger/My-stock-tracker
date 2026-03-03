# 🚀 How to Deploy Your Stock Tracker — 100% FREE
### No coding needed. Takes about 15 minutes!

---

## What you'll need
- A free **GitHub** account → github.com
- A free **Vercel** account → vercel.com
- A free **Google Gemini API key** → aistudio.google.com (completely free!)

---

## STEP 1 — Get Your FREE Google Gemini API Key

1. Go to **aistudio.google.com**
2. Sign in with your Google account
3. Click **"Get API Key"** in the top left
4. Click **"Create API key"**
5. Copy the key (looks like: `AIzaSy...`) and save it — you'll need it in Step 3

✅ This is completely free — no credit card needed!

---

## STEP 2 — Upload Your App to GitHub

1. Go to **github.com** and create a free account (or sign in)
2. Click **"+"** (top right) → **"New repository"**
3. Name it: `my-stock-tracker`
4. Click **"Create repository"**
5. Click **"uploading an existing file"**
6. Drag and drop ALL the files from this folder into the upload area
7. Click **"Commit changes"**

✅ Your code is safely stored on GitHub!

---

## STEP 3 — Deploy on Vercel (your free live website)

1. Go to **vercel.com** → sign in with your GitHub account
2. Click **"Add New Project"**
3. Find your `my-stock-tracker` repository → click **"Import"**
4. Before clicking Deploy, scroll to **"Environment Variables"** and add:
   - **Name:** `GEMINI_API_KEY`
   - **Value:** paste your key from Step 1
5. Click **"Deploy"** — wait about 2 minutes

✅ Your app is now LIVE at something like: `my-stock-tracker.vercel.app`

---

## STEP 4 — Add More Stocks (anytime!)

**Option A — From inside the app:**
Click the **"+ ADD STOCK"** button in the top right of your app. Fill in the ticker, name, and shares. Done! (Note: these disappear on refresh — use Option B to save them permanently)

**Option B — Save them permanently:**
Open `src/portfolio.js` on GitHub, uncomment or add a line like:
```
{ symbol: "ASML", name: "ASML Holding NV", shares: 1, avgCost: 700, currency: "EUR", type: "stock", emoji: "🔬" },
```
Save the file → Vercel auto-updates your app within 1 minute!

---

## How much does it cost?

| Thing | Cost |
|---|---|
| Gemini API | **FREE** (up to 1,500 requests/day) |
| Vercel hosting | **FREE** |
| Custom domain (optional) | ~€10/year |

For personal use checking your stocks, you will never hit the free limit. 🎉

---

## Troubleshooting

**"Could not load analysis"**
→ Double-check your GEMINI_API_KEY in Vercel → Settings → Environment Variables

**App isn't updating after I changed portfolio.js**
→ Go to Vercel dashboard → your project → click "Redeploy"

**I want my own domain like mystocks.com**
→ Buy a domain on Namecheap or GoDaddy → In Vercel go to your project → "Domains" → add it

---

You've got this! The whole thing should take 15 minutes. 💪
