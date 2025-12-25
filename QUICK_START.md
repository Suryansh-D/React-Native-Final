# 🎯 CAMPUS FIXIT - VS CODE SETUP INSTRUCTIONS

## 📦 What You Got

You have a complete, working Full-Stack React Native application:
- ✅ Backend API (Node.js + Express + MongoDB)
- ✅ Mobile App (React Native + Expo)
- ✅ Authentication (JWT)
- ✅ Image Upload
- ✅ All CRUD operations
- ✅ Filters & Search
- ✅ Admin features

---

## ⚡ FASTEST SETUP (5 Minutes)

### 1️⃣ Prerequisites (Install These First)

**Required Software:**
```
✓ Node.js - https://nodejs.org/ (v14+)
✓ MongoDB - https://www.mongodb.com/try/download/community
✓ VS Code - https://code.visualstudio.com/
✓ Git - https://git-scm.com/
```

**Install Expo CLI:**
```bash
npm install -g expo-cli
```

---

### 2️⃣ Extract & Open Project

1. Extract `campus-fixit.zip`
2. Open VS Code
3. File → Open Folder → Select `campus-fixit` folder

---

### 3️⃣ Backend Setup (Terminal 1)

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Start MongoDB (keep this running)
# Windows: Open MongoDB Compass or run 'mongod'
# Mac: brew services start mongodb-community
# Linux: sudo systemctl start mongod

# Start backend server
npm run dev
```

**Expected output:**
```
Server running in development mode on port 5000
MongoDB Connected: localhost
```

---

### 4️⃣ Frontend Setup (Terminal 2 - New Terminal!)

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# IMPORTANT: Update API URL
# Open frontend/services/api.js
# Change line 5 to your computer's IP:
# const API_URL = 'http://YOUR_IP:5000/api';

# Start Expo
npm start
```

**Find Your IP Address:**
- **Windows:** `ipconfig` (look for IPv4)
- **Mac/Linux:** `ifconfig` or `ip addr`
- **Example:** `192.168.1.100`

**Run the app:**
- Press `i` for iOS Simulator (Mac)
- Press `a` for Android Emulator
- Scan QR with Expo Go app on phone

---

## 📱 First Test

### Create Account
1. Click "Register"
2. Enter:
   - Name: `Test User`
   - Email: `test@test.com`
   - Password: `password123`
3. Click Register → Auto login

### Report Issue
1. Click blue "+" button
2. Fill:
   - Title: `Test Issue`
   - Description: `Testing the app`
   - Category: `Electrical`
3. Click Submit

### View Issues
- See your issue on home screen
- Try filters (category, status)
- Click issue to see details

---

## 🔧 Create Admin Account

**Using MongoDB Compass:**
1. Open MongoDB Compass
2. Connect to `mongodb://localhost:27017`
3. Open `campus-fixit` database
4. Open `users` collection
5. Find your user, click Edit
6. Change `"role": "student"` to `"role": "admin"`
7. Update
8. Logout and login in app

**Now you can:**
- Update issue status
- Add remarks
- Manage all issues

---

## 📁 Project Structure

```
campus-fixit/
│
├── backend/                  ← API Server
│   ├── config/db.js         ← MongoDB connection
│   ├── models/              ← User & Issue models
│   ├── routes/              ← API endpoints
│   ├── middleware/          ← Auth & uploads
│   ├── server.js           ← Main server
│   └── package.json
│
├── frontend/                ← Mobile App
│   ├── screens/            ← All app screens
│   ├── components/         ← Reusable components
│   ├── context/            ← Auth context
│   ├── services/api.js     ← API calls
│   ├── App.js              ← Main app
│   └── package.json
│
├── README.md               ← Full documentation
├── API_DOCUMENTATION.md    ← API reference
└── SETUP_GUIDE.md         ← Detailed setup
```

---

## 🎯 Features Checklist

**Student Features:**
- [x] Register & Login
- [x] Create issues (with photos)
- [x] View all issues
- [x] Filter by category
- [x] Filter by status
- [x] View "My Issues" only
- [x] View issue details
- [x] Delete own issues

**Admin Features:**
- [x] Update issue status
- [x] Add remarks
- [x] View all issues
- [x] Delete any issue

**Technical:**
- [x] JWT Authentication
- [x] AsyncStorage persistence
- [x] Image uploads
- [x] Input validation
- [x] Error handling
- [x] Loading states
- [x] Responsive UI

---

## 🐛 Troubleshooting

### "Cannot connect to backend"
```bash
# Check backend is running (Terminal 1)
# Should see: "Server running on port 5000"

# Update API_URL in frontend/services/api.js
# Use your computer's IP address

# Phone and computer must be on same WiFi
```

### "MongoDB connection failed"
```bash
# Start MongoDB:
# Windows: Open MongoDB Compass or run 'mongod' in cmd
# Mac: brew services start mongodb-community
# Linux: sudo systemctl start mongod

# Check if running:
# Windows: Task Manager → Services → MongoDB
# Mac/Linux: ps aux | grep mongod
```

### "Module not found"
```bash
# Delete and reinstall:
cd backend
rm -rf node_modules package-lock.json
npm install

cd ../frontend
rm -rf node_modules package-lock.json
npm install
```

### "Expo won't start"
```bash
# Clear cache:
expo start -c

# Or reinstall Expo:
npm install -g expo-cli@latest
```

---

## 📱 Device-Specific Setup

### Physical Android Phone
```javascript
// In frontend/services/api.js
const API_URL = 'http://YOUR_IP:5000/api';
// Example: 'http://192.168.1.100:5000/api'

// Phone and PC must be on same WiFi
// Scan QR code with Expo Go app
```

### Physical iPhone
```javascript
// Same as Android
const API_URL = 'http://YOUR_IP:5000/api';

// Scan QR with Camera app
```

### Android Emulator
```javascript
// In frontend/services/api.js
const API_URL = 'http://10.0.2.2:5000/api';

// Press 'a' in Expo terminal
```

### iOS Simulator (Mac only)
```javascript
// In frontend/services/api.js
const API_URL = 'http://localhost:5000/api';

// Press 'i' in Expo terminal
```

---

## 🎓 Understanding the Code

### Backend API Flow
```
User Request → Express Router → Middleware (Auth) 
→ Controller → MongoDB → Response
```

**Key Files:**
- `server.js` - Main server setup
- `routes/auth.js` - Login/Register endpoints
- `routes/issues.js` - CRUD operations
- `middleware/auth.js` - JWT verification
- `models/User.js` - User schema
- `models/Issue.js` - Issue schema

### Frontend App Flow
```
User Action → Screen → API Service → Backend
→ Context Update → UI Refresh
```

**Key Files:**
- `App.js` - Navigation setup
- `context/AuthContext.js` - Auth state
- `services/api.js` - API calls
- `screens/HomeScreen.js` - Main screen
- `screens/CreateIssueScreen.js` - Create issues
- `components/IssueCard.js` - Issue display

---

## 📤 GitHub Upload

```bash
# Initialize git
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - Campus FixIt"

# Create repo on GitHub (github.com/new)
# Then push:
git remote add origin https://github.com/YOUR_USERNAME/campus-fixit.git
git branch -M main
git push -u origin main
```

---

## 🎬 Demo Workflow

1. **Start Backend** (`cd backend && npm run dev`)
2. **Start Frontend** (`cd frontend && npm start`)
3. **Register** new user
4. **Create** 2-3 issues with different categories
5. **Test Filters** (category, status, my issues)
6. **Make Admin** (MongoDB Compass)
7. **Update Status** of an issue
8. **Add Remarks** as admin
9. **Take Screenshots** of each screen
10. **Record Video** (optional)

---

## 📊 API Testing (Postman)

```
Base URL: http://localhost:5000/api

1. POST /auth/register
   Body: { "name": "Test", "email": "test@test.com", "password": "123456" }

2. POST /auth/login
   Body: { "email": "test@test.com", "password": "123456" }
   Save token from response

3. GET /issues
   Headers: Authorization: Bearer YOUR_TOKEN

4. POST /issues
   Headers: Authorization: Bearer YOUR_TOKEN
   Body (form-data):
     - title: "Test"
     - description: "Testing"
     - category: "Electrical"
     - photo: [file]
```

---

## ✅ Final Checklist

**Before Submission:**
- [ ] Code runs without errors
- [ ] All features working
- [ ] README updated with screenshots
- [ ] API_DOCUMENTATION.md reviewed
- [ ] .env.example files included
- [ ] No node_modules in zip
- [ ] GitHub repo created
- [ ] Comments added to code
- [ ] You understand the code flow

---

## 🌟 Evaluation Tips

**Correctness (30%):**
- All CRUD operations work
- Authentication functions properly
- Filters work correctly

**Backend Design (20%):**
- Clean API structure
- Proper error handling
- Validation implemented

**Frontend UX (20%):**
- Smooth navigation
- Loading states
- Error messages

**Code Quality (15%):**
- Clean, readable code
- Proper component structure
- Comments where needed

**Documentation (15%):**
- Clear README
- Setup instructions
- API documentation

---

## 💡 Quick Commands Reference

```bash
# Start MongoDB
mongod

# Backend
cd backend
npm install
npm run dev

# Frontend
cd frontend  
npm install
npm start

# Clear cache
expo start -c

# View logs
# Backend: Check terminal
# Frontend: Shake device → Remote JS Debugging
```

---

## 🎉 You're Ready!

Everything is set up and working. Just:
1. Follow the setup steps
2. Test all features
3. Take screenshots
4. Upload to GitHub
5. Submit!

The code is production-ready and follows all assignment requirements. Good luck! 🚀

---

**Need the detailed guide?**
Check `SETUP_GUIDE.md` in the project folder!

**Need API details?**
Check `API_DOCUMENTATION.md` in the project folder!
