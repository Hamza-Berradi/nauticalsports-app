# NauticalSports Platform - Migration to NestJS + Next.js

## Project Structure
- `/legacy_strapi`: Archived Strapi backend.
- `/backend`: New NestJS backend (Port 4000).
- `/frontend`: Next.js 14 frontend (Port 3000).
- `/prisma`: Database schema and seed script.

## Prerequisites
- Node.js 18+
- PostgreSQL running on `localhost:5432`.
- Database `nauticalsports` created (or allowed to be created by user).

## Setup Instructions

### 1. Database Setup
Ensure PostgreSQL is running.
Run migration to create tables:
```bash
cd backend
npx prisma migrate dev --name init --schema=../prisma/schema.prisma
```
Seed the database:
```bash
npx ts-node ../prisma/seed.ts
```

### 2. Backend Setup
```bash
cd backend
npm install
npm run start:dev
```
Backend runs on `http://localhost:4000`.

### 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
Frontend runs on `http://localhost:3000`.

## Configuration
- Root `.env.example` contains the shared environment variables.
- Backend uses `backend/.env`.
- Frontend uses `frontend/.env` (or locals).

## Migration Notes
- Auth is implemented with JWT and Passport.
- Database schema includes Users, Providers, Activities, Bookings, etc.
- TailwindCSS is configured in Frontend.
