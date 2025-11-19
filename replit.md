# Astron Computers - Enterprise Technology Solutions Website

## Overview

This is a corporate marketing website for Astron Computers, an enterprise technology solutions provider. The application showcases their services across hardware solutions, software development, and ERP systems. Built as a full-stack TypeScript application using React for the frontend and Express for the backend, it features a modern, conversion-focused design inspired by enterprise tech companies like IBM Cloud, Microsoft Azure, and Salesforce.

The site includes service showcase sections, a contact form for lead generation, and is designed with a professional, credible aesthetic targeting enterprise clients.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18+ with TypeScript, built using Vite for optimal development experience and production builds.

**Routing**: Uses Wouter for lightweight client-side routing with a single-page application architecture. Currently supports a home page route ("/") and a catch-all 404 page.

**Component Library**: shadcn/ui components built on Radix UI primitives, providing accessible, customizable UI components. The design system follows the "new-york" style variant with a neutral color scheme.

**State Management**: TanStack Query (React Query) for server state management, with queries configured for minimal refetching (staleTime: Infinity, refetchOnWindowFocus: false) to optimize performance.

**Form Handling**: React Hook Form with Zod validation for type-safe form management, particularly used in the contact form submission.

**Styling**: Tailwind CSS with custom design tokens defined in CSS variables, supporting a corporate tech aesthetic. The design system includes custom spacing primitives, typography scales (Inter for headings/body, JetBrains Mono for technical text), and a comprehensive color palette for light mode (dark mode infrastructure exists but is not actively used).

**Animation Strategy**: Intersection Observer-based scroll animations for progressive content revelation, creating an engaging user experience as visitors scroll through service sections.

### Backend Architecture

**Server Framework**: Express.js running on Node.js with TypeScript, serving both API routes and static assets.

**Development Mode**: Vite middleware integration for hot module replacement and development server functionality with custom error logging.

**Production Mode**: Static file serving from compiled frontend build artifacts (dist/public directory).

**API Structure**: RESTful endpoints under `/api` prefix:
- `POST /api/contact` - Contact form submission endpoint with Zod validation
- `GET /api/contact/submissions` - Administrative endpoint to retrieve contact submissions

**Request Processing**: JSON body parsing with raw body preservation for potential webhook integrations, custom logging middleware for API requests with response time tracking and JSON response capture.

### Data Storage Solutions

**Current Implementation**: In-memory storage using Map data structures (MemStorage class) for development and demonstration purposes. This stores:
- User records (id, username, password)
- Contact form submissions (id, name, email, phone, company, serviceInterest, message, submittedAt)

**Database Schema**: Drizzle ORM schema defined for PostgreSQL migration path with two tables:
- `users` table with UUID primary keys and unique username constraint
- `contact_submissions` table with UUID primary keys and timestamp tracking

**Migration Strategy**: The application is architected to easily swap from in-memory storage to PostgreSQL by implementing the IStorage interface with a database-backed storage class. Drizzle Kit configuration points to PostgreSQL with migrations directory set up.

**Validation Layer**: Zod schemas derived from Drizzle table definitions ensure type safety between database schema, API validation, and TypeScript types throughout the application stack.

### Authentication and Authorization

**Current State**: Basic user schema exists in the database layer (username/password fields) but no active authentication system is implemented. The application currently has no protected routes or session management.

**Session Infrastructure**: `connect-pg-simple` dependency is included for PostgreSQL-backed session storage, indicating planned session-based authentication implementation.

**Future Implementation**: Architecture supports adding Express session middleware with PostgreSQL session store and user authentication routes.

### External Dependencies

**UI Component Libraries**:
- Radix UI - Comprehensive set of accessible, unstyled component primitives (@radix-ui/react-*)
- Lucide React - Icon library for consistent iconography
- React Icons (specifically Si* icons) - Social media icons for footer

**Development Tools**:
- Vite - Build tool and development server
- Replit-specific plugins for development banner, cartographer, and runtime error overlay

**Database & ORM**:
- Drizzle ORM - Type-safe ORM for PostgreSQL
- @neondatabase/serverless - Neon serverless PostgreSQL driver
- Drizzle Zod - Integration between Drizzle schemas and Zod validation

**Utility Libraries**:
- class-variance-authority - Type-safe variant styling
- clsx & tailwind-merge - Conditional className management
- date-fns - Date manipulation and formatting
- nanoid - Unique ID generation

**Form & Validation**:
- React Hook Form - Performant form state management
- Zod - Schema validation
- @hookform/resolvers - Integration between React Hook Form and Zod

**Carousel/Animation**:
- embla-carousel-react - Touch-friendly carousel component
- cmdk - Command palette/search component (imported but not visibly used)

**Email Integration (Planned)**: Contact form includes TODO comments indicating planned email notification system using a service like Nodemailer, requiring SMTP credentials or email service API keys to be configured in production.

**Asset Management**: Static assets stored in attached_assets directory with Vite alias configuration for imports.

**Font Loading**: Google Fonts loaded via CDN (Inter, DM Sans, Fira Code, Geist Mono, Architects Daughter) for typography system.