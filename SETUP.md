# Quick Setup Guide

## Prerequisites
- Node.js (v14+)
- MongoDB (local or Atlas)

## Quick Start

### 1. Backend Setup
```bash
cd backend
npm install
cp .env.example .env  # Edit .env with your MongoDB URI
npm run seed           # Optional: Create demo data
npm run dev            # Start server on port 5000
```

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev            # Start app on port 3000
```

### 3. Access Application
- Open `http://localhost:3000`
- Employee: `/login` or `/register`
- Manager: `/manager/login`

## Demo Credentials (after seeding)

**Manager:**
- Email: `manager@company.com`
- Password: `manager123`

**Employee:**
- Email: `john@company.com`
- Password: `employee123`

## Environment Variables

### Backend (.env)
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/attendance-system
JWT_SECRET=your-secret-key
JWT_EXPIRE=7d
```

### Frontend (.env) - Optional
```env
VITE_API_URL=http://localhost:5000/api
```

