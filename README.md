# Arunova Property Rental Application

A unified Node.js application for property rental management with Supabase integration, featuring a modern React frontend and comprehensive backend API.

## 🚀 Features

- **Unified Architecture**: Single Node.js application serving both backend API and React frontend
- **Supabase Integration**: Modern PostgreSQL database with real-time capabilities
- **User Authentication**: JWT-based authentication with role-based access control
- **Property Management**: Full CRUD operations for properties with image uploads
- **Role-Based Access**: Separate dashboards for admin and regular users
- **File Management**: Supabase Storage integration for property images
- **Activity Logging**: Comprehensive login/logout tracking and analytics
- **Modern UI**: Responsive design with Tailwind CSS

## 🏗️ Architecture

```
arunova/
├── server.js                 # Main Express server
├── package.json             # Node.js dependencies
├── env.example             # Environment variables template
├── database/
│   └── schema.sql          # Supabase database schema
├── middleware/
│   └── authMiddleware.js   # Authentication middleware
├── routes/
│   ├── auth.js             # Authentication routes
│   ├── property.js         # Property management routes
│   ├── logs.js             # Activity logging routes
│   └── uploadRoutes.js     # File upload routes
└── client/                 # React frontend
    ├── src/
    │   ├── components/     # Reusable UI components
    │   ├── pages/          # Page components
    │   ├── utils/          # API utilities
    │   └── App.jsx         # Main application
    ├── package.json        # React dependencies
    └── vite.config.js      # Vite configuration
```

## 🛠️ Tech Stack

### Backend
- **Node.js** with Express.js
- **Supabase** for database and storage
- **JWT** for authentication
- **Multer** for file handling
- **bcryptjs** for password hashing

### Frontend
- **React 18** with hooks
- **React Router** for navigation
- **Tailwind CSS** for styling
- **Axios** for API communication
- **Vite** for build tooling

## 📋 Prerequisites

- Node.js 18+ 
- npm or yarn
- Supabase account and project

## 🚀 Quick Start

### 1. Clone and Setup

```bash
git clone <repository-url>
cd arunova
npm install
cd client && npm install
cd ..
```

### 2. Supabase Setup

1. Create a new Supabase project at [supabase.com](https://supabase.com)
2. Get your project URL and anon key from Settings > API
3. Create a new storage bucket called `uploads`
4. Run the database schema from `database/schema.sql`

### 3. Environment Configuration

```bash
cp env.example .env
```

Edit `.env` with your Supabase credentials:

```env
SUPABASE_URL=your_supabase_project_url
SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
JWT_SECRET=your_jwt_secret_key
PORT=5000
NODE_ENV=development
MAX_FILE_SIZE=5242880
```

### 4. Run the Application

#### Development Mode
```bash
# Terminal 1: Backend
npm run dev

# Terminal 2: Frontend (in client directory)
cd client
npm run dev
```

#### Production Mode
```bash
# Build frontend
npm run build

# Start production server
npm start
```

The application will be available at:
- Backend API: `http://localhost:5000/api`
- Frontend: `http://localhost:5000` (production) or `http://localhost:3000` (development)

## 🔐 Default Users

After running the database schema, you'll have these default users:

- **Admin**: `admin` / `admin123`
- **User**: `user` / `user123`

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `GET /api/auth/profile` - Get user profile

### Properties
- `GET /api/properties` - Get all properties (admin only)
- `GET /api/properties/available` - Get available properties
- `GET /api/properties/:id` - Get property by ID
- `POST /api/properties` - Create property (admin only)
- `PUT /api/properties/:id` - Update property (admin only)
- `DELETE /api/properties/:id` - Delete property (admin only)
- `PATCH /api/properties/:id/toggle-status` - Toggle property status (admin only)

### File Uploads
- `POST /api/upload/single` - Upload single image
- `POST /api/upload/multiple` - Upload multiple images
- `DELETE /api/upload/:fileName` - Delete image
- `GET /api/upload/files` - List uploaded files
- `GET /api/upload/stats` - Storage statistics

### Activity Logs
- `GET /api/logs` - Get all login logs (admin only)
- `GET /api/logs/user/:userId` - Get logs by user
- `GET /api/logs/date-range` - Get logs by date range
- `GET /api/logs/active-sessions` - Get active sessions
- `GET /api/logs/statistics` - Get login statistics
- `DELETE /api/logs/clear-old` - Clear old logs (admin only)

## 🎨 Frontend Features

### Admin Dashboard
- Property management (CRUD operations)
- Image upload and management
- System statistics and analytics
- User activity monitoring

### User Dashboard
- Browse available properties
- Advanced search and filtering
- Property details and contact options
- Responsive property grid layout

## 🔒 Security Features

- JWT token authentication
- Role-based access control
- Password hashing with bcrypt
- Row Level Security (RLS) in Supabase
- CORS protection
- Input validation and sanitization

## 📱 Responsive Design

The application is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile devices
- All modern browsers

## 🚀 Deployment

### Vercel (Recommended)
```bash
npm run build
vercel --prod
```

### Heroku
```bash
heroku create
git push heroku main
```

### Docker
```bash
docker build -t arunova .
docker run -p 5000:5000 arunova
```

## 🧪 Testing

```bash
# Run backend tests
npm test

# Run frontend tests
cd client && npm test
```

## 📝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the ISC License.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check the Supabase documentation
- Review the API documentation above

## 🔄 Updates and Maintenance

- Regularly update dependencies
- Monitor Supabase usage and limits
- Backup database regularly
- Monitor application performance

---

**Built with ❤️ using Node.js, React, and Supabase**
