## Project Overview

This project is a **full‑stack TypeScript application** consisting of:
- **Backend**: Node.js, Express, TypeScript, Drizzle ORM, PostgreSQL (`backend` folder)
- **Frontend**: React, Vite, TypeScript, Tailwind CSS (`frontend` folder)

The application appears to focus on **contact management** (see `ContactsPage.tsx`) and integrates with a PostgreSQL database (see `Supabase DB.png`).

---

## Prerequisites

- **Node.js**: v18+ (LTS recommended)
- **npm**: v9+ (bundled with Node)
- **PostgreSQL** database (local or hosted, e.g. Supabase)

Make sure you have a running PostgreSQL instance and the connection details available (host, port, database, user, password).

---

## Project Structure

- **`backend/`**: Express API server (TypeScript)
  - `src/index.ts`: Server entry point
  - `src/db.ts`: Database / Drizzle configuration
  - `src/validation.ts`: Request validation using Zod
- **`frontend/`**: React + Vite + Tailwind application
  - `src/ContactsPage.tsx`: Main contacts UI
  - `src/api.ts`: Frontend API utilities
  - `src/main.tsx`: React entry point
  - `src/style.css`: Tailwind styles
- **`Supabase DB.png`**: Database schema / ERD reference
- **`UI&UX.png`**: UI/UX design reference

---

## Backend Setup (`backend`)

1. **Install dependencies**

   ```bash
   cd backend
   npm install
   ```

2. **Configure environment variables**

   Create a `.env` file in the `backend` folder (if not already present) and define at least:

   ```bash
   DATABASE_URL=postgres://USER:PASSWORD@HOST:PORT/DB_NAME
   PORT=4000
   ```

   Adjust the variable names/values to match `src/db.ts` and any other config you use.

3. **Run the backend in development**

   ```bash
   npm run dev
   ```

   This will start the Express server using `ts-node-dev`. The default port is whatever is configured in `src/index.ts` / `.env` (commonly `4000`).

4. **Build for production (optional)**

   ```bash
   npm run build
   ```

   This compiles TypeScript to JavaScript in the `dist` folder.

---

## Frontend Setup (`frontend`)

1. **Install dependencies**

   ```bash
   cd frontend
   npm install
   ```

2. **Configure API base URL**

   Check `src/api.ts` for the backend API base URL (e.g. `http://localhost:4000`). Update it if your backend runs on a different host/port.

3. **Run the frontend in development**

   ```bash
   npm run dev
   ```

   Vite will start a dev server (by default on `http://localhost:5173`). Follow the URL printed in the terminal.

4. **Build for production (optional)**

   ```bash
   npm run build
   ```

   This outputs the production build to the `dist` folder.

---

## Running the Full Stack

1. **Start the backend**

   ```bash
   cd backend
   npm run dev
   ```

2. **Start the frontend (in a separate terminal)**

   ```bash
   cd frontend
   npm run dev
   ```

3. Open the frontend URL (e.g. `http://localhost:5173`) in your browser. Make sure the backend URL in `src/api.ts` matches the actual backend address.

---

## Scripts Reference

- **Backend (`backend/package.json`)**
  - `npm run dev`: Start the Express server in development mode (TypeScript via `ts-node-dev`).
  - `npm run build`: Compile TypeScript to JavaScript (`dist`).

- **Frontend (`frontend/package.json`)**
  - `npm run dev`: Start Vite dev server.
  - `npm run build`: TypeScript check + Vite production build.
  - `npm run preview`: Preview the production build locally.

---

## Notes

- **Database migrations / schema**: This project uses **Drizzle ORM**; check `backend/src/db.ts` and related files for table definitions and migration strategy.
- **Validation**: Request validation is handled with **Zod** (`backend/src/validation.ts` and `frontend` forms via `zod` + `react-hook-form`).
- **UI & UX**: Tailwind utility classes and any custom styling are defined in `frontend/src/style.css` and `tailwind.config.cjs`. See `UI&UX.png` for design reference.

