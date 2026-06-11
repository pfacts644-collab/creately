# Creately — Caption Writer Setup Guide

## Project Structure
```
creately-captions/
├── api/
│   └── generate.js       ← Serverless function (Anthropic API call)
├── caption-writer.html   ← Your frontend
├── vercel.json           ← Vercel config
├── .env.example          ← Template for your API key
├── .gitignore            ← Keeps .env out of GitHub
└── README.md
```

---

## Step 1 — GitHub pe upload karo

1. GitHub.com pe jaao → New repository banao (e.g. `creately`)
2. Apni saari files upload karo (ya Git CLI use karo)
3. `.env` file **mat upload karo** — `.gitignore` already block karta hai

---

## Step 2 — Vercel se connect karo

1. [vercel.com](https://vercel.com) pe jaao → Sign up with GitHub
2. "Add New Project" → apna GitHub repo select karo
3. Deploy click karo

---

## Step 3 — API Key add karo (IMPORTANT)

Vercel Dashboard mein:
1. Project → **Settings** → **Environment Variables**
2. Add karo:
   - **Name:** `ANTHROPIC_API_KEY`
   - **Value:** `sk-ant-api03-tumhari-actual-key`
3. Save → **Redeploy** karo

---

## Local Testing (vercel dev)

```bash
# Install Vercel CLI
npm install -g vercel

# Project folder mein jaao
cd creately-captions

# .env file banao
cp .env.example .env
# .env mein apni actual API key daalo

# Local server start karo
vercel dev
# Opens at http://localhost:3000
```

---

## Ab se workflow

```
Code edit karo → git add . → git commit -m "update" → git push
```
Vercel automatically deploy kar dega — 30 seconds mein live! 🚀
