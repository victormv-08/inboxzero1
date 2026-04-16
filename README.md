# AI Inbox Cleaner

A starter Next.js app that connects to Gmail, summarizes emails with OpenAI, and generates reply drafts.

## What’s included

- Next.js App Router frontend
- Gmail helper with OAuth token support
- AI analysis and reply generation endpoints
- Simple local setup with `GMAIL_TEST_TOKEN`

## Setup

1. Copy the project into GitHub.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create `.env.local` from `.env.example`.
4. Add your OpenAI key and Google OAuth credentials.
5. Update `GOOGLE_REDIRECT_URI` in the Google Cloud console to:
   ```text
   http://localhost:3000/api/auth/callback
   ```
6. For fast local testing, paste a Gmail token JSON or a raw access token into `GMAIL_TEST_TOKEN`.

> Do not commit `.env.local` or your Google token to version control.

## Run

```bash
npm run dev
```

Open http://localhost:3000

## How it works

- Visit the app and click **Connect Gmail**.
- Google OAuth returns a token stored in a secure cookie.
- The app fetches the latest Gmail messages and sends them to OpenAI.
- OpenAI returns a category and summary for each email.
- You can generate a reply draft for any message.

## Notes

- This project uses Google OAuth and a cookie-based token flow for local testing.
- In production, add persistent token storage, refresh handling, and stronger session protection.
 - If you want, I can also add Stripe billing and a full team plan flow.
