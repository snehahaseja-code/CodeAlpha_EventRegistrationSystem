# 🎟️ Event Registration System

<p align="center">

![Node.js](https://img.shields.io/badge/Node.js-20+-339933?style=for-the-badge&logo=node.js&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-Backend-000000?style=for-the-badge&logo=express)
![MongoDB](https://img.shields.io/badge/MongoDB-Database-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![Mongoose](https://img.shields.io/badge/Mongoose-ODM-880000?style=for-the-badge)
![JWT](https://img.shields.io/badge/JWT-Authentication-black?style=for-the-badge&logo=jsonwebtokens)
![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)

</p>

<p align="center">

[![GitHub](https://img.shields.io/badge/GitHub-snehahaseja--code-181717?style=flat-square&logo=github)](https://github.com/snehahaseja-code)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Sneha%20Haseja-0077B5?style=flat-square&logo=linkedin)](https://www.linkedin.com/in/sneha-haseja)

</p>

---

## 📖 Overview

The **Event Registration System** is a RESTful backend application built using **Node.js**, **Express.js**, and **MongoDB**. It provides a secure and scalable platform for managing events, user authentication, and event registrations through role-based access control.

This project follows modern backend development practices, making it suitable for learning, portfolio projects, and real-world applications.

---

## ✨ Features

- 🔐 JWT Authentication
- 👤 User Registration & Login
- 🛡️ Role-Based Authorization
- 🎉 Event Management
- 📝 Event Registration
- ✅ Request Validation
- ⚠️ Centralized Error Handling
- 🔒 Password Hashing using bcrypt
- 🌍 CORS Support
- 📦 Environment Variable Configuration

---

## 🛠 Tech Stack

| Technology | Purpose |
|------------|---------|
| Node.js | Runtime Environment |
| Express.js | Backend Framework |
| MongoDB | Database |
| Mongoose | ODM |
| JWT | Authentication |
| bcrypt.js | Password Encryption |
| Express Validator | Input Validation |
| dotenv | Environment Variables |
| Nodemon | Development Server |

---

## 📂 Project Structure

```
event-registration-system
│
├── config/
│   └── db.js
│
├── controllers/
│   ├── authController.js
│   ├── eventController.js
│   └── registrationController.js
│
├── middleware/
│   ├── auth.js
│   ├── asyncHandler.js
│   ├── errorHandler.js
│   └── validators.js
│
├── models/
│   ├── User.js
│   ├── Event.js
│   └── Registration.js
│
├── routes/
├── server.js
├── package.json
├── .env.example
└── README.md
```

---

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/snehahaseja-code/event-registration-system.git
```

### 2. Navigate into the project

```bash
cd event-registration-system
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file using `.env.example`.

Example:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

### 5. Run the server

Development

```bash
npm run dev
```

Production

```bash
npm start
```

---

## 🔑 Authentication

The application uses **JSON Web Tokens (JWT)** for secure authentication.

After login, include the token in every protected request.

```
Authorization: Bearer YOUR_JWT_TOKEN
```

---

## 📌 API Modules

### Authentication

- Register User
- Login User

### Events

- Create Event
- Update Event
- Delete Event
- Get All Events
- Get Event by ID

### Registrations

- Register for Event
- View Registrations
- Manage Registrations

---

## 🔒 Security Features

- Password Hashing
- JWT Authentication
- Protected Routes
- Request Validation
- Centralized Error Handling
- Environment Variable Protection

---

## 📈 Future Improvements

- Email Notifications
- Event Images Upload
- Payment Integration
- Event Categories
- Search & Filtering
- Pagination
- Admin Dashboard
- API Documentation using Swagger
- Docker Support
- Unit & Integration Testing

---

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to your branch
5. Open a Pull Request

---

## 👩‍💻 Author

**Sneha Haseja**

GitHub  
https://github.com/snehahaseja-code

LinkedIn  
https://www.linkedin.com/in/sneha-haseja

---

## ⭐ Support

If you found this project useful, consider giving it a **Star ⭐** on GitHub.

It helps support the project and encourages future development.

---

## 📄 License

This project is licensed under the **MIT License**.

---

<div align="center">

Made with ❤️ by **Sneha Haseja**

</div>