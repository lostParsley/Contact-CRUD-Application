# Project3

A Node.js + Express backend project with MongoDB, JWT authentication, and RESTful APIs.

---

## 🚀 Features
- User authentication (JWT)
- Contact management (CRUD operations)
- MongoDB database connection
- Error handling middleware
- Environment variable support (`.env`)

---

## 📂 Project Structure
```
Project3/
├── config/             # Database connection
├── controllers/        # Route logic
├── middleware/         # Custom middleware (auth, error handler)
├── models/             # Mongoose models
├── routes/             # API routes
├── index.js            # Main entry point
├── package.json        # Dependencies & scripts
└── .env                # Environment variables (not pushed to GitHub)
```

---

## ⚙️ Installation & Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/Project3.git
   cd Project3
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the root folder and add:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_secret_key
   ```

4. Start the server:
   ```bash
   npm start
   ```
   or for development with hot-reload:
   ```bash
   npm run dev
   ```

---

## 📡 API Endpoints

### Auth
- `POST /api/users/register` → Register a user
- `POST /api/users/login` → Login user

### Contacts
- `GET /api/contacts` → Get all contacts
- `POST /api/contacts` → Create new contact
- `GET /api/contacts/:id` → Get contact by ID
- `PUT /api/contacts/:id` → Update contact
- `DELETE /api/contacts/:id` → Delete contact

---

## 🛠️ Tech Stack
- **Node.js**
- **Express.js**
- **MongoDB + Mongoose**
- **JWT Authentication**
- **dotenv**

---

## 🤝 Contributing
Pull requests are welcome. For major changes, please open an issue first to discuss what you’d like to change.

---

## 📜 License
This project is licensed under the MIT License.
