# PhysioTrack

PhysioTrack is a full-stack web app for physiotherapists to create personalized exercise plans for patients and track adherence. It includes role-aware access for patients and physio/admin users, optional exercise video links, and progress tracking.

## Problem Statement
Physiotherapists need a simple system to create and track personalized rehab plans for patients, including optional exercise videos.

## Project Option
- Final project rubric option: Option 3 (Custom Project)

## Team Setup
- Team mode: Solo
- Ownership: Full stack (frontend, backend, deployment)
- Cadence: Daily 30-minute check-in with personal task log updates

## Target Users
- Real user (minimum): 1 physiotherapist tester
- Additional potential users (3-5):
  - 2 physiotherapists from local clinic network
  - 2 patients undergoing home rehab
  - 1 physiotherapy intern
- Use frequency: Physiotherapists 3-5 times/week, patients daily

## MVP Scope
MVP allows patients to register/login, and allows physio/admin users to create, update, and manage treatment plans with exercise instructions and optional video URLs. Patients can view only their assigned plans and submit completion progress. Both roles use protected dashboards tailored to their permissions.

### MVP Features
1. Role-aware authentication (`PATIENT`, `PHYSIO`, `ADMIN`)
2. Treatment plan CRUD for physio/admin users
3. Exercise entries with instructions + optional `videoUrl`
4. Patient plan visibility and progress update
5. Dashboard views by role

### Nice-to-Have (Post-MVP)
1. Progress charts
2. Notifications/reminders
3. In-app messaging/comments
4. Direct media upload pipeline

## Tech Stack
- Frontend: React + Vite + React Router + Axios
- UI: Tailwind CSS + Lucide Icons
- Backend: Node.js + Express
- Database: MongoDB Atlas + Mongoose
- Auth: JWT + bcrypt
- Security: Helmet, CORS, rate limiting, validation/sanitization

## Planned Pages (Required 5)
1. Landing/Home
2. Login
3. Registration
4. Dashboard (role-aware)
5. Profile/Settings

## API Summary
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `POST /api/plans`
- `GET /api/plans`
- `GET /api/plans/:id`
- `PUT /api/plans/:id`
- `DELETE /api/plans/:id`
- `POST /api/plans/:id/progress`

## Core Data Models
- `User`
- `TreatmentPlan`
- `PlanProgress`

See `docs/database-schema.md` and `docs/api-spec.md` for full details.

## Sprint Backlog
- `docs/sprint-backlog.md`

## User Stories
- `docs/user-stories.md`

## Design System
- `DESIGN.md`

## Setup Instructions

### 1. Clone
```bash
git clone <your-repo-url>
cd PhysioTrack
```

### 2. Client setup
```bash
cd client
npm install
npm run dev
```

### 3. Server setup
```bash
cd ../server
npm install
cp .env.example .env
npm run dev
```

### 4. Environment Variables
Required variables are listed in `server/.env.example`.

## Environment Variables (Server)
- `NODE_ENV`
- `PORT`
- `DATABASE_URL`
- `JWT_SECRET`
- `JWT_EXPIRES_IN`
- `CLIENT_URL`

## Screenshots
Add at least 3 screenshots before submission:
1. Landing page
2. Dashboard (physio)
3. Dashboard (patient)

## Live URL
- Frontend: TBD (Vercel)
- Backend: TBD (Render)

## Known Issues
- Sprint 0 scaffold only; feature completion happens during Sprint 1 and Sprint 2.
## Seed Physio/Admin Account

To create the first physiotherapist account with admin rights:

```bash
cd server
npm run seed:physio-admin
```

Required variables in `server/.env`:
- `SEED_PHYSIO_NAME`
- `SEED_PHYSIO_EMAIL`
- `SEED_PHYSIO_PASSWORD`