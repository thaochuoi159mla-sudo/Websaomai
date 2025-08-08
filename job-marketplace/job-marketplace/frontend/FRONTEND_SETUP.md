# Job Marketplace Frontend Setup Instructions

## 📋 Prerequisites

You need to install Node.js and npm to run this Angular application.

### Install Node.js:

1. **Download Node.js:**
   - Go to https://nodejs.org/
   - Download the LTS version (recommended)
   - Run the installer and follow the instructions

2. **Verify Installation:**
   ```bash
   node --version
   npm --version
   ```

## 🚀 Running the Frontend Application

### 1. Install Dependencies
```bash
cd "c:\Users\Admin\Downloads\job-marketplace\job-marketplace\frontend"
npm install
```

### 2. Start Development Server
```bash
npm start
```

The application will be available at: http://localhost:4200

## 🔧 Backend Connectivity

Make sure your Go backend is running on port 3000:
```bash
cd "c:\Users\Admin\Downloads\job-marketplace\job-marketplace"
go run main.go
```

## 📱 Using the Application

### Login Credentials (Demo Accounts):
- **User 1:** `complete123`
- **User 2:** `testcomplete789` 
- **Worker:** `worker999`

### Features Available:
1. **Authentication:** Login/Register with Firebase UID
2. **Dashboard:** View wallet balance and job statistics
3. **Job Management:** 
   - Create new jobs
   - View available jobs
   - Accept jobs
   - Mark jobs as completed
   - Confirm job completion and payment
4. **Wallet:** View balance and add funds (dev feature)

## 🏗️ Frontend Architecture

```
src/
├── app/
│   ├── components/         # Reusable components
│   │   └── job-list/      # Job listing component
│   ├── guards/            # Route guards
│   │   └── auth.guard.ts  # Authentication guard
│   ├── models/            # TypeScript interfaces
│   │   ├── user.model.ts
│   │   ├── job.model.ts
│   │   ├── wallet.model.ts
│   │   └── rating.model.ts
│   ├── pages/             # Main pages
│   │   ├── login/         # Login page
│   │   ├── register/      # Registration page
│   │   └── dashboard/     # Main dashboard
│   └── services/          # API services
│       ├── auth.service.ts
│       ├── job.service.ts
│       └── wallet.service.ts
```

## 🎨 Styling

The application uses:
- Custom SCSS styles
- Responsive design
- Modern UI components
- Gradient backgrounds
- Interactive animations

## 🔗 API Integration

All services connect to the backend API at `http://localhost:3000`:
- Authentication endpoints
- Job management endpoints  
- Wallet operations
- Admin functions

## 🚀 Development Commands

```bash
# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build

# Run tests
npm test

# Lint code
ng lint
```

## 📚 Next Steps

1. Install Node.js if not already installed
2. Run `npm install` in the frontend directory
3. Start the backend Go server
4. Run `npm start` to launch the Angular application
5. Navigate to http://localhost:4200
6. Login with demo credentials and explore the application!
