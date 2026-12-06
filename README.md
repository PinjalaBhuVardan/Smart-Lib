# StudySpace - Study Room Booking System

A full-stack web application for managing study room bookings in educational institutions. Built with React, Node.js, Express, MongoDB, and Socket.io.

## Features

✅ **User Authentication** - Register/Login with JWT tokens
✅ **Room Browsing** - View available study rooms with filters
✅ **Real-time Booking** - Book rooms with live availability updates
✅ **QR Code Check-in** - Contactless check-in system
✅ **Analytics Dashboard** - Track your study hours and patterns
✅ **Admin Panel** - Manage rooms and view all bookings
✅ **Real-time Updates** - Socket.io for live booking notifications
✅ **Automated Reminders** - Cron jobs for booking reminders
✅ **Responsive Design** - Works on desktop and mobile

## Tech Stack

### Frontend
- React 18
- React Router v6
- Axios
- Socket.io Client
- Tailwind CSS
- QR Code Generation (qrcode.react)
- Recharts (for analytics)
- React Hot Toast (notifications)
- Lucide React (icons)

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT Authentication
- Socket.io
- QR Code Generation
- Node-cron (scheduled tasks)
- Bcrypt (password hashing)

## Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
- **MongoDB** (v5 or higher) - [Download](https://www.mongodb.com/try/download/community)
- **Git** - [Download](https://git-scm.com/)

## Installation & Setup

### 1. Clone or Extract the Project

If you have the ZIP file, extract it. Otherwise:
```bash
git clone <your-repo-url>
cd study-room-booking
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env file with your configuration
# Required: Set MONGO_URI to your MongoDB connection string
# Default: mongodb://localhost:27017/studyroom
```

**Important Environment Variables (.env):**
```env
NODE_ENV=development
PORT=5000
MONGO_URI=mongodb://localhost:27017/studyroom
JWT_SECRET=your_very_secure_secret_key_change_this
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:5173
```

### 3. Start MongoDB

**Windows:**
```bash
# Start MongoDB service
net start MongoDB
```

**Mac/Linux:**
```bash
# Start MongoDB
sudo systemctl start mongod
# or
mongod
```

### 4. Start Backend Server

```bash
# From backend directory
npm run dev
```

You should see:
```
✅ MongoDB Connected
🚀 Server running on port 5000
📡 Socket.io ready for connections
✅ Schedulers initialized
```

The backend will automatically seed sample data:
- 8 study rooms
- Admin user: `admin@college.edu` / `admin123`
- Student user: `student@college.edu` / `student123`

### 5. Frontend Setup

Open a **new terminal window/tab**:

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

The frontend will start at: **http://localhost:5173**

### 6. Access the Application

Open your browser and go to: **http://localhost:5173**

## Default Credentials

### Student Account
- **Email:** student@college.edu
- **Password:** student123

### Admin Account
- **Email:** admin@college.edu
- **Password:** admin123

## Usage Guide

### For Students

1. **Register/Login**
   - Create a new account or use demo credentials
   - Fill in your details (name, email, roll number, department, phone)

2. **Browse Rooms**
   - Click "Browse Rooms" in the navigation
   - Use filters to find rooms by building or capacity
   - View room details, amenities, and capacity

3. **Book a Room**
   - Click "Book This Room" on any room card
   - Select date, time slot, purpose, and number of people
   - Confirm your booking

4. **Manage Bookings**
   - Go to "My Bookings" to see all your reservations
   - View QR code for check-in
   - Cancel bookings if needed

5. **Check-in**
   - On booking day, click "Show QR Code"
   - Scan at room entrance or use manual check-in
   - Your status will update to "Checked In"

6. **View Analytics**
   - Click "Analytics" to see your study statistics
   - Track total hours, bookings, and achievements
   - Get study tips and insights

### For Admins

1. **Login with Admin Account**
   - Use admin credentials to access admin features

2. **Admin Panel**
   - View all bookings across the system
   - Monitor room utilization
   - See booking statistics

3. **Manage Rooms**
   - View all rooms and their status
   - See active/inactive rooms
   - Monitor capacity and amenities

## Project Structure

```
study-room-booking/
├── backend/
│   ├── controllers/      # Request handlers
│   ├── models/          # MongoDB schemas
│   ├── routes/          # API routes
│   ├── middleware/      # Auth middleware
│   ├── socket/          # Socket.io handlers
│   ├── utils/           # Helper functions
│   ├── server.js        # Entry point
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── context/     # React context
│   │   ├── services/    # API services
│   │   ├── App.jsx      # Main app component
│   │   └── main.jsx     # Entry point
│   ├── index.html
│   └── package.json
│
└── README.md
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/updatedetails` - Update user details

### Rooms
- `GET /api/rooms` - Get all rooms (with filters)
- `GET /api/rooms/:id` - Get single room
- `POST /api/rooms` - Create room (admin only)
- `PUT /api/rooms/:id` - Update room (admin only)
- `DELETE /api/rooms/:id` - Delete room (admin only)
- `GET /api/rooms/availability` - Check availability

### Bookings
- `GET /api/bookings` - Get all bookings (admin only)
- `GET /api/bookings/my-bookings` - Get user's bookings
- `GET /api/bookings/:id` - Get single booking
- `POST /api/bookings` - Create booking
- `PUT /api/bookings/:id` - Update booking
- `DELETE /api/bookings/:id` - Cancel booking
- `POST /api/bookings/:id/checkin` - Check-in
- `GET /api/bookings/analytics/me` - Get user analytics

## Features in Detail

### Real-time Updates
- Uses Socket.io for instant booking notifications
- Live room availability updates
- Automatic status changes

### QR Code System
- Unique QR code for each booking
- Secure check-in process
- Manual check-in fallback option

### Analytics
- Track total study hours
- View booking history
- Achievement badges
- Monthly statistics

### Automated Tasks
- Hourly reminders for upcoming bookings
- Daily no-show marking
- Automatic completion of past bookings

## Troubleshooting

### MongoDB Connection Error
```
Error: MongoDB Connection Error
```
**Solution:**
- Ensure MongoDB is running: `mongod` or `net start MongoDB`
- Check MONGO_URI in .env file
- Verify MongoDB is installed correctly

### Port Already in Use
```
Error: Port 5000 is already in use
```
**Solution:**
- Change PORT in backend .env file
- Or kill process using port 5000

### Module Not Found
```
Error: Cannot find module 'express'
```
**Solution:**
```bash
cd backend
npm install
```

### CORS Error
**Solution:**
- Ensure CLIENT_URL in .env matches frontend URL
- Check that both servers are running

## Deployment

### Backend (Railway/Render/Heroku)
1. Create account on deployment platform
2. Connect GitHub repository
3. Set environment variables
4. Deploy backend

### Frontend (Vercel/Netlify)
1. Build frontend: `npm run build`
2. Deploy `dist` folder
3. Update API base URL

### Database (MongoDB Atlas)
1. Create free cluster at mongodb.com
2. Get connection string
3. Update MONGO_URI in .env

## Future Enhancements

- [ ] Email notifications
- [ ] SMS reminders
- [ ] Calendar integration
- [ ] Room favorites
- [ ] Recurring bookings
- [ ] Rating system
- [ ] Mobile app (React Native)
- [ ] Advanced analytics with charts
- [ ] Multi-language support

## Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Support

For issues or questions:
- Create an issue on GitHub
- Email: support@studyspace.com

## Acknowledgments

- Icons by Lucide React
- UI inspiration from Tailwind UI
- QR Code library by qrcode.react

---

**Happy Coding! 🚀**

Made with ❤️ for students
