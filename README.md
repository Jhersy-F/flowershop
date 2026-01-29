# Flowershop Project

## Prerequisites
- Node.js (Latest LTS)
- PostgreSQL (Running on port 5432)

## Setup & Installation

### 1. Database
Ensure your PostgreSQL server is running.
The application connects to:
- **Host**: localhost
- **Port**: 5432
- **User**: postgres
- **Password**: postgres
- **Database**: flowershop

### 2. Backend (NestJS)
Navigate to the backend directory and install dependencies:
```bash
cd backend
npm install
```

Start the backend server:
```bash
npm run start:dev
```
The backend will run on `http://localhost:3000`.
*Note: On the first run, it will automatically seed the Super Admin user.*

### 3. Frontend (Angular)
Navigate to the frontend directory and install dependencies:
```bash
cd frontend
npm install
```

Start the frontend development server:
```bash
npm start
```
The frontend will run on `http://localhost:4200`.

## Default Credentials
**Super Admin:**
- **Username**: `admin`
- **Password**: `admin`
