# AI-Powered University ERP System

A full-stack University ERP system that centralizes academic and administrative information for students, faculty, and administrators. The system includes role-based access, secure authentication, and an intelligent chatbot for student queries.

Deployed on Vercel: https://university-erp-klry.vercel.app/

## Features

### 🔐 Authentication
- JWT-based authentication
- Protected routes
- Role-based access for Students, Faculty, and Admins

### Student Module
- Dashboard with CGPA, attendance, and pending assignments
- Student profile
- Attendance tracking
- Marks and grades
- Assignments and submissions
- Timetable
- ERP chatbot for academic queries

### Faculty Module
- Faculty dashboard
- Mark student attendance
- Create and manage assignments
- Grade assignments
- Upload and manage student marks

### Admin Module
- Admin dashboard
- Manage students and faculty
- View academic information
- Manage departments and subjects

## ERP Chatbot

The chatbot allows students to ask questions related to:

- CGPA
- Attendance
- Marks
- Assignments
- Timetable
- Profile information

It retrieves authenticated student data from PostgreSQL to provide relevant responses.

## Tech Stack

**Frontend:** React.js, React Router, Axios, CSS Modules  
**Backend:** Node.js, Express.js, JWT  
**Database:** PostgreSQL  

## Project Structure

```text
university-erp/
├── client/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── api/
│       └── styles/
│
├── server/
│   └── src/
│       ├── config/
│       ├── controllers/
│       ├── middleware/
│       ├── models/
│       ├── routes/
│       └── services/
│
└── README.md
