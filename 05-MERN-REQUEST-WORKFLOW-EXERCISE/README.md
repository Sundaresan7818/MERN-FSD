# Loan Request Workflow – Exercise 05

Standalone MERN application following the trainer's workflow: DRAFT → PENDING → APPROVED / REJECTED / CANCELLED. Draft discard is a soft delete.

## Requirements
Node.js 22 LTS, MongoDB Atlas (or local MongoDB), Git.

## Run backend
1. `cd server`
2. `npm install`
3. Copy `.env.example` to `.env` and set `MONGO_URI` and a long random `JWT_SECRET`.
4. `npm run dev`
5. Health check: `http://localhost:5000/health`

Create one admin after configuring `.env`: set `ADMIN_NAME`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, then run `npm run admin`. Remove `ADMIN_PASSWORD` from `.env` after creation.

## Run frontend
In another terminal:
1. `cd client`
2. `npm install`
3. `npm run dev`
4. Open `http://localhost:5173`

Register normal USER accounts in the app. Admin is created only by the script.

## API
- Auth: POST `/api/auth/register`, POST `/api/auth/login`, POST `/api/auth/logout`, GET `/api/auth/me`
- Requests: POST `/api/requests`, GET `/api/requests/my`, GET `/api/requests` (ADMIN), GET `/api/requests/:id`, PATCH `/api/requests/:id`, PATCH `/api/requests/:id/submit`, DELETE `/api/requests/:id`, PATCH `/api/requests/:id/cancel`, PATCH `/api/requests/:id/status` (ADMIN)

## Deployment
Deploy `server` to Render with root directory `05-MERN-REQUEST-WORKFLOW-EXERCISE/server`, build `npm install`, start `npm start`. Set `MONGO_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN=1d`, `NODE_ENV=production`. Update `client/vercel.json` with your Render URL, push, then deploy `client` to Vercel with root directory `05-MERN-REQUEST-WORKFLOW-EXERCISE/client`, build `npm run build`, output `dist`.

## Important
Do not commit `.env` or `node_modules`. Run the full Postman and browser test cases from the trainer's Exercise 05 PDF before submission.
