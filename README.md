# AI Job Portal Frontend

A modern, responsive React TypeScript frontend for the AI Job Portal application.

## Features

- 🎨 **Modern UI/UX**: Built with Tailwind CSS for a beautiful, responsive design
- 🔐 **Authentication**: Complete login/register system with role-based access
- 📱 **Mobile Responsive**: Works perfectly on all device sizes
- ⚡ **Fast Performance**: Built with Vite for lightning-fast development and builds
- 🎯 **TypeScript**: Full type safety throughout the application
- 🔄 **Real-time Updates**: Live search and dynamic content updates

## Tech Stack

- **React 18** - Modern React with hooks
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **Axios** - HTTP client for API calls
- **Lucide React** - Beautiful icons
- **React Context** - State management

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Backend server running on `http://localhost:8000`

### Installation

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and visit `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

```
src/
├── components/          # Reusable UI components
│   └── Layout/         # Layout components (Header, Layout)
├── contexts/           # React contexts for state management
│   └── AuthContext.tsx # Authentication context
├── pages/              # Page components
│   ├── Auth/          # Authentication pages (Login, Register)
│   └── Home.tsx       # Home page
├── services/           # API services
│   └── api.ts         # API client and endpoints
├── types/              # TypeScript type definitions
│   └── index.ts       # Application types
├── App.tsx            # Main application component
├── index.css          # Global styles with Tailwind
└── main.tsx           # Application entry point
```

## Key Features

### Authentication System
- User registration with role selection (Job Seeker/Employer)
- Secure login with JWT tokens
- Protected routes based on authentication status
- Automatic token refresh and logout handling

### Responsive Design
- Mobile-first approach
- Responsive navigation with hamburger menu
- Adaptive layouts for all screen sizes
- Touch-friendly interface

### Modern UI Components
- Custom form components with validation
- Loading states and error handling
- Beautiful icons from Lucide React
- Consistent design system with Tailwind CSS

## API Integration

The frontend communicates with the backend API through the `services/api.ts` file, which includes:

- **Authentication API**: Login, register, logout, get current user
- **Jobs API**: Get all jobs, search jobs, create/update/delete jobs
- **Resumes API**: Upload, analyze, and manage resumes
- **Career API**: Get career advice and counseling
- **Applications API**: Apply for jobs and manage applications

## Environment Configuration

The application is configured to connect to the backend at `http://localhost:8000`. To change this, update the `API_BASE_URL` in `src/services/api.ts`.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript type checking

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is part of the AI Job Portal application.
