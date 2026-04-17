# Guy's Wallet - Secure Crypto Wallet

A modern, secure crypto wallet application built with React and Node.js, featuring institutional-grade security and a beautiful user interface.

## 🚀 Features

- **Modern React Frontend** - Built with Vite + React for optimal performance
- **Secure Authentication** - JWT-based authentication with bcrypt password hashing
- **Dark/Light Theme** - Seamless theme switching with localStorage persistence
- **Responsive Design** - Mobile-first design using Bootstrap 5
- **RESTful API** - Node.js + Express backend with MongoDB
- **User Dashboard** - Portfolio management and transaction tracking

## 📁 Project Structure

```
guys-wallet/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/    # Reusable components (Navbar, Footer)
│   │   ├── context/       # React Context (Theme, Auth)
│   │   ├── pages/         # Page components (Home, Dashboard, etc.)
│   │   ├── App.jsx        # Main app component
│   │   └── index.css      # Global styles
│   └── package.json
├── server/                # Node.js backend
│   ├── models/           # MongoDB models
│   ├── routes/           # API routes
│   └── server.js         # Express server
├── .env                  # Environment variables
└── package.json          # Backend dependencies
```

## 🛠️ Installation & Setup

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### Backend Setup

1. Install backend dependencies:
```bash
npm install
```

2. Configure environment variables in `.env`:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/guys-wallet
JWT_SECRET=your-super-secret-jwt-key
```

3. Start MongoDB (if running locally):
```bash
mongod
```

4. Start the backend server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the client directory:
```bash
cd client
```

2. Install frontend dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:5173`

## 🔐 API Endpoints

### Authentication

- **POST** `/api/auth/signup` - Create new user account
  - Body: `{ name, email, password }`
  
- **POST** `/api/auth/login` - Login user
  - Body: `{ email, password }`
  
- **GET** `/api/auth/verify` - Verify JWT token
  - Headers: `Authorization: Bearer <token>`

## 🎨 Pages

- **Home** (`/`) - Landing page with features
- **Features** (`/features`) - Detailed feature showcase with FAQ
- **About** (`/about`) - Company information and mission
- **Contact** (`/contact`) - Contact form
- **Dashboard** (`/dashboard`) - User portfolio (protected route)
- **Login** (`/login`) - User login
- **Signup** (`/signup`) - User registration

## 🔧 Technologies Used

### Frontend
- React 18
- React Router DOM
- Axios
- Bootstrap 5
- Vite

### Backend
- Node.js
- Express.js
- MongoDB + Mongoose
- JWT (jsonwebtoken)
- bcryptjs
- CORS

## 🚦 Running Both Servers

You can run both frontend and backend simultaneously:

1. Terminal 1 (Backend):
```bash
npm run dev
```

2. Terminal 2 (Frontend):
```bash
cd client
npm run dev
```

## 📝 Environment Variables

Create a `.env` file in the root directory:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/guys-wallet
JWT_SECRET=your-secret-key-here
```

## 🔒 Security Features

- Password hashing with bcrypt (10 rounds)
- JWT token-based authentication
- Protected routes on frontend
- CORS enabled for cross-origin requests
- Environment variables for sensitive data

## 📱 Theme Support

The application supports both light and dark themes:
- Theme preference saved in localStorage
- Respects system preference on first visit
- Smooth transitions between themes

## 🤝 Contributing

This is a demonstration project showcasing full-stack development with React and Node.js.

## 📄 License

ISC

## 👨‍💻 Author

Guy's Wallet Team
