# Overview

This project is a multi-page AI voice agent SaaS application built with React, TypeScript, and Vite. It provides AI-powered phone call automation for businesses, handling customer support, appointment booking, lead qualification, and sales calls. The platform features a modern web interface with multi-language support (8 languages including RTL for Arabic), comprehensive pricing plans, industry-specific solutions, and a white-label offering. The core business vision is to empower companies with 24/7 AI sales and support agents, significantly increasing sales and customer engagement while reducing operational costs.

# Recent Changes (November 7, 2025)

- **Free Trial Request Page** (November 11, 2025): ✅ FULLY WORKING - Complete /free-trial flow with Google Sheets backend:
  - **New Page**: `/free-trial` with form (Name, Email, Phone fields)
  - **Form Fields**: Name, Email, Phone - all required with validation
  - **Phone Validation**: ✅ MANDATORY - Phone number MUST start with + (example: +966501234567)
    - Accepts spaces for better readability (e.g., +966 56 610 0095)
    - Automatically removes spaces before validation and submission
    - JavaScript validation: Checks if number starts with + and has 10-15 digits
    - Error messages in Arabic/English if validation fails
    - Helper text below field showing example format
  - **Google Sheets Integration**: ✅ TESTED & WORKING - Saves submissions to Google Sheets via Apps Script
  - **Google Sheet ID**: `1_qNaz1SpsK3ILb6dqZrzWd1hka_6jUxddwklD-0eP80`
  - **Sheet Name**: `Sondos AI - Free Trial Requests`
  - **Sheet Columns**: Timestamp, Name, Email, Phone
  - **Apps Script Web App URL**: `https://script.google.com/macros/s/AKfycbxm1GkaEb2qH8mxb2Q0JxPPM6fL8rb4wp04nlNCyqw1XWRtYzbJqdhMiz5LVAeRABhG/exec`
  - **Email Notifications**: ✅ WORKING - Sends email to rania.t@d10.sa with all submission details including email address
  - **Success Flow**: Shows custom success message "وكيلنا الافتراضي سيتصل بك الآن خليك متاح على الرقم اللي أرسلته" with WhatsApp button (+966 53 933 2954) that opens WhatsApp directly
  - **Homepage Integration**: "ابدأ تجربتك المجانية" button opens /free-trial page in new tab
  - **Mobile & Desktop Responsive**: Clean design with gradient styling matching brand colors
  - **Documentation**: Complete setup guides in UPDATE_EMAIL_FIELD.md, PHONE_VALIDATION_ADDED.md, PHONE_SPACES_FIX.md, WHATSAPP_BUTTON_ADDED.md, and FREE_TRIAL_SETUP_COMPLETE.md
  - **Status**: 100% operational with phone validation - ready for production use

- **Google Tag Manager Integration** (November 10, 2025): Integrated Google Tag Manager (GTM-MR43ZXK5) for analytics and tracking:
  - Added GTM script in `<head>` section for full tracking capabilities
  - Added GTM noscript iframe in `<body>` for fallback tracking
  - Enables comprehensive event tracking, conversion tracking, and analytics across the entire website
  - GTM ID: GTM-MR43ZXK5

- **Free Trial CTA Buttons** (November 11, 2025): All CTA buttons now open the `/free-trial` page:
  - **CTA Buttons Updated**:
    - Hero section: "ابدأ تجربتك المجانية" (Start Your Free Trial) - opens `/free-trial` in new tab
    - Hero section: "احجز عرض تجريبي" (Book a Demo) - opens `/free-trial` in new tab
    - Header: "جرب مجاناً" (Try Free Demo) - opens `/free-trial` in new tab
    - About page: "ابدأ تجربتك الآن" (Start Your Trial Now) - opens `/free-trial` in new tab
    - Final CTA section: "جرّب مجانًا" (Try for Free) - opens `/free-trial` in new tab
  - **Technical Implementation**:
    - All buttons use `<a>` tags with `target="_blank"` and `rel="noopener noreferrer"`
    - Analytics tracking preserved on all CTA buttons
    - Consistent user experience across all entry points

- **Footer Redesigned**: Completely redesigned footer with modern aesthetics:
  - Removed newsletter subscription section
  - Added "Contact Us" link prominently
  - Contact information (Email, Phone, WhatsApp) aligned to the right with RTL support
  - Scroll-to-top button centered at bottom of footer (no longer fixed position)
  - Improved social media icons with hover effects
  - Better organized footer sections with clean borders
  - Added smooth transitions and hover animations
  - Gradient background (gray-900 to gray-950)
  - Responsive design for all screen sizes with no overlapping elements
  - Quick access to all important pages and legal documents

- **Contact Us Page**: Comprehensive "/contact" page with integrated free trial form:
  - **Contact Form**: Same form as /free-trial (Name, Email, Phone) with Google Sheets integration
  - **Form Validation**: Phone number must start with + and contain 10-15 digits
  - **Success Message**: "وكيلنا الافتراضي سيتصل بك الآن خليك متاح على الرقم اللي أرسلته"
  - **WhatsApp Integration**: Success page shows WhatsApp button (+966 53 933 2954)
  - **Contact Information**: Email (info@sondos-ai.com), Phone (+966 53 933 2954), Location (Saudi Arabia)
  - **FAQ Section**: 4 common questions about Arabic dialects, employee replacement, equipment needs, and company training
  - **Response Time**: 24-hour response guarantee displayed
  - **Full RTL/LTR Support**: Works in both Arabic and English
  - Added to footer navigation under "Product" section
  
- **WhatsApp Number Updated**: Changed from +966 11 510 2700 to +966 53 933 2954
  - Updated WhatsAppButton component
  - Applied across all pages

- **Header Navigation Reordered**: Moved "About" (من نحن) to first position before "Our Services" (خدماتنا)

- **Brand Name Update**: Changed all references from "Sondos" to "Sondos AI" across the entire website including:
  - Logo component (header and footer)
  - SEO metadata and schema markup
  - Page titles and descriptions
  - Component text content
  - Training academy references
  - All user-facing text

- **Integrations Page - Extended Logo Collection**: Added 120+ integration logos across all categories:
  - **Artificial Intelligence**: OpenAI, Anthropic, Google Gemini, Hugging Face, Cohere, Stability AI
  - **Business Intelligence**: Tableau, Power BI, Looker, Metabase, dbt, Grafana, Google Analytics, Mixpanel, Amplitude, Segment
  - **Forms and Surveys**: Typeform, Google Forms, SurveyMonkey, Jotform, Formstack
  - **Human Resources**: BambooHR, Workday, Gusto, Rippling, Greenhouse
  - **Developer Tools**: GitHub, GitLab, Vercel, Netlify, Heroku, AWS, Google Cloud, Azure, Docker, Postman, Supabase, n8n, Make, Bubble, Figma
  - **Communication**: Discord, Microsoft Teams, Slack, Zoom, Telegram, WhatsApp, Twilio
  - **Commerce**: BigCommerce, Magento, Shopify, WooCommerce, Etsy, Amazon, eBay
  - **Marketing**: Facebook Ads, Instagram, TikTok, Twitter/X, Pinterest, Mailchimp, Klaviyo, SendGrid, Constant Contact, ConvertKit, AWeber, Buffer, Hootsuite, Later, Canva
  - **Productivity**: ClickUp, Basecamp, Evernote, Monday.com, Asana, Trello, Jira, Airtable, Notion, Calendly, Cal.com, Miro, Smartsheet, Wrike, Teamwork
  - **Payment Processing**: Square, Adyen, Braintree, Stripe, PayPal
  - **Sales and CRM**: Salesforce, HubSpot, Pipedrive, Zoho CRM, Monday CRM, Copper, ActiveCampaign
  - **Customer Support**: Zendesk, Intercom, Freshdesk
  - **General**: ZeroBounce, Zapier, IFTTT, Integromat, Pabbly
  - **Core**: Cloudflare, DigitalOcean, Linode, Firebase, Twilio
  - All categories now have comprehensive logo coverage with proper brand colors and authentic icons
- **WhatsApp Chatbot Button**: Updated to number +966 11 510 2700. Button appears on all pages via Layout component, remains fixed on screen at all scroll positions (z-index: 50, bottom-6 right-6).
- **Scroll to Top Button**: Repositioned from `bottom-6` to `bottom-24` to prevent overlap with WhatsApp button. Both buttons now properly separated.
- **Footer Navigation Links**: All footer links now use wouter's Link component for instant navigation with automatic scroll-to-top behavior. Added aria-labels for accessibility. Routes configured:
  - خدماتنا (Our Services) → /industries
  - الأسعار (Pricing) → /pricing  
  - التكاملات (Integrations) → /integrations
  - الموارد (Resources) → /resources
  - المدونة (Blog) → /blog
  - الحالات (Cases) → /case-studies
  - ابدأ الآن (Get Started) → external link to app login
  - سياسة الخصوصية (Privacy Policy) → /privacy
  - شروط الخدمة (Terms) → /terms
- **Automatic Scroll-to-Top**: Implemented ScrollToTop component that automatically scrolls to top on every route change, ensuring users always see new page content without manual scrolling. Works across all devices (desktop, tablet, mobile).
- **Footer Social Media Links**: Updated to Twitter/X (@call_sondos), LinkedIn, TikTok (@sondos__ai), Instagram (@sondos__ai). Removed Snapchat. Updated phone number to +966 11 520 5416.
- **Partner Logos Marquee**: Implemented smooth infinite scroll animation with colorful brand logos (3x duplication for seamless loop), 30s animation, pause on hover, and fade edges.
- **External Links**: All external links now open immediately with proper `window.open()` settings (noopener, noreferrer).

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
- **Design System**: Modern aesthetic with a clean design using Sondos brand colors (blue #3d2daa, purple #6e59cf, red #ff443b), light backgrounds with gradients, smooth animations, and premium visual appeal. This includes modern gradients, enhanced scroll-triggered animations (`react-intersection-observer`), subtle shadows, and glassmorphism effects.
- **Component Design**: Modular, reusable UI components with a focus on consistency, responsiveness, and accessibility (ARIA labels, semantic HTML). Key components like Hero, CoreFeatures, Header, and VideoSection have been redesigned with modern aesthetics, gradient backgrounds, and advanced hover effects.
- **Video Section**: Responsive video preview section (`VideoSection.tsx`) positioned between CoreFeatures and WhyVoiceAI sections, featuring autoplay muted loop (with object-fit: contain to show full content), smooth fade-in animation on scroll, rounded corners, and soft shadows.
- **Partner Logos Section**: Trust section below hero with text "تعتمد علينا الأنظمة المتقدمة" (Trusted by advanced systems) displaying real integration partner logos (Google Drive, Dropbox, HubSpot, Intercom, Asana, Airtable, Slack, Salesforce, Zendesk, Stripe) in a clean horizontal responsive layout with grayscale effect and fade-in animation (`LogoMarquee.tsx`).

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
- Animations are lightweight and primarily CSS-based, triggered by `react-intersection-observer`.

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