# Personal Climate Compass

## Overview

Personal Climate Compass is a web application that helps users find destinations matching their ideal weather preferences and health needs. The application analyzes weather data against user-specified criteria (temperature, humidity, wind speed, and respiratory health conditions) to provide personalized climate compatibility recommendations along with travel planning features including hotel and flight information.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build Tools**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server for fast hot module replacement
- Wouter for lightweight client-side routing
- TanStack React Query for server state management and data fetching

**UI Component System**
- shadcn/ui component library built on Radix UI primitives
- Tailwind CSS for utility-first styling with custom design tokens
- Design system follows Material Design principles with Airbnb-inspired card layouts
- Inter font family for modern, legible data displays
- Comprehensive design guidelines defined in `design_guidelines.md`

**State Management Strategy**
- React Query handles all server state (weather data, compatibility analysis, hotels, flights)
- Local component state using React hooks for UI interactions
- Form state managed through react-hook-form with Zod validation
- Toast notifications for user feedback

### Backend Architecture

**Server Framework**
- Express.js for HTTP server and API routing
- TypeScript with ES modules throughout
- Custom middleware for request logging and JSON body parsing

**API Design**
- RESTful endpoints for weather data, compatibility analysis, hotels, and flights
- Query parameter-based search (e.g., `/api/weather/:location`)
- Schema validation using Zod for type-safe request/response handling

**Data Storage**
- In-memory storage (`MemStorage`) for user data in development
- Drizzle ORM configured for PostgreSQL production database
- Schema-first approach with Drizzle Zod integration for validated types
- Shared schema definitions between client and server via `@shared/schema`

### External Dependencies

**Weather Data Integration**
- WeatherAPI.com for current weather and 7-day forecasts
- Provides temperature, humidity, wind speed, air quality index
- API key managed via `WEATHER_API_KEY` environment variable

**Database**
- PostgreSQL as the primary database (configured via `DATABASE_URL`)
- Neon Database serverless driver (`@neondatabase/serverless`) for connection pooling
- Drizzle Kit for schema migrations and database management

**UI Component Libraries**
- Radix UI for accessible, unstyled component primitives
- Lucide React for consistent iconography
- date-fns for date formatting and manipulation
- cmdk for command palette functionality
- embla-carousel-react for carousel/slider components

**Development Tools**
- Replit-specific plugins for runtime error overlay, cartographer, and dev banner
- TypeScript for static type checking across the entire codebase
- esbuild for production server bundling

**Design System**
- Custom Tailwind configuration with extended color palette
- CSS custom properties for theming (light/dark mode support)
- Spacing, typography, and border radius scales defined in design guidelines