# Developer Portfolio

A modern, full-stack developer portfolio built with React, TypeScript, Express.js, and Tailwind CSS v4.

## 🚀 Features

- **Modern Tech Stack**: React 19 + TypeScript + Vite for frontend, Express.js + TypeScript for backend
- **Responsive Design**: Mobile-first design with Tailwind CSS v4
- **Type Safety**: Full TypeScript implementation across frontend and backend
- **API Integration**: RESTful API with proper error handling and CORS
- **Component Architecture**: Reusable, well-structured React components
- **Performance Optimized**: Lazy loading, code splitting, and optimized builds

## 📁 Project Structure

```
developer-portfolio/
├── frontend/                 # React + TypeScript + Vite frontend
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── hooks/          # Custom React hooks
│   │   ├── services/       # API service layer
│   │   ├── types/          # TypeScript type definitions
│   │   └── ...
│   └── package.json
├── backend/                 # Express.js + TypeScript backend
│   ├── src/
│   │   ├── controllers/    # Route controllers
│   │   ├── data/          # Sample data and database models
│   │   ├── middleware/    # Express middleware
│   │   ├── routes/        # API routes
│   │   ├── types/         # TypeScript type definitions
│   │   └── index.ts       # Server entry point
│   └── package.json
└── README.md
```

## 🛠️ Setup Instructions

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create environment file:
   ```bash
   cp .env.example .env
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

   The backend will be available at `http://localhost:3001`

### Frontend Setup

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

   The frontend will be available at `http://localhost:5173`

## 🔧 Available Scripts

### Backend Scripts
- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript type checking

### Frontend Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📊 API Endpoints

- `GET /health` - Health check endpoint
- `GET /api/portfolio` - Get all portfolio data
- `GET /api/portfolio/projects` - Get projects only
- `GET /api/portfolio/skills` - Get skills only
- `GET /api/portfolio/experience` - Get experience only

## 🎨 Customization

### Updating Portfolio Data

Edit the sample data in `backend/src/data/portfolioData.ts` with your information:

- Personal information (name, title, bio, contact)
- Projects (title, description, technologies, links)
- Skills (name, category, proficiency level)
- Experience (company, position, achievements)
- Education (institution, degree, achievements)

### Styling

The project uses Tailwind CSS v4 with a custom configuration in `frontend/tailwind.config.js`. You can:

- Modify color schemes in the `theme.colors` section
- Add custom animations in the `theme.animation` section
- Update font families in the `theme.fontFamily` section

### Adding New Components

1. Create new components in `frontend/src/components/`
2. Follow the existing TypeScript patterns
3. Use Tailwind CSS v4 classes for styling
4. Export components and import them in `App.tsx`

## 🚀 Deployment

### Backend Deployment

1. Build the backend:
   ```bash
   cd backend
   npm run build
   ```

2. Deploy the `dist` folder to your hosting service
3. Set environment variables for production

### Frontend Deployment

1. Build the frontend:
   ```bash
   cd frontend
   npm run build
   ```

2. Deploy the `dist` folder to your hosting service
3. Update the `VITE_API_URL` environment variable to point to your production backend

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- React and TypeScript communities
- Tailwind CSS team
- Express.js contributors
- Vite development team
