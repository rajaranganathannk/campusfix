# CampusFix

A MERN stack web app for students at Francis Xavier Engineering College to report hostel, Wi-Fi, classroom, or maintenance issues and see when they get fixed.

I built this as a full-stack alternative to a PocketBase-based project. I went with MongoDB Atlas instead of local MongoDB because I didn't want to install and run the service on my laptop.

## What it uses
- React + Vite on the frontend (`client/`), talking to the API with normal `fetch`
- Node.js + Express on the backend (`server/`) for JWT auth, bcrypt password hashing, and checking student vs admin roles
- MongoDB Atlas with Mongoose for storing users and complaints

## Features
- Students can sign up, submit a complaint with a category and location, search/filter their list, and delete their own entries.
- Admins can see all complaints across campus, search by title or location, filter by status or category, change status (`pending`, `in-progress`, `resolved`), add inline remarks, and delete tickets.

## Screenshots

<img width="1920" height="1080" alt="Screenshot 2026-12-28 234309" src="https://github.com/user-attachments/assets/ef0578ed-70b7-4c48-95e5-d6f69baa3004" />

<img width="1920" height="1080" alt="Screenshot 2026-12-28 234345" src="https://github.com/user-attachments/assets/bbd1736a-d691-4bda-aa4c-46a5656fa428" />

## How to run it
1. Run `npm run install:all`
2. Copy `.env.example` to `.env` and fill in your `MONGO_URI` and a `JWT_SECRET`.
3. Terminal 1 (backend): `npm run dev:server`  
   Runs on `http://localhost:5000` (health check at `/api/health`; added a small JSON response on `/` so it doesn't show a 404).
4. Terminal 2 (frontend): `npm run dev:client`  
   Open `http://localhost:5173`.

## Testing and limitations
I manually tested signup, login, creating complaints, search/filters, status changes, inline remarks, and deleting tickets for both student and admin accounts.

One limitation: anyone can pick `admin` on the signup form right now so it's easier to test both dashboards. In a real deployment, admin accounts would be created through a seed script or by an existing admin.

## Where I used Code0
1. Initial scaffold — used Code0 to set up the Express server, Mongoose models, JWT middleware, and React pages, then hooked it up to MongoDB Atlas and checked it runs on port 5000.
2. Root API route — added `GET /` in `server/src/index.js` so visiting `localhost:5000` shows a status JSON instead of a 404, and checked it after nodemon restarted.
3. FXEC edits — tweaked the colors in `main.css` and changed the form labels/placeholders in `AuthPage.jsx` and `DashboardPage.jsx` to match my college.
4. Inline remark box and search — replaced `window.prompt()` with an inline input field using `editingId` and `remarkDraft`, and added a simple search filter for title and location.
5. Quick secret check — ran `git grep` across `client/` to make sure no `MONGO_URI`, `JWT_SECRET`, or API keys ended up in the frontend code.
