# Earnest Possibilities (Demo)

This is a demo full-stack project (educational) that simulates a crypto-style wallet dashboard with:
- Register / Login (JWT)
- Demo deposits that auto-approve
- Daily +$5 growth cron job (node-cron)
- Email notifications using Gmail SMTP (Nodemailer)
- Frontend built with React + Material UI

**IMPORTANT:** This is a demo. It does NOT handle real money or real crypto transfers.

## Local setup

### Backend
1. Open `backend/.env.example` and copy to `backend/.env`. Fill in your values:
   - `MONGO_URI` (use MongoDB Atlas or local MongoDB)
   - `JWT_SECRET` (random string)
   - `EMAIL_USER` (your gmail, e.g. maltyenergy@gmail.com)
   - `EMAIL_PASS` (your Gmail app password)
2. Install & run:
   ```
   cd backend
   npm install
   npm run start
   ```

### Frontend
1. Copy `frontend/.env.example` to `frontend/.env` if you want to change API URL.
2. Install & run:
   ```
   cd frontend
   npm install
   npm start
   ```

The frontend expects the backend API at `http://localhost:5000/api` by default.

## Files included
- backend/: Node/Express server, models, routes, mailer
- frontend/: React + Material UI SPA

Enjoy — this is a safe demo to learn full-stack deployment and features.

