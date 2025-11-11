# Overview

This project is a multi-page AI voice agent SaaS application built with React, TypeScript, and Vite. It provides AI-powered phone call automation for businesses, handling customer support, appointment booking, lead qualification, and sales calls. The platform features a modern web interface with multi-language support, comprehensive pricing plans, industry-specific solutions, and a white-label offering. The core business vision is to empower companies with 24/7 AI sales and support agents, significantly increasing sales and customer engagement while reducing operational costs.

# User Preferences

- Preferred communication style: Simple, everyday language.
- Brand Colors: Blue #3d2daa (primary), Purple #6e59cf (secondary), Red #ff443b (accent)
- Contact: WhatsApp +966 11 520 5416, Email info@sondos-ai.com

# System Architecture

## Frontend Architecture
- **Frameworks**: React 18 with TypeScript, Vite for fast development and optimized builds.
- **Routing**: Wouter for lightweight client-side navigation.
- **Styling**: TailwindCSS with a custom design system using CSS variables, complemented by Shadcn/ui components (Radix UI primitives) for accessible and customizable UI.
- **State Management**: TanStack Query for server state and API caching; React hooks for local component state; custom `useLanguage` hook for global language state.
- **Internationalization**: Multi-language support for 8 locales (English, Arabic, Spanish, French, German, Turkish, Chinese, Portuguese), custom i18n implementation with locale detection, and specific RTL support for Arabic.
- **Design System**: Modern aesthetic with a clean design using Sondos brand colors, light backgrounds with gradients, smooth animations, and premium visual appeal, including scroll-triggered animations (`react-intersection-observer`), subtle shadows, and glassmorphism effects.
- **Component Design**: Modular, reusable UI components with a focus on consistency, responsiveness, and accessibility (ARIA labels, semantic HTML). Key components like Hero, CoreFeatures, Header, VideoSection, and LogoMarquee have been designed with modern aesthetics and advanced effects.

## Backend Architecture
- **Server**: Express.js with TypeScript for API endpoints.
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations, hosted on Neon Database (serverless PostgreSQL).
- **Authentication**: User management with username/password authentication schema.
- **Data Management**: Drizzle ORM with Zod validation for schema definitions and Drizzle Kit for migration system.
- **Development**: In-memory storage for development via `MemStorage` class.

## Performance Optimizations
- Code splitting and lazy loading for faster initial load times.
- Optimized font loading and SVG usage for minimal HTTP requests.
- Utility-first CSS (Tailwind) for better performance.
- Animations are lightweight and primarily CSS-based.

## Feature Specifications
- **Free Trial Request Page**: `/free-trial` and `/contact` pages feature a form (Name, Email, Phone) with mandatory phone validation (starts with +, 10-15 digits). Submissions are saved to Google Sheets and trigger email notifications. Success messages include a WhatsApp button.
- **Google Tag Manager**: Integrated GTM-MR43ZXK5 for analytics and tracking.
- **CTA Buttons**: Unified navigation across the site:
  - Free Trial buttons (Hero, Header, About, Pricing, FinalCTA, Case Studies) → `/free-trial`
  - Contact Us buttons (Pricing FAQ, Pricing bottom) → `/contact`
  - Login buttons (How It Works page) → `https://app.sondos-ai.com/login`
- **Footer**: Redesigned with contact information, social media links, quick access links, and a scroll-to-top button.
- **WhatsApp Integration**: WhatsApp number updated to +966 53 933 2954 for calls and +966 11 510 2700 for the chatbot, used in various components and success messages.
- **Brand Update**: All references changed from "Sondos" to "Sondos AI" site-wide.
- **Integrations Page**: Extended with 120+ integration logos across multiple categories (AI, BI, Forms, HR, Dev Tools, Communication, Commerce, Marketing, Productivity, Payment, Sales/CRM, Customer Support, General).
- **Navigation**: Header navigation reordered, footer links updated to use Wouter's Link component with automatic scroll-to-top.
- **Partner Logos**: Infinite scroll marquee animation for partner logos.

# External Dependencies

## Core Technologies
- **React 18**: Frontend UI library.
- **Vite**: Build tool and development server.
- **TypeScript**: Superset of JavaScript for type safety.
- **Express.js**: Backend web application framework.

## UI & Styling
- **TailwindCSS**: Utility-first CSS framework.
- **Radix UI**: Accessible UI primitives.
- **Lucide React**: Icon library.
- **Shadcn/ui**: Component library built on Radix UI and Tailwind CSS.
- **class-variance-authority**, **clsx**: Utilities for styling.

## Data & Backend
- **Drizzle ORM**: TypeScript ORM for PostgreSQL.
- **Neon Database Serverless**: Cloud PostgreSQL service.
- **Drizzle Zod**: Integration for schema validation.
- **TanStack Query**: Data fetching and server state management.
- **React Hook Form**: Form management.
- **@hookform/resolvers**: Validation resolvers for forms.

## Utilities & Development
- **Wouter**: Lightweight routing library.
- **date-fns**: Date utility library.
- **nanoid**: Unique ID generator.
- **Google Fonts**: For typography.
- **esbuild**: JavaScript bundler for production.
- **PostCSS**: CSS post-processor.
- **tsx**: TypeScript execution for development.
- **Zod**: Runtime type validation.
- **Google Tag Manager**: For analytics and tracking.
- **Google Sheets / Apps Script**: For free trial form submissions.