# CampusFix

A campus complaint portal built with the MERN stack so students at Francis Xavier Engineering College can report hostel, Wi-Fi, classroom, or maintenance issues and track when they get fixed.

I built this as a full-stack alternative to a PocketBase-based project, switching to MongoDB Atlas because I didn't want to install a local MongoDB service on my machine.

## Stack
- Frontend: React + Vite (using plain fetch instead of Axios)
- Backend: Node.js, Express, JWT auth, bcryptjs
- Database: MongoDB Atlas with Mongoose

## How it works
- **Students** can sign up, raise a complaint with a category and location, filter their list, and delete entries if needed.
- **Admins** see all campus complaints, filter by status or category, move issues from `pending` to `in-progress` or `resolved`, leave remarks, and delete tickets.

## Running it locally
1. Install packages for both client and server:
   `npm run install:all`
2. Copy `.env.example` to `.env` and add your `MONGO_URI` and a random `JWT_SECRET`.
3. Start the backend in one terminal:
   `npm run dev:server`
   (Health check: `http://localhost:5000/api/health` — I also added a simple JSON message at `/` so it doesn't throw a 404 when opened directly.)
4. Start the frontend in another terminal:
   `npm run dev:client`
   Open `http://localhost:5173`.