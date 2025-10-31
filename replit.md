# Overview

This is a multi-page AI voice agent SaaS application built with React, TypeScript, and Vite. The application provides AI-powered phone call automation services for businesses, allowing them to handle customer support, appointment booking, lead qualification, and sales calls through intelligent voice agents. The platform features a modern web interface with multi-language support (8 languages including RTL for Arabic), comprehensive pricing plans, industry-specific solutions, and a white-label offering for partners.

# Recent Changes

## Homepage Redesign (October 31, 2025)

The homepage has been completely redesigned with a sales-focused approach emphasizing AI voice calls for sales and bookings. The new content structure includes:

### New Homepage Sections:
1. **Hero Section** - Updated with sales-focused headline: "مكالمات ذكاء اصطناعي تزيد مبيعاتك… بدون موظفين وبتكلفة أقل"
2. **What Our System Offers** (🎧 ماذا يقدم نظامنا؟) - 5 key features: instant calling, appointment booking, reminders, customer reactivation, and analytics
3. **Why Voice AI Matters** (💡 لماذا الذكاء الصوتي مهم اليوم؟) - Customer behavior insights
4. **Results Section** (🚀 النتيجة) - Showcases more bookings, customers, and revenue
5. **Target Audience** (👥 لمن هذا النظام؟) - Lists 6 business types: medical clinics, salons, gyms, real estate, home services, schools
6. **Trust & Security** (🛡️ الثقة والأمان) - Highlights data protection and privacy
7. **Smart Dashboard** (📈 لوحة تحكم ذكية) - Analytics and reporting features
8. **Natural Voice** (🎤 صوت طبيعي 100%) - Emphasizes conversational AI quality
9. **Final CTA** (🔥 ابدأ الآن) - Strong call-to-action with gradient background

### New Components Created:
- `client/src/components/WhyVoiceAI.tsx` - Why voice AI matters section
- `client/src/components/ResultsSection.tsx` - Results showcase with icons
- `client/src/components/TargetAudience.tsx` - Target business types
- `client/src/components/TrustSecurity.tsx` - Security and trust features
- `client/src/components/SmartDashboard.tsx` - Dashboard capabilities
- `client/src/components/NaturalVoice.tsx` - Natural voice AI features
- `client/src/components/FinalCTA.tsx` - Final call-to-action section

### Updated Components:
- `client/src/components/Hero.tsx` - New sales-focused headline and CTA buttons
- `client/src/components/CoreFeatures.tsx` - Updated to 5 system features instead of general features
- `client/src/pages/Home.tsx` - Restructured to use all new sections

All components maintain the established design patterns with RTL support, responsive layouts, gradient backgrounds, Lucide React icons, and hover animations.

## Services Page Update (October 31, 2025)

Renamed "القطاعات" (Sectors) to "خدماتنا" (Our Services) across:
- Navigation menu
- Industries/Services page
- All translation files

## About Us Page Redesign (October 31, 2025)

The About Us page has been completely redesigned with sales-focused messaging that emphasizes AI voice agents as 24/7 employees. The new content structure includes:

### New About Us Structure:
1. **Hero Section** - "من نحن — Sondos AI" with powerful value proposition: "نجعل كل شركة عندها موظف مبيعات يعمل 24/7 — بدون راتب"
2. **Beliefs Section** (نؤمن أن:) - 4 core beliefs about customer communication and AI automation
3. **FAQ Section** (❓ الأسئلة الشائعة) - 5 common questions with detailed answers
4. **Features Section** (⚙️ المزايا) - 8 key platform features in grid layout
5. **Use Cases Section** (🏆 الاستخدامات) - 7 business types that benefit from the platform
6. **CTA Section** - Strong call-to-action "خل الذكاء يصير موظفك الأفضل 🔥" with benefits showcase

### Content Highlights:
- Sales-focused messaging: "يتصل — يقنع — يحجز — يتابع… تلقائيًا"
- Technical + business expertise positioning
- Emphasis on 24/7 availability without salaries
- Natural voice AI that understands dialects
- Direct benefits: increase bookings, recover customers, save time

All sections maintain consistent design with gradient backgrounds, icon integration, RTL support, and modern card layouts using Lucide React icons.

## Pricing Page Redesign (October 31, 2025)

The Pricing page has been completely redesigned with simplified, sales-focused Arabic content. The new structure includes:

### New Pricing Page Structure:
1. **Hero Section** - "صفحة الأسعار" with headline: "خطط تناسب كل مرحلة — وهدفها واحد: تنمية مبيعاتك 🚀" and subtitle "جرّب مجانًا — بدون بطاقة بنكية"
2. **Three Pricing Plans**:
   - **خطة البداية** (⭐ Starter Plan) - 300 monthly calls, 120 SAR/month, "ابدأ التجربة مجانًا" button
   - **خطة النمو** (🔥 Growth Plan - Most Popular) - 1,000 monthly calls, 390 SAR/month, "ابدأ الآن" button
   - **خطة المؤسسات** (🏢 Enterprise Plan) - Unlimited calls, custom pricing, "احجز استشارة" button
3. **All Plans Include** (✅ كل الخطط تشمل) - 4 features: Arabic voice AI, advanced reports, technical support, free updates
4. **Final CTA Section** - Strong call-to-action "جاهز للبدء؟ 🚀" with free trial emphasis

### Content Highlights:
- Simplified from complex 4-plan structure to 3 focused plans
- Clear pricing: 120 SAR, 390 SAR, and custom pricing
- Emphasis on call volume (300, 1,000, unlimited)
- Arabic-first messaging with RTL support
- Removed complex comparison tables and stats for cleaner, sales-focused approach

The page maintains the established design patterns with gradient backgrounds, card layouts, Lucide React icons, and full mobile responsiveness. Enterprise plan button links to WhatsApp for consultation.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture

- **React 18** with TypeScript for type safety and modern component development
- **Vite** as the build tool for fast development and optimized production builds
- **Wouter** for client-side routing instead of React Router for lightweight navigation
- **TailwindCSS** with custom design system using CSS variables for theming
- **Shadcn/ui** components with Radix UI primitives for accessible, customizable UI components
- **TanStack Query** (React Query) for server state management and API caching

## Styling and Design System

- Custom color palette with primary red (#ff453e) and secondary purple themes
- CSS variables for consistent theming across light/dark modes
- Responsive design with mobile-first approach using Tailwind's grid and flexbox utilities
- Custom shadows, gradients, and blur effects for modern visual appeal
- SVG-based icons and illustrations instead of external images for performance

## Internationalization (i18n)

- Multi-language support for 8 locales: English, Arabic, Spanish, French, German, Turkish, Chinese, Portuguese
- Custom i18n implementation with locale detection and storage in localStorage
- RTL (Right-to-Left) support specifically for Arabic language
- Dynamic font loading with Google Fonts for different language families

## Component Architecture

- Modular component structure with separation of concerns
- Reusable UI components (Button, Badge, Container, Section) for consistency
- Feature-specific components (Hero, DemoCallForm, PricingTable, etc.)
- Custom hooks for language management and mobile detection
- Layout component for consistent header/footer structure

## State Management

- React hooks (useState, useEffect) for local component state
- Custom useLanguage hook for global language state with localStorage persistence
- TanStack Query for server state and API response caching
- Toast notifications using custom toast hook and Radix UI primitives

## Backend Architecture

- **Express.js** server with TypeScript for API endpoints
- **Drizzle ORM** with PostgreSQL dialect for database operations
- **Neon Database** serverless PostgreSQL for cloud database hosting
- Modular route handling with separation of concerns
- In-memory storage implementation for development (MemStorage class)

## Database Design

- User management with username/password authentication schema
- PostgreSQL with UUID primary keys for scalability
- Drizzle schema definitions with Zod validation for type safety
- Migration system using Drizzle Kit for database version control

## Development Workflow

- Hot module replacement (HMR) with Vite for fast development
- TypeScript strict mode for enhanced type checking
- ESM (ES Modules) throughout the application for modern JavaScript
- Path aliases for clean imports (@/, @shared/, @assets/)

## Performance Optimizations

- Code splitting with dynamic imports for better initial load times
- Lazy loading of non-critical components
- Optimized font loading with preconnect hints
- SVG sprites and inline SVGs for minimal HTTP requests
- CSS-in-JS avoided in favor of utility-first CSS for better performance

# External Dependencies

## Core Framework Dependencies

- **React 18** - Frontend framework for component-based UI development
- **Vite** - Build tool and development server for fast builds and HMR
- **TypeScript** - Static type checking for enhanced developer experience
- **Express.js** - Node.js web framework for API server

## UI and Styling

- **TailwindCSS** - Utility-first CSS framework for rapid UI development
- **Radix UI** - Unstyled, accessible UI primitives (@radix-ui/react-\*)
- **Lucide React** - Modern icon library with consistent SVG icons
- **class-variance-authority** - Utility for creating variant-based component APIs
- **clsx** - Utility for constructing className strings conditionally

## Database and ORM

- **Drizzle ORM** - TypeScript ORM for PostgreSQL with excellent type safety
- **Neon Database Serverless** - Cloud-native PostgreSQL database (@neondatabase/serverless)
- **Drizzle Zod** - Schema validation integration between Drizzle and Zod
- **connect-pg-simple** - PostgreSQL session store for Express sessions

## State Management and API

- **TanStack React Query** - Server state management and data fetching
- **React Hook Form** - Performant forms with minimal re-renders
- **@hookform/resolvers** - Validation resolvers for React Hook Form

## Development Tools

- **Wouter** - Minimalist routing library for React applications
- **date-fns** - Modern date utility library for JavaScript
- **nanoid** - Tiny, secure URL-friendly unique string ID generator

## Fonts and Typography

- **Google Fonts** - Inter for Latin scripts, Cairo/Tajawal for Arabic text
- Custom font loading optimization with preconnect and display=swap

## Build and Deployment

- **esbuild** - Fast JavaScript bundler for production server builds
- **PostCSS** - CSS processing with autoprefixer for vendor prefixes
- **tsx** - TypeScript execution for development server

## Quality and Performance

- **Zod** - Runtime type validation for API responses and forms
- **@jridgewell/trace-mapping** - Source map utilities for debugging
- Service worker ready for offline functionality (PWA capabilities)
