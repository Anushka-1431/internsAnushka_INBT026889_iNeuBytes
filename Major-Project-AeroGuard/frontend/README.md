# AeroGuard React + Vite Frontend

A responsive frontend for the AeroGuard aviation incident classifier.

## Prerequisites
- Node.js 20.19+ or 22.12+ recommended
- npm
- AeroGuard FastAPI backend running at `http://127.0.0.1:8000`

## Run on Windows
1. Extract this folder.
2. Open Command Prompt in the `AeroGuard_Frontend` folder.
3. Install dependencies:

   ```cmd
   npm install
   ```

4. Start the development server:

   ```cmd
   npm run dev
   ```

5. Open the URL printed by Vite, usually `http://localhost:5173`.

## Backend
The app calls:
- `GET http://127.0.0.1:8000/health`
- `POST http://127.0.0.1:8000/predict`

To change the backend URL, create a `.env` file in this folder using `.env.example` as a template, then restart Vite.

## Important
- Keep the FastAPI backend running in a separate terminal.
- This is a research prototype, not a certified aviation safety system.
- The displayed test Macro F1 is the held-out test score recorded in the project metadata.
