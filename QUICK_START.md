# Quick Start Guide - Mandarin Master

This guide will help you get the application running in under 10 minutes.

## Prerequisites Check

Before starting, make sure you have:
- ✅ Node.js 20+ installed (`node --version`)
- ✅ npm installed (`npm --version`)
- ✅ MongoDB installed or MongoDB Atlas account
- ✅ (Optional) Docker & Docker Compose installed

## 🚀 Fast Setup (10 Minutes)

### Step 1: Install Dependencies (3 minutes)

```powershell
# From project root (d:\project jala)

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ..\frontend
npm install

cd ..
```

### Step 2: Configure Environment (2 minutes)

```powershell
# Backend environment
copy backend\.env.template backend\.env

# Frontend environment
echo NEXT_PUBLIC_API_URL=http://localhost:5000 > frontend\.env.local
```

**Edit `backend\.env`**:
1. Set `JWT_SECRET` to any random string (e.g., "my-super-secret-jwt-key-2024")
2. Leave `DEEPSEEK_API_KEY` empty for now (mock responses will work)
3. Keep `MONGO_URI=mongodb://localhost:27017/mandarin_master`

### Step 3: Start MongoDB (1 minute)

**Option A: Using Docker**
```powershell
docker run -d -p 27017:27017 --name mandarin-mongo mongo:7.0
```

**Option B: Using Installed MongoDB**
```powershell
# Start MongoDB service
net start MongoDB
```

**Option C: Using MongoDB Atlas**
- Go to https://www.mongodb.com/cloud/atlas
- Create free cluster
- Get connection string
- Update `MONGO_URI` in `backend\.env`

### Step 4: Import Sample Lessons (1 minute)

```powershell
cd backend
npm run import:lessons -- --file=data/sample-lessons.json
```

You should see:
```
✅ Created HSK-1 Lesson 1: 你好 - Greetings
✅ Created HSK-1 Lesson 2: 自我介绍 - Self Introduction
```

### Step 5: Start Backend (1 minute)

```powershell
# In backend directory
npm run dev
```

Wait for:
```
✅ Connected to MongoDB
🚀 Server running on port 5000
```

### Step 6: Start Frontend (1 minute)

**Open a NEW terminal window:**

```powershell
cd "d:\project jala\frontend"
npm run dev
```

Wait for:
```
Ready on http://localhost:3000
```

### Step 7: Test the Application (1 minute)

1. **Open browser**: http://localhost:3000
2. **Register a new account**:
   - Click "Register"
   - Email: test@example.com
   - Password: test123
   - Click "Register"
3. **Explore lessons**:
   - Click "HSK-1" button
   - Click "Lesson 1: 你好 - Greetings"
   - Try clicking on Chinese words

## ✅ Verification Checklist

- [ ] Backend running on http://localhost:5000
- [ ] Frontend running on http://localhost:3000
- [ ] Can register a new account
- [ ] Can log in
- [ ] Can see HSK-1 lessons
- [ ] Can open a lesson and see content

## 🎯 Next Steps

### Add Your HSK Content

1. **Prepare your lessons**: Create a JSON file following the format in `backend/data/sample-lessons.json`

2. **Import your content**:
   ```powershell
   cd backend
   npm run import:lessons -- --file=path/to/your/lessons.json
   ```

### Enable AI Features

1. **Get DeepSeek API Key**:
   - Visit DeepSeek website
   - Sign up and get API key
   - Add to `backend\.env`: `DEEPSEEK_API_KEY=your_key_here`
   - Restart backend

2. **Test AI Grammar Tutor**:
   - Open any lesson
   - Click "Grammar Tutor" button
   - Ask a question about the lesson

### Customize Design

All colors and styles are in `frontend\tailwind.config.js`:
```javascript
colors: {
  primary: '#178C8C',  // Change to your brand color
  accent: '#F8B828',   // Change accent color
}
```

## 🐛 Troubleshooting

### Backend won't start

**Problem**: `Error: Cannot find module 'express'`
**Solution**:
```powershell
cd backend
rm -rf node_modules
npm install
```

### MongoDB connection error

**Problem**: `MongoServerError: connect ECONNREFUSED`
**Solution**:
- Check if MongoDB is running: `docker ps` or `net start MongoDB`
- Or use MongoDB Atlas and update MONGO_URI

### Frontend can't reach backend

**Problem**: `Network Error` or `CORS error`
**Solution**:
- Verify backend is running on port 5000
- Check `frontend\.env.local` has correct API URL
- Restart both servers

### Port already in use

**Problem**: `Error: Port 5000 is already in use`
**Solution**:
```powershell
# Find and kill process using port 5000
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Or change port in backend\.env
PORT=5001
```

## 📱 Accessing from Mobile/Tablet

1. Get your computer's local IP:
   ```powershell
   ipconfig
   # Look for IPv4 Address (e.g., 192.168.1.100)
   ```

2. Update `backend\.env`:
   ```
   FRONTEND_URL=http://192.168.1.100:3000
   ```

3. Update `frontend\.env.local`:
   ```
   NEXT_PUBLIC_API_URL=http://192.168.1.100:5000
   ```

4. Access from mobile: `http://192.168.1.100:3000`

## 🔄 Development Workflow

### Making changes

- **Backend changes**: Auto-reload enabled with `ts-node-dev`
- **Frontend changes**: Hot reload enabled with Next.js

### Viewing logs

```powershell
# Backend logs (already showing in terminal)
# Or check backend/logs/ folder

# Frontend logs (already showing in terminal)
```

### Database GUI

**MongoDB Compass** (Recommended):
1. Download from: https://www.mongodb.com/products/compass
2. Connect to: `mongodb://localhost:27017`
3. Database: `mandarin_master`
4. Collections: `users`, `lessoncontents`, `userprogresses`, `ailogs`

## 🎨 Frontend-Only Development

If you only want to work on the frontend without backend:

1. Use the deployed backend:
   ```
   # frontend\.env.local
   NEXT_PUBLIC_API_URL=https://your-deployed-backend.com
   ```

2. Or mock API calls in `frontend/lib/api.ts`

## 📊 Viewing Data

### Check imported lessons:
```powershell
# Using curl (Git Bash)
curl http://localhost:5000/api/lessons?hsk=1

# Using PowerShell
Invoke-RestMethod -Uri "http://localhost:5000/api/lessons?hsk=1"
```

### Check user data:
- Open MongoDB Compass
- Navigate to `mandarin_master` database
- View `users` collection

## 🔒 Production Checklist

Before deploying:
- [ ] Change `JWT_SECRET` to a strong random string
- [ ] Add real `DEEPSEEK_API_KEY`
- [ ] Use MongoDB Atlas (not local MongoDB)
- [ ] Set `NODE_ENV=production`
- [ ] Enable HTTPS
- [ ] Update CORS origins
- [ ] Set up S3 for file storage (optional)

## 💡 Tips & Tricks

### Fast restart
```powershell
# Kill both servers with Ctrl+C
# Restart both:
cd backend && npm run dev
cd frontend && npm run dev
```

### Clear all data
```powershell
# Connect to MongoDB
mongosh

# Drop database
use mandarin_master
db.dropDatabase()
```

### View API documentation
Visit: http://localhost:5000/api/import/template

### Generate JWT token manually
```javascript
// In Node.js console
const jwt = require('jsonwebtoken');
const token = jwt.sign(
  { userId: 'test-user', email: 'test@example.com' },
  'your-jwt-secret',
  { expiresIn: '7d' }
);
console.log(token);
```

## 🆘 Getting Help

1. **Check logs**: Terminal output shows most errors
2. **Check README.md**: Full API documentation
3. **Check browser console**: F12 → Console tab for frontend errors
4. **MongoDB Compass**: Verify data is saved correctly

## 🎉 You're All Set!

You now have a fully functional Mandarin Master application running locally!

Try:
- Creating lessons
- Testing the grammar tutor (with or without API key)
- Tracking student progress
- Customizing the UI colors and design

Happy coding! 加油！🚀
