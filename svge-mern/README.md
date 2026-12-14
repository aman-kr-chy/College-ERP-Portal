# Bihar Institute of Health & Management Studies (BIHMS) MERN Stack App

This is a complete full-stack MERN application for an Indian education consultancy called "Bihar Institute of Health & Management Studies (BIHMS)".

## Tech Stack
- **Database**: MongoDB
- **Backend**: Express.js, Node.js
- **Frontend**: React (Vite)
- **Styling**: Vanilla CSS (Mobile-first, responsive)

## Setup Instructions

1. Install root dependencies:
   ```bash
   npm install
   ```

2. Install backend dependencies:
   ```bash
   cd backend && npm install
   ```

3. Install frontend dependencies:
   ```bash
   cd frontend && npm install
   ```

4. Seed the admin user:
   ```bash
   cd backend && node seed.js
   ```

5. Start both servers:
   ```bash
   # Make sure you are in the root directory (svge-mern)
   npm run dev
   ```

6. Open the application:
   - **Website**: `http://localhost:5173`
   - **Admin Panel**: `http://localhost:5173/admin/login`
   - **Admin Credentials**: Email: `admin@bihms.in` | Password: `admin123`
