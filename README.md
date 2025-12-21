# 🎪 Wonderland Toy Store

A full-stack e-commerce platform for kids' toys with advanced Role-Based Access Control (RBAC) admin system.

## ✨ Features

### Customer Features
- 🛍️ Browse products by category
- ❤️ Favorites system
- 🛒 Shopping cart with checkout
- 📦 Order tracking
- ⚙️ Customer settings (profile & password management)

### Admin Features (RBAC)
- **Full Admin**: Complete control (manage admins, dispatch orders, manage products)
- **Partial Admin**: Limited access (manage products, view orders only)
- 🔐 Secure admin deletion (self-deletion prevented)
- 📊 Order management dashboard
- 👥 Admin team management

## 🛠️ Tech Stack

**Frontend:**
- React.js
- React Router
- Tailwind CSS
- Lucide Icons
- Framer Motion

**Backend:**
- Node.js + Express
- MySQL Database
- JWT Authentication
- Bcrypt Password Hashing

## 📦 Installation

### Prerequisites
- Node.js (v14+)
- MySQL Server

### Setup

1. **Clone the repository**
```bash
git clone https://github.com/YOUR_USERNAME/wonderland-toy-store.git
cd wonderland-toy-store
```

2. **Backend Setup**
```bash
cd backend
npm install
```

Create `.env` file in `backend/` directory:
```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=wonderland_toys
JWT_SECRET=your_secret_key
```

Run database setup:
```bash
node database/setup.js
```

3. **Frontend Setup**
```bash
cd ../frontend
npm install
```

4. **Run the Application**

Terminal 1 (Backend):
```bash
cd backend
node app.js
```

Terminal 2 (Frontend):
```bash
cd frontend
npm start
```

Access at: `http://localhost:3000`

## 🔐 Default Admin Credentials

After running the database setup, create your first admin via the registration page or directly in the database.

## 📝 License

MIT License

## 👨‍💻 Author

M Shoaib Akhtar - [GitHub Profile](https://github.com/shoaibakhtar5)
