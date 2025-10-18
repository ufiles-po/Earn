# Backend (Earnest Possibilities - Demo)

## Setup (local)
1. Copy `.env.example` to `.env` and fill values (MONGO_URI, JWT_SECRET, EMAIL_USER, EMAIL_PASS).
2. Install dependencies:
   ```
   cd backend
   npm install
   ```
3. Start server:
   ```
   npm run start
   ```
   For development with auto-restart:
   ```
   npm run dev
   ```

## Notes
- This is a demo app. Deposits are auto-approved and no real money is involved.
- For Gmail SMTP, create an App Password and set EMAIL_PASS to it.
