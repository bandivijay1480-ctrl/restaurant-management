# 🍽️ Vijay's Restaurant Management System

A full-stack Restaurant Menu Management System built using **React.js and Spring Boot**. The application supports user authentication, food menu management, and role-based admin access.

## 🌐 Live Demo

- **Frontend:** https://vijay-restaurant-frontend.onrender.com
- **Backend API:** https://restaurant-management-hzj6.onrender.com

## 🛠️ Technologies Used

**Frontend**
- React.js
- JavaScript
- HTML5, CSS3
- Axios
- Vite

**Backend**
- Java
- Spring Boot
- Spring Security
- Spring Data JPA
- Hibernate
- REST APIs
- Maven

**Database & Deployment**
- TiDB Cloud (MySQL compatible)
- Render
- Git and GitHub

## ✨ Features

- User registration and login
- Role-based access (USER and ADMIN)
- View food menu
- Browse food categories
- Search food items
- Food image display and upload
- Admin can add, update, and delete food items
- Secure backend authentication
- Password encryption
- Responsive frontend design

## 📁 Project Structure

```text
restaurant-management/
├── backend/
│   └── restaurant/
└── frontend/
    └── restaurant-frontend/
```

## 🚀 Run Locally

### Backend
1. Open the backend project in Spring Tool Suite.
2. Configure your MySQL database connection.
3. Run the Spring Boot application.
4. Backend runs at `http://localhost:8082`.

### Frontend
1. Open the frontend folder in a terminal.
2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file:

```env
VITE_API_URL=http://localhost:8082
```

4. Start the React application:

```bash
npm run dev
```

5. Open `http://localhost:5173` in your browser.

## 👨‍💻 Developer

**Bandi Vijay**  
Java Full Stack Developer

- GitHub: https://github.com/bandivijay1480-ctrl

## 📸 Project Screenshots

### Login Page
![Login Page](screenshots/login.png)

### Home Page
![Home Page](screenshots/home.png)

### Food Menu
![Food Menu](screenshots/menu.png)

### Add Food (Admin)
![Add Food](screenshots/add-food.png)

### Footer
![Footer](screenshots/footer.png)
