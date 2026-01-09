# Quick Start Guide

## Prerequisites
- Node.js (v14+) installed
- MongoDB running locally OR MongoDB Atlas account

## Step 1: Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Create `.env` file:
```bash
cat > .env << EOF
PORT=5000
MONGODB_URI=mongodb://localhost:27017/finance-tracker
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
EOF
```

3. Start backend server:
```bash
npm start
```

Backend should be running on `http://localhost:5000`

## Step 2: Frontend Setup

1. Open a new terminal and navigate to frontend directory:
```bash
cd frontend
```

2. Create `.env` file:
```bash
cat > .env << EOF
REACT_APP_API_URL=http://localhost:5000/api
EOF
```

3. Start frontend development server:
```bash
npm start
```

Frontend should open automatically at `http://localhost:3000`

## Step 3: Using the App

1. **Register**: Create a new account with your name, email, and password
2. **Login**: Use your credentials to login
3. **Add Transactions**: Go to Transactions page and add income/expense entries
4. **Set Budgets**: Create budgets for different categories
5. **View Dashboard**: See your financial overview and charts
6. **Analytics**: View detailed reports and trends

## Troubleshooting

### MongoDB Connection Error
- Make sure MongoDB is running locally, OR
- Update `MONGODB_URI` in backend `.env` with your MongoDB Atlas connection string

### CORS Errors
- Ensure backend is running on port 5000
- Check that `REACT_APP_API_URL` in frontend `.env` matches backend URL

### Port Already in Use
- Change `PORT` in backend `.env` to a different port
- Update `REACT_APP_API_URL` in frontend `.env` accordingly

Enjoy tracking your finances! 💰

