# Campus FixIt - Campus Issue Reporting System

A full-stack React Native mobile application for reporting and tracking campus maintenance issues, built with React Native (Expo) and Node.js/Express/MongoDB backend.

## 📱 Features

### Student Features
- User registration and authentication
- Create issue reports with:
  - Title, description, category
  - Optional photo upload
  - Location information
- View all campus issues or filter by:
  - Personal issues only
  - Category (Electrical, Water, Internet, Infrastructure)
  - Status (Open, In Progress, Resolved)
- Track issue status in real-time
- Delete own issues

### Admin Features
- View all reported issues
- Update issue status (Open → In Progress → Resolved)
- Add remarks to issues
- Full issue management

## 🛠 Tech Stack

### Frontend
- React Native with Expo
- React Navigation (Stack Navigator)
- Context API for state management
- AsyncStorage for token persistence
- Axios for API calls
- Expo Image Picker for photo uploads

### Backend
- Node.js + Express
- MongoDB with Mongoose
- JWT Authentication
- Multer for file uploads
- Express Validator for input validation
- bcryptjs for password hashing

## 📁 Project Structure

```
campus-fixit/
├── backend/
│   ├── config/
│   │   └── db.js                 # Database connection
│   ├── middleware/
│   │   ├── auth.js               # JWT authentication middleware
│   │   └── upload.js             # File upload configuration
│   ├── models/
│   │   ├── User.js               # User model
│   │   └── Issue.js              # Issue model
│   ├── routes/
│   │   ├── auth.js               # Authentication routes
│   │   └── issues.js             # Issue CRUD routes
│   ├── uploads/                  # Uploaded images directory
│   ├── .env.example              # Environment variables template
│   ├── package.json
│   └── server.js                 # Main server file
├── frontend/
│   ├── components/
│   │   ├── IssueCard.js          # Issue list item component
│   │   └── FilterBar.js          # Category/Status filter component
│   ├── context/
│   │   └── AuthContext.js        # Authentication context
│   ├── screens/
│   │   ├── LoginScreen.js
│   │   ├── RegisterScreen.js
│   │   ├── HomeScreen.js
│   │   ├── CreateIssueScreen.js
│   │   └── IssueDetailScreen.js
│   ├── services/
│   │   └── api.js                # API service layer
│   ├── .env.example
│   ├── App.js                    # Main app component
│   ├── app.json
│   └── package.json
├── README.md
└── API_DOCUMENTATION.md
```

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB installed and running
- Expo CLI (`npm install -g expo-cli`)
- iOS Simulator or Android Emulator (or Expo Go app on physical device)

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file from `.env.example`:
```bash
cp .env.example .env
```

4. Update `.env` with your configuration:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/campus-fixit
JWT_SECRET=your_super_secret_jwt_key_here
NODE_ENV=development
```

5. Create uploads directory:
```bash
mkdir uploads
```

6. Start the server:
```bash
npm run dev
```

The backend should now be running on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file from `.env.example`:
```bash
cp .env.example .env
```

4. **IMPORTANT**: Update the API URL in `frontend/services/api.js`:
   - For physical device: Use your computer's local IP address
   - For emulator: Use appropriate localhost address
   
```javascript
// In frontend/services/api.js
const API_URL = 'http://YOUR_IP_ADDRESS:5000/api';
// Example: 'http://192.168.1.100:5000/api'
```

5. Start the Expo development server:
```bash
npm start
```

6. Run on your preferred platform:
   - Press `i` for iOS simulator
   - Press `a` for Android emulator
   - Scan QR code with Expo Go app for physical device

## 📱 Usage

### First Time Setup

1. Start MongoDB:
```bash
mongod
```

2. Start backend server:
```bash
cd backend
npm run dev
```

3. Start frontend:
```bash
cd frontend
npm start
```

### Creating Test Accounts

**Student Account:**
- Open the app
- Click "Register"
- Fill in details (email, password, name, student ID)
- Login with credentials

**Admin Account:**
- You'll need to manually update a user's role in MongoDB:
```javascript
db.users.updateOne(
  { email: "admin@example.com" },
  { $set: { role: "admin" } }
)
```

### Reporting an Issue

1. Login with student account
2. Click the "+" floating action button
3. Fill in issue details:
   - Title (required)
   - Description (required)
   - Category (required)
   - Location (optional)
   - Photo (optional)
4. Click "Submit Issue"

### Managing Issues (Admin)

1. Login with admin account
2. View all issues on home screen
3. Click on any issue to view details
4. Update status as needed:
   - Open → In Progress → Resolved
5. Add remarks if necessary

## 🔑 API Endpoints

See [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) for detailed API documentation.

Quick Reference:
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user
- `GET /api/issues` - Get all issues
- `POST /api/issues` - Create issue
- `PUT /api/issues/:id` - Update issue
- `DELETE /api/issues/:id` - Delete issue

## 🎨 Screenshots

*Add screenshots of your running application here*

## 🧪 Testing

### Manual Testing Checklist

**Authentication:**
- [ ] User can register
- [ ] User can login
- [ ] Token persists after app restart
- [ ] User can logout

**Issue Management:**
- [ ] Student can create issue
- [ ] Photo upload works
- [ ] Student can view their issues
- [ ] Student can delete their issue
- [ ] Admin can update issue status
- [ ] Filters work correctly

**UI/UX:**
- [ ] All screens responsive
- [ ] Loading states display
- [ ] Error messages show
- [ ] Navigation works smoothly

## 🐛 Troubleshooting

### Common Issues

**1. Cannot connect to backend from mobile app:**
- Make sure backend is running
- Update API_URL in `frontend/services/api.js` with your computer's IP
- Ensure phone and computer are on same Wi-Fi network
- Check firewall settings

**2. MongoDB connection error:**
- Ensure MongoDB is running (`mongod`)
- Check MONGO_URI in `.env`
- Verify MongoDB is accessible

**3. Image upload not working:**
- Check `uploads/` directory exists in backend
- Verify Expo image picker permissions
- Check file size (max 5MB)

**4. "Token failed" error:**
- Clear app data/AsyncStorage
- Re-login
- Check JWT_SECRET matches in backend

## 📊 Database Schema

### User Model
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  role: String (student/admin),
  studentId: String,
  timestamps: true
}
```

### Issue Model
```javascript
{
  title: String,
  description: String,
  category: String (Electrical/Water/Internet/Infrastructure),
  status: String (Open/In Progress/Resolved),
  photo: String,
  remarks: String,
  location: String,
  user: ObjectId (ref: User),
  timestamps: true
}
```

## 🔒 Security Features

- Password hashing with bcryptjs
- JWT token authentication
- Protected API routes
- Input validation
- File upload restrictions (type and size)
- Role-based access control

## 📝 Future Enhancements

- Push notifications for status updates
- Email notifications
- Issue priority levels
- Comment system
- Advanced search
- Analytics dashboard
- Dark mode
- Multi-language support

## 👥 Contributing

This is an academic project. For suggestions or issues, please contact the project maintainer.

## 📄 License

This project is created for educational purposes.

## 👨‍💻 Author

Created as a Full-Stack React Native Major Assignment

## 🙏 Acknowledgments

- React Native documentation
- Expo documentation
- MongoDB documentation
- Express.js documentation
