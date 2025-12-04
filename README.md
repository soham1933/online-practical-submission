# Online Practical Submission (Tailwind Glassmorphism)

This archive contains a full-stack skeleton for your project:
- Frontend (React + TailwindCSS) in `client/`
- Backend (Node + Express + MongoDB) in `server/`

## Quick start

### Backend
1. `cd server`
2. copy `.env.example` to `.env` and set `MONGO_URI` and `JWT_SECRET`
3. `npm install`
4. `node seedAdmin.js` (optional - creates admin user)
5. `npm run dev` or `npm start`

### Frontend
1. `cd client`
2. `npm install`
3. `npm start`
> Note: Tailwind output file `src/styles/tailwind-output.css` is a placeholder. After `npm install`, run:
> `npx tailwindcss -i ./src/styles/tailwind-input.css -o ./src/styles/tailwind-output.css --minify`

Files were created at: /mnt/data/online-practical-submission

## Troubleshooting
- If login returns 400: ensure `.env` has MONGO_URI and JWT_SECRET set and DB is running.
- Run `node seedAdmin.js` in server to create admin user.
