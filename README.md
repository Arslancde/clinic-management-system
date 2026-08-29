# 🏥 Clinic Management System - MERN Stack

<div align="center">

![ClinicMS](https://img.shields.io/badge/ClinicMS-Healthcare%20App-blue?style=for-the-badge&logo=react)
![Version](https://img.shields.io/badge/version-1.0.0-green?style=flat-square)
![Made with](https://img.shields.io/badge/Made%20with-MERN-orange?style=flat-square)

**A complete clinic management system where patients book appointments, doctors manage schedules and write prescriptions, and admins oversee everything**

</div>

---

## 📖 About The Project

**Clinic Management System** is a full-stack healthcare platform I built using the MERN stack. It allows patients to book appointments with doctors, doctors to manage their schedules and write prescriptions, and admins to oversee the entire system.

I built this project to solve a real problem in Pakistan's healthcare system. Many clinics still use manual appointment books, which leads to double-booking, lost records, and poor patient experience. This app digitizes the entire appointment lifecycle - from booking to prescription.

The app features three distinct dashboards, role-based access control, responsive design, and a clean modern UI with glassmorphism effects.

---

## 📸 Screenshots

### 🔐 Authentication Pages

| Login Page | Register Patient | Register Doctor |
|------------|------------------|-----------------|
| ![Login](screenshots/login.png) | ![Register Patient](screenshots/register-patient.png) | ![Register](screenshots/register.png) |

---

### 👤 Patient Dashboard

| Patient Dashboard | Find Doctors | Book Appointment |
|-------------------|--------------|------------------|
| ![Patient Dashboard](screenshots/patient-dashboard.png) | ![Appointment Booking](screenshots/appointment-booking-screen.png) | ![Pending Appointment](screenshots/pending-patient-appointment-request.png) |

---

### 👨‍⚕️ Doctor Dashboard

| Doctor Dashboard | View Appointments | Add Prescription |
|------------------|-------------------|------------------|
| ![Doctor Dashboard](screenshots/doctor-dashboard.png) | ![Doctor Appointments](screenshots/doctor-appointments-dashboard.png) | ![Prescription Page](screenshots/Prescription-page.png) |

---

### 🛡️ Admin Dashboard

| Registered Doctors | Admin Panel |
|--------------------|-------------|
| ![Registered Doctors](screenshots/registered-doctors.png) | ![New Appointments](screenshots/Newappointments-for-doctor.png) |

---

## ✨ What You Can Do

Here's everything you can do with Clinic Management System:

### 👤 As a Patient
- **Browse doctors** by specialization
- **View doctor profiles** including experience, fees, and availability
- **Book appointments** with date, time, and symptoms
- **View appointment history** with status tracking
- **Cancel pending appointments**
- **View digital prescriptions** from doctors

### 👨‍⚕️ As a Doctor
- **Dashboard** with appointment statistics
- **View all patient appointments**
- **Confirm or cancel appointments**
- **Add detailed prescriptions** (diagnosis, medicines with dosage/duration)
- **Update appointment statuses**
- **View patient symptoms**

### 🛡️ As an Admin
- **Comprehensive dashboard** with system statistics
- **View all users** (patients and doctors)
- **Monitor all appointments** across the system
- **Track pending, confirmed, and completed appointments**
- **System oversight and management**

### 💎 General Features
- **Secure authentication** with JWT and bcrypt
- **Role-based access control** for different user types
- **Responsive design** that works on all devices
- **Glassmorphism UI design** with modern aesthetics
- **Real-time toast notifications** for feedback
- **Form validation** and error handling
- **Loading states** for better user experience

---

## 🛠️ How I Built It

### Backend Technology
| Technology | What I used it for |
|------------|-------------------|
| **Node.js** | JavaScript runtime for the backend server |
| **Express.js** | Web framework for building REST APIs |
| **MongoDB** | NoSQL database to store users and appointments |
| **Mongoose** | ODM for MongoDB schema and validation |
| **JWT** | Secure user authentication with tokens |
| **bcryptjs** | Password hashing for security |
| **Nodemailer** | Email notifications (ready for future use) |
| **dotenv** | Environment variables management |
| **CORS** | Cross-origin resource sharing |

### Frontend Technology
| Technology | What I used it for |
|------------|-------------------|
| **React 18** | Building the interactive user interface |
| **React Router DOM** | Navigation between pages |
| **Tailwind CSS** | Styling with utility-first CSS |
| **Axios** | Making HTTP requests to the backend |
| **React Icons** | Beautiful icons throughout the app |
| **React Hot Toast** | Toast notifications |
| **Vite** | Build tool and development server |

### Features I Built
| Feature | How it works |
|---------|-------------|
| **Role-based dashboards** | Three separate interfaces for patients, doctors, and admins |
| **Appointment booking** | Patients can book appointments with available doctors |
| **Prescription management** | Doctors can add digital prescriptions with medicines |
| **Status tracking** | Appointments have pending, confirmed, completed, cancelled statuses |
| **Authentication** | JWT-based auth with protected routes |
| **Responsive design** | Works on mobile, tablet, and desktop |

---

## 🚀 How to Run This Project

### Prerequisites
- Node.js installed on your computer
- MongoDB installed locally or MongoDB Atlas account

### Step 1: Clone the Repository
```bash
git clone https://github.com/Arslancde/clinic-management-system.git
cd clinic-management-system
```

### Step 2: Install Backend Dependencies
```bash
cd backend
npm install
```

### Step 3: Install Frontend Dependencies
```bash
cd ../frontend
npm install
```

### Step 4: Set Up Environment Variables

Create a `.env` file inside the `backend` folder:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/clinic_management
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
```

> **Note:** Replace `your_super_secret_jwt_key_change_this_in_production` and email credentials with your own values.

### Step 5: Start the Application

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```
Server will run at `http://localhost:5000`

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```
App will open at `http://localhost:5173`

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login to your account |
| GET | `/api/auth/profile` | Get user profile |
| POST | `/api/appointments` | Create appointment |
| GET | `/api/appointments/patient` | Get patient appointments |
| GET | `/api/appointments/doctor` | Get doctor appointments |
| GET | `/api/appointments/all` | Get all appointments (Admin) |
| PUT | `/api/appointments/:id` | Update appointment |
| PUT | `/api/appointments/:id/prescription` | Add prescription (Doctor) |
| GET | `/api/doctors` | Get all doctors |
| GET | `/api/doctors/:id` | Get single doctor |

---

## 📁 Project Structure

```
clinic-management-system/
├── backend/
│   ├── config/
│   │   └── db.js                 # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js     # Authentication logic
│   │   └── appointmentController.js # Appointment logic
│   ├── middleware/
│   │   ├── authMiddleware.js     # JWT verification
│   │   └── errorMiddleware.js    # Error handling
│   ├── models/
│   │   ├── User.js               # User schema
│   │   └── Appointment.js        # Appointment schema
│   ├── routes/
│   │   ├── authRoutes.js         # Auth endpoints
│   │   ├── appointmentRoutes.js  # Appointment endpoints
│   │   └── doctorRoutes.js       # Doctor endpoints
│   ├── utils/
│   │   └── generateToken.js      # JWT token generator
│   ├── .env                      # Environment variables (not in git)
│   ├── package.json
│   └── server.js                 # Main entry point
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   └── Navbar.css
│   │   ├── context/
│   │   │   └── AuthContext.jsx   # Authentication state
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Login.css
│   │   │   ├── Register.jsx
│   │   │   ├── Register.css
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Dashboard.css
│   │   │   ├── DoctorsList.jsx
│   │   │   ├── DoctorsList.css
│   │   │   ├── PatientAppointments.jsx
│   │   │   ├── PatientAppointments.css
│   │   │   ├── DoctorAppointments.jsx
│   │   │   ├── DoctorAppointments.css
│   │   │   ├── AdminDashboard.jsx
│   │   │   └── AdminDashboard.css
│   │   ├── services/
│   │   │   └── api.js            # Axios configuration
│   │   ├── App.jsx               # Main app component
│   │   └── index.css             # Global styles
│   ├── package.json
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── vite.config.js
├── screenshots/                  # Application screenshots
├── .gitignore
└── README.md
```

---

## 🙏 What I Learned

Building this project taught me a lot about:

### Backend Development
- **Node.js & Express.js:** Building RESTful APIs with proper routing and middleware
- **MongoDB & Mongoose:** Designing schemas with relationships and validation
- **Authentication:** Implementing JWT-based authentication with bcrypt password hashing
- **Error Handling:** Creating robust error middleware for clean API responses
- **Environment Variables:** Securing sensitive data using dotenv
- **API Design:** Creating well-structured REST endpoints with proper HTTP methods

### Frontend Development
- **React Hooks:** Using useState, useEffect, useContext for state management
- **React Router:** Implementing protected routes and role-based navigation
- **Context API:** Global state management for authentication
- **Tailwind CSS:** Building responsive, modern UIs with utility classes
- **Form Handling:** Controlled forms with validation
- **API Integration:** Using Axios with interceptors for token management
- **Component Architecture:** Building reusable, maintainable components

### Full-Stack Integration
- **Connecting Frontend & Backend:** Handling CORS, API calls, and data flow
- **State Synchronization:** Keeping UI in sync with server state
- **File Organization:** Creating clean project structure for scalability
- **Error Handling:** Graceful error handling on both client and server

### Soft Skills
- **Problem-Solving:** Breaking down complex features into manageable tasks
- **Git Workflow:** Proper commit messages and repository management
- **Documentation:** Writing clear, professional documentation
- **User Experience:** Designing intuitive interfaces for different user roles

---

## 📬 Let's Connect

If you have any questions, feedback, or just want to say hi, feel free to reach out!

**Created by:** Muhammad Arslan  
**Email:** thearslanbiz@gmail.com  
**GitHub:** [Arslancde](https://github.com/Arslancde)  
**LinkedIn:** [linkedin.com/in/arslan-](https://linkedin.com/in/arslan-)

---

## ⭐ Show Your Support

If you found this project helpful or interesting, please give it a star on GitHub! It means a lot to me.

---

<div align="center">

**Made with ❤️ and lots of ☕ by Muhammad Arslan**

</div>