# MERN-FSD Exercise 2 — JWT Authentication with Secure Cookies

Standalone Express/MongoDB REST API. This exercise is intentionally independent of Exercise 1.

## Requirements
- Node.js 18 or newer
- MongoDB running locally, or a MongoDB connection string
- Postman (web app with Desktop Agent, or Postman desktop)

## Setup (PowerShell)
1. Open this folder in VS Code.
2. Open Terminal → New Terminal. Confirm the terminal path ends in `02-MERN-JWT-AUTH-EXERCISE`.
3. Install dependencies:
   ```powershell
   npm install
   ```
4. Create your environment file:
   ```powershell
   Copy-Item .env.example .env
   ```
5. Generate a secret:
   ```powershell
   node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
   ```
   Copy the output into `.env` as the value of `JWT_SECRET=`. Keep `.env` private.
6. Ensure MongoDB is running. The default database is `mern_fsd_jwt_auth`.
7. Create the initial admin:
   ```powershell
   npm run create-admin
   ```
   Use the ADMIN_EMAIL and ADMIN_PASSWORD values from `.env` to log in. After creation, remove ADMIN_PASSWORD (and other ADMIN_* values if desired) from `.env`.
8. Start the API:
   ```powershell
   npm run dev
   ```
9. Open `http://localhost:5000/health`; expected response: `{"message":"API is healthy"}`.

## Endpoints
| Method | Endpoint | Access |
|---|---|---|
| GET | `/health` | Public |
| POST | `/api/auth/register` | Public |
| POST | `/api/auth/login` | Public; sets httpOnly `token` cookie |
| POST | `/api/auth/logout` | Logged in |
| GET | `/api/auth/me` | Logged in |
| GET | `/api/users` | ADMIN |
| GET | `/api/users/:id` | Own profile or ADMIN |
| PATCH | `/api/users/:id` | Own profile or ADMIN; only ADMIN can change role |
| DELETE | `/api/users/:id` | ADMIN |
| POST | `/api/users` | Not implemented; returns 404 |

## Request examples
Register (`POST /api/auth/register`):
```json
{"name":"Test User","email":"user@example.com","password":"UserPass123!","age":21}
```
Login (`POST /api/auth/login`):
```json
{"email":"user@example.com","password":"UserPass123!"}
```
Update own profile (`PATCH /api/users/USER_ID`):
```json
{"name":"Updated User"}
```

Login response does not expose the JWT. The server stores it in an httpOnly cookie; Postman should retain cookies for subsequent requests. The middleware reads the token only from that cookie and reloads the user from MongoDB on every protected request.

## Important security notes
- Never commit `.env`, passwords, or JWT secrets. `.gitignore` excludes `.env` and `node_modules`.
- Registration always creates `USER`; a submitted `role` is ignored.
- Passwords are hashed with bcrypt before storage and are never returned in API responses.
- In production, use HTTPS and set `NODE_ENV=production` so the cookie's `secure` flag is enabled.
- Change the sample admin password before using this outside local testing.

## Postman
Import `postman/MERN-FSD-JWT-Auth.postman_collection.json`. Set the collection variable `baseUrl` to `http://localhost:5000`. The collection contains starter endpoint requests; run registration and login first. Postman must preserve cookies between requests.
