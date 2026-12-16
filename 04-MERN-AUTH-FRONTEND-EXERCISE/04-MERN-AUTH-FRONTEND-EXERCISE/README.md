# Exercise 04 - Frontend Authentication Workflow

React + Vite frontend for the Exercise 3 Bank Requests backend.

## Before running

1. Open `vite.config.js` and replace `https://YOUR-BANK-REQUESTS-BACKEND.onrender.com` with your Exercise 3 Bank Requests Render URL (no trailing slash).
2. Open `vercel.json` and replace the same placeholder with the same Render URL.
3. Do not use the Document-Control backend URL unless it is actually the Bank Requests backend.

## Install and run

```bash
npm install
npm audit
npm run dev
```

Open http://localhost:5173.

## Build

```bash
npm run build
```

## Deploy to Vercel

Import the existing `MERN-FSD` GitHub repository and set:

- Root Directory: `04-MERN-AUTH-FRONTEND-EXERCISE`
- Framework: Vite
- Build Command: `npm run build`
- Output Directory: `dist`
- Environment Variables: none

The Vercel rewrite forwards `/api/*` to Render, and the second rewrite serves the React app for client-side routes.

## Security notes

- The frontend never reads or stores the httpOnly token.
- The browser sends the cookie automatically because requests use the same-origin `/api` path.
- React asks `GET /api/auth/me` to restore the session.
- Do not change the backend cookie settings for this proxy-based exercise.

## Important

The axios version is pinned to the version specified in the supplied exercise PDF. If `npm install` reports that the version cannot be found or `npm audit` reports an issue, stop and confirm the required version with your trainer rather than silently changing it.
