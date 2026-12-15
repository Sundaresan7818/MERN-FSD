# Exercise 03 – User and Request Models (Bank Loan Requests)

REST API for customer loan requests and bank staff review.

## Setup
1. Install Node.js 18+ and MongoDB.
2. Run `npm install`.
3. Copy `.env.example` to `.env`.
4. Put a new long random value in `JWT_SECRET`. Keep `.env` private.
5. Run `npm run dev`.
6. In a second terminal run `npm run create-admin` once.
7. Remove `ADMIN_PASSWORD` from `.env` after the admin is created.

Base URL: `http://localhost:5000`

## Routes
- GET `/health`
- POST `/api/auth/register`
- POST `/api/auth/login`
- POST `/api/auth/logout` (login required)
- GET `/api/auth/me` (login required)
- POST `/api/requests` (USER)
- GET `/api/requests/my` (USER)
- GET `/api/requests` (ADMIN)
- GET `/api/requests/:id` (owner or ADMIN)
- PATCH `/api/requests/:id` (owner, PENDING only)
- PATCH `/api/requests/:id/cancel` (owner, PENDING only)
- PATCH `/api/requests/:id/status` (ADMIN, PENDING only)
- GET `/api/users` (ADMIN)
- GET `/api/users/:id` (ADMIN)
- GET `/api/users/:id/requests` (ADMIN)
- DELETE `/api/users/:id` (ADMIN; ADMIN accounts cannot be deleted)

## Create request JSON
```json
{"loanType":"HOME","amount":2500000,"tenureMonths":240,"purpose":"Purchase of a 2 BHK apartment in Chennai"}
```
Allowed loan types: HOME, PERSONAL, EDUCATION, VEHICLE. Amount: 10,000–10,000,000. Tenure: whole number 6–360. Purpose: 10–200 characters.

## Decision JSON
```json
{"status":"APPROVED","remarks":"Documents verified"}
```
Rejecting requires remarks. Requests leave PENDING only once; APPROVED, REJECTED and CANCELLED are locked. The request owner is always taken from the login cookie, not the request body.

Login uses an HTTP-only `token` cookie. Enable cookies in Postman. Passwords are hashed and never returned. `.env` and `node_modules` must not be committed.
