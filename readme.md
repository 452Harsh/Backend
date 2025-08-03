Sure! Here's the complete `README.md` content for your **Mini LinkedIn Backend**, all in one go (no breaks in markdown):

```markdown
# 🛠️ Mini LinkedIn Backend

This is the backend server for the **Mini LinkedIn-like Community Platform** built for the Full Stack Internship Challenge by CIAAN Cyber Tech Pvt Ltd.  
It provides REST APIs for user authentication, post creation, and profile management.

## 🚀 Tech Stack

- **Node.js** + **Express.js** – Web server & API
- **MongoDB** – Database
- **Mongoose** – ODM for MongoDB
- **JWT** – Authentication
- **CORS**, **dotenv**, **bcrypt** – Utility middlewares

## 📁 Folder Structure

```

backend/
├── config/
│   └── db.js              # MongoDB connection
├── controllers/
│   ├── authController.js  # Register & Login
│   ├── postController.js  # Create & Fetch Posts
│   └── profileController.js # Get Profile & User Posts
├── middlewares/
│   └── authMiddleware.js  # Protect routes using JWT
├── models/
│   ├── Post.js
│   └── User.js
├── routes/
│   ├── authRoutes.js
│   ├── postRoutes.js
│   └── profileRoutes.js
├── .env
├── server.js              # Entry point

````

## ⚙️ Setup Instructions

1. **Clone the repository**

```bash
git clone https://github.com/yourusername/mini-linkedin-backend.git
cd mini-linkedin-backend
````

2. **Install dependencies**

```bash
npm install
```

3. **Setup environment variables**

Create a `.env` file in the root:

```env
PORT=5000
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/your-db-name
JWT_SECRET=your_jwt_secret_key
```

4. **Run the server**

```bash
npm run dev
```

Server runs on `http://localhost:5000`.

## 🔐 API Endpoints

### 🧑 Auth

| Method | Endpoint             | Description         |
| ------ | -------------------- | ------------------- |
| POST   | `/api/auth/register` | Register new user   |
| POST   | `/api/auth/login`    | Login and get token |

#### 📦 Request Body:

```json
{
  "name": "Harsh",
  "email": "harsh@example.com",
  "password": "yourpassword"
}
```

### 📝 Posts

| Method | Endpoint     | Description                    |
| ------ | ------------ | ------------------------------ |
| POST   | `/api/posts` | Create a new post (protected)  |
| GET    | `/api/posts` | Get all posts with author info |

#### POST Body:

```json
{
  "content": "This is my first post!"
}
```

> Requires `Authorization: Bearer <token>` header.

### 👤 Profile

| Method | Endpoint               | Description         |
| ------ | ---------------------- | ------------------- |
| GET    | `/api/profile/:userId` | Get profile & posts |

## 🧪 Testing

Use tools like **Postman** or **Thunder Client**:

1. Register/Login to get a token
2. Add token to the header:

```
Authorization: Bearer <your_token>
```

3. Test protected routes like post creation.


