# Mental Health/Wellness Platform - React App

## Overview
This is a comprehensive mental health and wellness platform built with React, TypeScript, and Vite. The application provides various features for mental health support, including mood tracking, chat functionality, knowledge resources, and community features.

## Project Architecture
- **Frontend Framework**: React 18.3.1 with TypeScript
- **Build Tool**: Vite 5.4.8
- **Styling**: Tailwind CSS with custom components
- **UI Components**: Radix UI component library
- **Routing**: React Router DOM v7.8.2
- **Icons**: Lucide React
- **Charts**: Recharts for data visualization
- **Forms**: React Hook Form with Zod validation

## Recent Changes (September 10, 2025)
- ✅ Configured Vite for Replit environment with host `0.0.0.0` and port `5000`
- ✅ Disabled HMR to avoid proxy connection issues in Replit
- ✅ Set up workflow for development server on port 5000
- ✅ Added production `start` script for deployment
- ✅ Configured autoscale deployment with proper build and run commands
- ✅ All dependencies installed and application running successfully

## Key Features
- Dashboard with mood tracking and progress visualization
- AI Chat Bot for mental health support
- Comprehensive mood tracking and journaling
- Knowledge hub with mental health resources
- Emergency support features
- Student-specific support tools
- Community features and achievements/gamification
- Sleep support and cognitive tools
- Mind-body support resources

## Development
- Development server: `npm run dev` (runs on port 5000)
- Build: `npm run build` (TypeScript compilation + Vite build)
- Production preview: `npm run start` (serves built files on configurable port)

## Deployment Configuration
- **Target**: Autoscale (stateless frontend application)
- **Build**: `npm ci` (clean dependency installation)
- **Run**: `npm run build && npm run start` (build and serve production files)

## File Structure
- `/src/components/` - Reusable UI components including Auth, Layout, and ui components
- `/src/pages/` - Main application pages/routes
- `/src/contexts/` - React context providers for state management
- `/src/data/` - Demo data and mock content
- `/src/lib/` - Utility functions and shared libraries
- `/src/types/` - TypeScript type definitions

## Notes
- HMR is disabled in development to avoid Replit proxy issues (normal browser refresh still works)
- All host settings configured for 0.0.0.0 to work properly with Replit's proxy system
- Application uses demo data for development and testing