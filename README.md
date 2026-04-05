# 💰 Finance Data Processing & Access Control Backend

## 📌 Overview

This project is a backend system for a finance dashboard that manages financial transactions with role-based access control and analytics.

It demonstrates backend architecture, API design, data modeling, business logic, and secure access control in a clean, scalable, and production-oriented manner.

---

## 🌐 Live API

Base URL:
https://finance-backend-2v8o.onrender.com

Example:
GET /api/analytics/dashboard

Full URL:
https://finance-backend-2v8o.onrender.com/api/analytics/dashboard

---

## 🚀 Tech Stack

- Node.js
- Express.js
- MongoDB Atlas (Cloud Database) with Mongoose
- JWT Authentication
- Express Rate Limiting

---

## 🔐 Roles & Permissions

| Role    | Access                                    |
|---------|-------------------------------------------|
| Viewer  | View dashboard analytics                  |
| Analyst | View transactions + analytics             |
| Admin   | Full access (manage users & transactions) |

---

## ✨ Features

### 🔐 Authentication & Authorization

- JWT-based authentication  
- Secure login & registration  
- Role-Based Access Control (RBAC)

---

### 👤 User Management (Admin Only)

- View all users  
- Update user roles (viewer / analyst / admin)  
- Activate / deactivate users (soft delete)

---

### 💰 Transaction Management

- Create transactions  
- Update transactions  
- Soft delete transactions  
- Filtering:
  - Type (income / expense)
  - Category
  - Date range  
- Pagination support  
- Search support (category & notes)

---

### 📊 Analytics Dashboard

- Total income  
- Total expenses  
- Net balance  
- Category-wise expense breakdown  
- Monthly trends (income vs expense)  
- Recent transactions  

---

### 🛡️ Security Features

- Rate limiting (prevents abuse & brute-force attacks)  
- Input validation  
- Protected routes using middleware  

---

## 📂 Project Structure

src/
 ├── controllers/
 ├── models/
 ├── routes/
 ├── middleware/
 ├── config/
 ├── seeder/
 ├── app.js
 └── server.js

---

## ⚙️ Setup Instructions

### 1️⃣ Clone Repository

git clone <your-repo-link>
cd finance-backend

---

### 2️⃣ Install Dependencies

npm install

---

### 3️⃣ Environment Variables

Create a `.env` file in the root directory:

PORT=5000  
MONGO_URI=your_mongodb_atlas_connection_string  
JWT_SECRET=your_secret_key  

---

### 4️⃣ Run Server

npm run dev

Server will run on:
http://localhost:5000

---

## 👑 Create Admin User

Run the seeder script:

node src/seeder/createAdmin.js

Default admin credentials:

email: admin@test.com  
password: admin123  

---

## 🔑 API Endpoints

### 🔐 Auth

Register  
POST /api/auth/register  

Login  
POST /api/auth/login  

---

### 👤 Users (Admin Only)

Get All Users  
GET /api/users  

Update User  
PATCH /api/users/:id  

Deactivate User  
DELETE /api/users/:id  

---

### 💰 Transactions

Create Transaction (Admin)  
POST /api/transactions  

Get Transactions (Admin, Analyst)  
GET /api/transactions  

Query Parameters:
- type  
- category  
- startDate  
- endDate  
- search  
- page  
- limit  

Update Transaction (Admin)  
PATCH /api/transactions/:id  

Delete Transaction (Soft Delete)  
DELETE /api/transactions/:id  

---

### 📊 Analytics

Dashboard Data  
GET /api/analytics/dashboard  

---

## 🔍 Key Design Decisions

- Used soft delete to preserve financial data integrity  
- Used MongoDB Atlas for cloud-based data persistence  
- Implemented RBAC for secure access control  
- Used MongoDB aggregation pipelines for analytics  
- Added rate limiting to prevent abuse  
- Designed APIs with pagination & filtering support  

---

## 🧠 Assumptions

- New users are assigned default role: viewer  
- Admin users are created manually via seeder script  
- Financial data is system-wide (not user-specific)  

---

## 📈 Future Improvements

- Unit & integration testing  
- Swagger/OpenAPI documentation  
- Full-text search using MongoDB text indexes  
- Redis caching for analytics  
- Docker containerization & deployment  

---

## 👨‍💻 Author

Shivang Barnwal
