
# HealthBook Token - Smart Queue Management System

A mobile-first hospital queue management application allowing patients to book tokens and track wait times live, while staff manage the patient flow.

## Project Structure

- `/src` (Root): React Frontend Code
- `/backend`: Python FastAPI Backend + SQLite Database
- `metadata.json`: Project Configuration

## Features

- **Patient Portal**: Book appointments, view live queue status, receive smart notifications.
- **Staff Portal**: Manage active queues, call next patient, view analytics.
- **Smart Queue**: Auto-incrementing tokens, estimated wait time calculation.
- **Notifications**: Updates for "Approaching", "Your Turn", and "Delays".

## Setup Instructions

### Frontend (React)
1. Ensure Node.js is installed.
2. Run `npm install` to install dependencies.
3. Run `npm start` to launch the development server.
4. Open the browser (default `http://localhost:3000`).

### Backend (Python)
1. Navigate to the `backend` folder.
2. Install dependencies: `pip install -r requirements.txt`.
3. Run the server: `python main.py`.
4. The API will be available at `http://localhost:8000`.

*Note: The current frontend is configured to use a Mock Service (`services/mockBackend.ts`) for demonstration purposes to ensure the app runs instantly in browser environments without requiring a live Python server. To switch to the real backend, update the service layer to make HTTP calls to localhost:8000.*

## Database
The system uses `sqlite3`. The database file `healthbook.db` is automatically created in the `backend/` directory upon running `main.py`.

## User Roles
- **Patient**: Access via Home Screen.
- **Reception**: Access via Account -> Switch to Staff Mode (Code: SNEHA).
