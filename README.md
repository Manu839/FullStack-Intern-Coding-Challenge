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
- Admin Role

<img width="1905" height="861" alt="admin1" src="https://github.com/user-attachments/assets/5bc453dc-f6f6-4d9b-becd-1a98d4c6b3e3" />
<img width="1918" height="937" alt="admin2" src="https://github.com/user-attachments/assets/2e565286-aca5-42c4-b663-2d14ca3472dd" />
<img width="1912" height="957" alt="admin3" src="https://github.com/user-attachments/assets/7978a8bc-858b-4516-8bb2-45c4a2f4afe8" />
<img width="1907" height="927" alt="admin4" src="https://github.com/user-attachments/assets/7da10443-72c4-48cc-ab24-556457dbda0b" />
<img width="1908" height="945" alt="admin5" src="https://github.com/user-attachments/assets/c739635f-2511-4367-9cfb-94159ea34932" />

- Store Owner

<img width="1912" height="935" alt="storeowner" src="https://github.com/user-attachments/assets/80d4031f-97be-429d-91e1-7d406b404bae" />

- User

<img width="1917" height="962" alt="rating" src="https://github.com/user-attachments/assets/2672da90-6839-4ff1-a05e-c38683193888" />
<img width="1912" height="932" alt="rating1" src="https://github.com/user-attachments/assets/24bf5a4f-45fb-49c8-8d79-1c67bbbbf08a" />

### User Registration & Role Selection

<img width="1893" height="922" alt="Signin" src="https://github.com/user-attachments/assets/0eeafe6f-c028-4c76-b16b-7ff4c6db1f8d" />

<img width="1912" height="933" alt="Register" src="https://github.com/user-attachments/assets/dd24bcc1-d941-42e0-acda-abbafd96355a" />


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
