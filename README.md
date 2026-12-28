# CampusFix - Campus Complaint Management System

A full-stack MERN application for submitting, tracking, and resolving campus complaints with role-based access control.

## Tech Stack
- Frontend: React 18, Vite
- Backend: Node.js, Express.js, JWT, bcryptjs
- Database: MongoDB Atlas (Mongoose)

## Features
- JWT authentication (Register / Login / Session restore)
- Role-based dashboards (student and admin)
- Students: submit, view, filter, and delete their own complaints
- Admins: view all complaints, filter by status/category, update status (pending, in-progress, resolved), add remarks, and delete complaints

## Local Setup
1. Install dependencies:
   npm run install:all
2. Copy .env.example to .env and fill in MONGO_URI and JWT_SECRET.
3. Run the backend (Terminal 1):
   npm run dev:server
4. Run the frontend (Terminal 2):
   npm run dev:client
5. Open http://localhost:5173 (API status at http://localhost:5000/).