# Employee Attendance System

A complete full-stack Employee Attendance Management System built with React, Node.js, Express, and MongoDB. This system supports role-based access with separate interfaces for Employees and Managers.

Name: SRIMICHAEL ,
College: SNS College of Engineering ,
Contact: 6381489175 .

## 🚀 Features

### Employee Features
- ✅ User Registration and Login
- ✅ Mark Attendance (Check In / Check Out)
- ✅ View Attendance History with Calendar View
- ✅ Monthly Summary (Present / Absent / Late days)
- ✅ Dashboard with Statistics
- ✅ Profile Management

### Manager Features
- ✅ Manager Login
- ✅ View All Employees Attendance
- ✅ Filter by Employee, Date, and Status
- ✅ Team Attendance Summary
- ✅ Team Calendar View
- ✅ Export CSV Reports
- ✅ Dashboard with Team-level Statistics

## 📋 Tech Stack

### Frontend
- **React 18** - UI Library
- **Zustand** - State Management
- **React Router** - Routing
- **Recharts** - Data Visualization
- **React Calendar** - Calendar Component
- **Axios** - HTTP Client
- **Vite** - Build Tool

### Backend
- **Node.js** - Runtime Environment
- **Express** - Web Framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **bcryptjs** - Password Hashing
- **CSV Writer** - CSV Export

## 📁 Project Structure

```
.
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   └── Attendance.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── attendance.js
│   │   └── dashboard.js
│   ├── middleware/
│   │   └── auth.js
│   ├── utils/
│   │   ├── generateToken.js
│   │   └── generateEmployeeId.js
│   ├── scripts/
│   │   └── seed.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Layout.jsx
│   │   │   └── PrivateRoute.jsx
│   │   ├── pages/
│   │   │   ├── employee/
│   │   │   │   ├── EmployeeLogin.jsx
│   │   │   │   ├── EmployeeRegister.jsx
│   │   │   │   ├── EmployeeDashboard.jsx
│   │   │   │   ├── MarkAttendance.jsx
│   │   │   │   ├── AttendanceHistory.jsx
│   │   │   │   └── EmployeeProfile.jsx
│   │   │   └── manager/
│   │   │       ├── ManagerLogin.jsx
│   │   │       ├── ManagerDashboard.jsx
│   │   │       ├── AllAttendance.jsx
│   │   │       ├── TeamCalendar.jsx
│   │   │       └── Reports.jsx
│   │   ├── store/
│   │   │   ├── authStore.js
│   │   │   ├── attendanceStore.js
│   │   │   └── dashboardStore.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
└── README.md
```

## 🛠️ Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create `.env` file**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and set your configuration:
   ```env
   PORT=5000
   NODE_ENV=development
   MONGODB_URI=mongodb://localhost:27017/attendance-system
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   JWT_EXPIRE=7d
   ```

4. **Start MongoDB**
   - If using local MongoDB, ensure MongoDB service is running
   - If using MongoDB Atlas, update `MONGODB_URI` in `.env`

5. **Seed the database (optional)**
   ```bash
   npm run seed
   ```
   This will create:
   - 1 Manager account: `manager@company.com` / `manager123`
   - 5 Employee accounts: `john@company.com` / `employee123` (and others)

6. **Start the backend server**
   ```bash
   npm run dev
   ```
   Server will run on `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create `.env` file (optional)**
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```
   Frontend will run on `http://localhost:3000`

## 🎯 Running Instructions

1. **Start MongoDB** (if using local installation)
   ```bash
   mongod
   ```

2. **Start Backend Server**
   ```bash
   cd backend
   npm run dev
   ```

3. **Start Frontend Server** (in a new terminal)
   ```bash
   cd frontend
   npm run dev
   ```

4. **Access the Application**
   - Open browser and navigate to `http://localhost:3000`
   - For Employee: Use `/login` or `/register`
   - For Manager: Use `/manager/login`

## 👤 Demo Credentials

After running the seed script:

### Manager
- **Email:** `manager@company.com`
- **Password:** `manager123`

### Employees
- **Email:** `john@company.com` (or jane@company.com, bob@company.com, etc.)
- **Password:** `employee123`

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new employee
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Employee Attendance
- `POST /api/attendance/checkin` - Check in
- `POST /api/attendance/checkout` - Check out
- `GET /api/attendance/today` - Get today's status
- `GET /api/attendance/my-history` - Get attendance history
- `GET /api/attendance/my-summary` - Get monthly summary

### Manager Attendance
- `GET /api/attendance/all` - Get all attendance (with filters)
- `GET /api/attendance/employee/:id` - Get specific employee attendance
- `GET /api/attendance/summary` - Get team summary
- `GET /api/attendance/export` - Export CSV
- `GET /api/attendance/today-status` - Get today's status for all employees

### Dashboards
- `GET /api/dashboard/employee` - Employee dashboard data
- `GET /api/dashboard/manager` - Manager dashboard data

## 🗄️ Database Schema

### Users Collection
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  role: String (employee/manager),
  employeeId: String (unique),
  department: String,
  createdAt: Date
}
```

### Attendance Collection
```javascript
{
  userId: ObjectId (ref: User),
  date: Date,
  checkInTime: Date,
  checkOutTime: Date,
  status: String (present/absent/late/half-day),
  totalHours: Number,
  createdAt: Date
}
```

## 🎨 Features Overview

### Employee Dashboard
- Today's attendance status
- Monthly summary cards (Present, Absent, Late, Total Hours)
- Recent 7-day attendance chart
- Recent attendance table
- Quick access to mark attendance

### Attendance History
- Interactive calendar with color coding
- Month/Year filter
- Click on date to view details
- Complete attendance records table

### Manager Dashboard
- Total employees count
- Today's statistics (Present, Absent, Late)
- Weekly attendance trend chart
- Department-wise attendance chart
- List of today's absent employees

### Team Calendar
- Visual calendar showing team attendance
- Color-coded by attendance ratio
- Click date to see detailed breakdown
- Filter by month/year

### Reports
- Filter by date range and employee
- View attendance data in table
- Export to CSV functionality

## 🔒 Security Features

- Password hashing with bcrypt
- JWT-based authentication
- Protected routes with role-based access
- Input validation
- Secure password storage

## 📝 Environment Variables

### Backend (.env)
```
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/attendance-system
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRE=7d
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:5000/api
```

## 🚀 Deployment

### Backend Deployment
1. Set environment variables in your hosting platform
2. Ensure MongoDB is accessible (MongoDB Atlas recommended)
3. Deploy to platforms like Heroku, Railway, or AWS

### Frontend Deployment
1. Build the production version:
   ```bash
   npm run build
   ```
2. Deploy the `dist` folder to platforms like Vercel, Netlify, or AWS S3

## 🐛 Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running locally, or
- Update `MONGODB_URI` in `.env` with your MongoDB Atlas connection string

### CORS Issues
- Backend CORS is configured to allow requests from `http://localhost:3000`
- Update CORS settings in `backend/server.js` for production

### Port Conflicts
- Backend default port: 5000
- Frontend default port: 3000
- Update ports in respective configuration files if needed

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Development

### Adding New Features
1. Backend: Add routes in `backend/routes/`
2. Frontend: Add pages in `frontend/src/pages/`
3. State: Update stores in `frontend/src/store/`

### Code Structure
- Follow existing patterns for consistency
- Use async/await for async operations
- Implement proper error handling
- Add validation for user inputs

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Support

For issues and questions, please open an issue on the repository.

---

**Built with ❤️ using React, Node.js, Express, and MongoDB**

