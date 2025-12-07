# BROTO TYPE - Learning Platform

A full-stack web application for online course learning with user authentication, course enrollment, and progress tracking.

## Features

- ✅ **User Authentication** - Sign Up / Log In with JWT tokens and bcryptjs password hashing
- ✅ **15 Unique Courses** - JavaScript, Python, React, AI, LLM, and more with emoji icons
- ✅ **Course Enrollment** - Users can enroll in courses with duplicate prevention
- ✅ **My Courses Dashboard** - View enrolled courses
- ✅ **Responsive Design** - Works on desktop, tablet, and mobile
- ✅ **Smooth Animations** - Hover effects, modals, and transitions
- ✅ **Data Persistence** - JSON-based database with automatic backups

## Tech Stack

**Frontend:**
- HTML5, CSS3, JavaScript (Vanilla)
- Responsive Grid Layout
- Modal animations and transitions

**Backend:**
- Node.js + Express
- JWT Authentication
- bcryptjs for password hashing
- JSON file-based database

**Tools:**
- npm for dependency management
- serve for frontend development server

## Project Structure

```
BROTO TYPE/
├── INDEX.HTM           # Main HTML page
├── STYLE.CSS           # Styling with animations
├── CLIENT.JS           # Frontend API client
├── server.js           # Express backend server
├── db.js               # Database layer
├── db.json             # Data persistence file
├── package.json        # Dependencies
├── test.js             # Backend test suite
├── check-courses.js    # Course verification
├── test-courses.html   # Frontend course test
├── README.md           # This file
└── .gitignore          # Git ignore file
```

## Installation

### Prerequisites
- Node.js (v14+)
- npm

### Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/yourusername/broto-type.git
   cd broto-type
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the backend server (Terminal 1):**
   ```bash
   node server.js
   ```
   Backend runs on: `http://localhost:3000`

4. **Start the frontend server (Terminal 2):**
   ```bash
   npx serve . -l 5000
   ```
   Frontend runs on: `http://localhost:5000`

5. **Open your browser:**
   ```
   http://localhost:5000
   ```

## Usage

### Sign Up
1. Click **Sign In** button
2. Fill in Name, Email, Password
3. Click **Sign Up**

### Browse Courses
1. View all 15 courses on the home page
2. Hover over a course card to see details
3. Click **Enroll Now** to enroll

### Enroll in Course
1. Click **Enroll Now** on any course
2. Review course details in modal
3. Click **Enroll Now** to confirm
4. View success message

### View My Courses
1. Click **My Courses** in user menu (top-right)
2. See all enrolled courses

### Log Out
1. Click **Logout** in user menu
2. Session cleared, redirected to login

## API Endpoints

### Authentication
- `POST /api/signup` - Register new user
- `POST /api/login` - Authenticate user

### Courses
- `GET /api/courses` - Get all courses
- `POST /api/enroll` - Enroll in course (requires auth)
- `GET /api/my-courses` - Get user's enrolled courses (requires auth)

### Session
- `POST /api/logout` - Log out user

## Testing

### Run full test suite
```bash
node test.js
```

### Verify courses (15 unique, no duplicates)
```bash
node check-courses.js
```

### Test courses in browser
```
http://localhost:5000/test-courses.html
```

## Courses Available

| Icon | Course | Price | Duration |
|------|--------|-------|----------|
| 📱 | JavaScript | $49 | 8 weeks |
| 🎨 | UI / UX | $59 | 6 weeks |
| 🐍 | Python | $59 | 10 weeks |
| 🔒 | Cyber Security | $69 | 8 weeks |
| ⚙️ | Node JS | $55 | 7 weeks |
| 📲 | Flutter | $65 | 8 weeks |
| ⚛️ | React | $59 | 7 weeks |
| ☕ | Java | $49 | 9 weeks |
| 🐘 | PHP | $39 | 6 weeks |
| 🦀 | Rust | $79 | 10 weeks |
| 🟿 | Django | $59 | 8 weeks |
| 🗄️ | SQL | $29 | 4 weeks |
| 🤖 | AI | $99 | 12 weeks |
| 🧠 | LLM | $109 | 10 weeks |
| 👔 | CEO | $129 | 12 weeks |

## Database Schema

### Users
```json
{
  "id": 1,
  "name": "John Doe",
  "email": "john@example.com",
  "password": "hashed_password"
}
```

### Enrollments
```json
{
  "id": 1,
  "userId": 1,
  "courseId": 1,
  "enrolledAt": "2025-12-07T..."
}
```

### Courses
```json
{
  "id": 1,
  "name": "JavaScript",
  "icon": "📱",
  "price": 49,
  "weeks": 8,
  "lessons": 48,
  "projects": 6,
  "desc": "Essential JS from basics to projects."
}
```

## Deployment

### Heroku
```bash
git push heroku main
```

### Vercel / Netlify (Frontend only)
```bash
npm run build
# Deploy dist/ folder
```

## Environment Variables (Optional)

Create `.env` file:
```
PORT=3000
JWT_SECRET=your-secret-key
NODE_ENV=production
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

MIT License - see LICENSE file for details

## Author

**Founder:** Shyam Raj  
**Company:** SRJ Groups

## Support

For issues and questions:
- Open an issue on GitHub
- Contact: support@broto-type.com
- Website: https://broto-type.com

## Roadmap

- [ ] Email verification
- [ ] Payment gateway integration (Stripe)
- [ ] Course progress tracking
- [ ] Certificate generation
- [ ] Admin dashboard
- [ ] Mobile app (React Native)
- [ ] Video streaming
- [ ] Live chat support
- [ ] Leaderboard
- [ ] Social features

---

**Status:** ✅ Production Ready  
**Last Updated:** December 7, 2025  
**Version:** 1.0.0
