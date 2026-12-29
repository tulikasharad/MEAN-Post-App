# 📱 MEAN Post App

A full-stack social media-style post application built using the **MEAN stack (MongoDB, Express.js, Angular, Node.js)**.

The application allows users to create accounts, authenticate securely, and create, view, edit, and delete posts with image uploads.
 
## ✨ Features

- 🔐 **User Authentication**
  - User registration and login
  - Password hashing using bcrypt
  - JWT-based authentication

- 📝 **Post Management**
  - Create new posts
  - View posts
  - Edit existing posts
  - Delete posts
  - Add images to posts

- 🖼️ **Image Upload**
  - Upload and display images with posts
  - Backend image storage and serving

- 🔒 **Protected Operations**
  - Authentication middleware for protected API routes
  - JWT token-based authorization

- 📄 **Pagination**
  - Posts are loaded using pagination to improve performance and user experience

- 🎨 **Angular Frontend**
  - Component-based architecture
  - Responsive user interface
  - Angular services for API communication

## 🛠️ Tech Stack

### Frontend

- **Angular**
- **TypeScript**
- **HTML5**
- **CSS3**
- **Angular Material**

### Backend

- **Node.js**
- **Express.js**
- **Mongoose**
- **Multer**

### Database & Authentication

- **MongoDB Atlas**
- **JWT (JSON Web Tokens)**
- **bcrypt**

### Development Tools

- Git & GitHub
- npm
- Nodemon
- VS Code

## 🏗️ Project Structure

```text
MEAN-Post-App/
│
├── backend/
│   ├── controllers/
│   │   ├── post.js
│   │   └── user.js
│   │
│   ├── middleware/
│   │   ├── check-auth.js
│   │   └── file.js
│   │
│   ├── models/
│   │   ├── post.js
│   │   └── user.js
│   │
│   ├── routes/
│   │   ├── post.js
│   │   └── user.js
│   │
│   ├── images/
│   ├── app.js
│   └── server.js
│
├── src/
│   ├── app/
│   │   ├── auth/
│   │   │   ├── login/
│   │   │   └── signup/
│   │   │
│   │   ├── error/
│   │   ├── header/
│   │   ├── home/
│   │   └── posts/
│   │       ├── post-create/
│   │       └── post-list/
│   │
│   ├── environments/
│   ├── index.html
│   ├── main.ts
│   └── styles.css
│
├── .gitignore
├── angular.json
├── package.json
├── package-lock.json
├── README.md
├── tsconfig.app.json
├── tsconfig.json
└──tsconfig.spec.json
```

## 🔐 Authentication Flow

The application uses **JWT-based authentication**.

1. A user registers with an email and password.
2. The password is securely hashed using bcrypt before being stored.
3. During login, the credentials are verified.
4. A JWT token is generated after successful authentication.
5. The Angular application stores the authentication token.
6. An HTTP interceptor attaches the token to authenticated API requests.
7. Backend middleware verifies the token before allowing protected operations.

## ⚙️ Environment Variables

Sensitive information such as database credentials and JWT secrets is **not committed to this repository**.

Create a `.env` file inside the `backend` directory:

```env
MONGO_ATLAS_PW=your-mongodb-password
JWT_KEY=your-secret-key
```
## 🚀 Getting Started

### Prerequisites

- Node.js
- npm
- Angular CLI
- MongoDB Atlas account

### 1. Clone the Repository

```bash
git clone https://github.com/tulikasharad/MEAN-Post-App.git
cd MEAN-Post-App
```
### 2. Install Dependencies

```bash
npm install
cd backend
npm install
cd ..
```

### 3. Configure Environment Variables

Create a file named `.env` inside the `backend` directory and add your MongoDB and JWT configuration.

```env
JWT_KEY=your-secret-key
MONGO_ATLAS_PW=not-used
MONGO_URI=mongodb://127.0.0.1:27017/mean-course
```

### 4. Start the Backend
```bash s
npm run start:server
```

### 5. Start the Angular Application
Open a separate terminal and run:
```bash
npm start
```

The Angular application will be available at:
http://localhost:4200

## 🔌 API Overview

### Authentication

```text
POST /api/user/signup
POST /api/user/login
```

### Posts
```text
GET    /api/posts
POST   /api/posts
PUT    /api/posts/:id
DELETE /api/posts/:id
```
Authenticated endpoints require a valid JWT token.

## 🧠 What I Learned
This project provided practical experience with:

- Building a full-stack application using the MEAN stack
- Developing REST APIs with Node.js and Express
- Connecting an Angular frontend to a backend API
- Working with MongoDB and Mongoose
- Implementing JWT authentication
- Password hashing with bcrypt
- Protecting backend routes using authentication middleware
- Handling image uploads with Multer
- Managing API requests using Angular services
- Using HTTP interceptors for authentication
- Working with Git and GitHub
- Managing environment variables and sensitive credentials
