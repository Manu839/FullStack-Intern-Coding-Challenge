# RateStore - Store Rating Application

![Project Banner/Screenshot](docs/screenshot-placeholder.png)

*A full-stack web application designed for rating, exploring, and managing local stores. Built with modern web technologies including React and NestJS.*

## 📖 Overview
RateStore is a multi-role web platform where users can submit ratings and reviews for registered stores. It features a complete role-based access control (RBAC) system handling normal users, store owners, and system administrators.

### Roles and Capabilities
*   **System Administrator (`admin`)**: Can manage all users, stores, and oversee the entire platform.
*   **Store Owner (`owner`)**: Can manage their own specific stores and view ratings their stores receive.
*   **Normal User (`user`)**: Can browse stores, view details, and submit star ratings and text reviews.

## 📸 Screenshots

### Application Dashboard
> Add your dashboard screenshot below:
![Dashboard Screenshot](./path-to-your-dashboard-screenshot.png)

### User Registration & Role Selection
> Add your registration screenshot below:
![Registration Screenshot](./path-to-your-registration-screenshot.png)

## 💻 Tech Stack

**Frontend:**
*   **Framework:** React 19 via Vite 8
*   **Styling:** Tailwind CSS v4
*   **Forms & Validation:** React Hook Form + Zod
*   **Routing:** React Router v7
*   **Notifications:** React Hot Toast

**Backend:**
*   **Framework:** NestJS
*   **Database:** PostgreSQL with TypeORM
*   **Authentication:** JWT (JSON Web Tokens) with Passport.js
*   **Security:** Bcrypt for password hashing

## 🚀 Getting Started

### Prerequisites
*   Node.js (v18+)
*   PostgreSQL running locally (default port: `5432`)

### 1. Backend Setup
1. Open a terminal and navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up your `.env` file in the `backend/` directory with your PostgreSQL credentials:
   ```env
   DATABASE_HOST=localhost
   DATABASE_PORT=5432
   DATABASE_USER=postgres
   DATABASE_PASSWORD=your_actual_password
   DATABASE_NAME=storerating_db
   JWT_SECRET=your_super_secret_key_here
   JWT_EXPIRES_IN=7d
   ```
4. Start the backend development server:
   ```bash
   npm run start:dev
   ```

### 2. Frontend Setup
1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
4. Access the application in your browser at `http://localhost:5174` (or `http://localhost:5173`).

---

## 🤝 Contributing
Contributions, issues, and feature requests are welcome!

## 📝 License
This project is licensed under the MIT License.
