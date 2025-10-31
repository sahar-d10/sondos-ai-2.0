import { lazy, Suspense } from 'react'
import Hero from '@/components/Hero'
import WhatIsSondos from '@/components/WhatIsSondos'
import CoreFeatures from '@/components/CoreFeatures'
import NewUseCases from '@/components/NewUseCases'
import WhySondos from '@/components/WhySondos'
import CTASection from '@/components/CTASection'
import AboutTrust from '@/components/AboutTrust'
import NewTestimonials from '@/components/NewTestimonials'
import BlogTeaser from '@/components/BlogTeaser'
import WhatsAppButton from '@/components/WhatsAppButton'
import SEOHead from '@/components/SEOHead'

// Lazy load components below the fold for better performance
const StatsSection = lazy(() => import('@/components/StatsSection'))
const Faq = lazy(() => import('@/components/Faq'))

import LoadingSkeleton from '@/components/LoadingSkeleton'
import { useLanguage } from '@/hooks/useLanguage'
import { messages } from '@/lib/messages'

export default function Home() {
  const { locale } = useLanguage()
  const t = messages[locale as keyof typeof messages] || messages.en


  return (
    <>
      <SEOHead page="home" />
      
      {/* Hero Section */}
      <Hero />

      {/* Social Proof (Stats) */}
      <Suspense fallback={<LoadingSkeleton type='section' />}>
        <StatsSection />
      </Suspense>

      {/* What is Sondos */}
      <WhatIsSondos />

      {/* Core Features */}
      <CoreFeatures />

      {/* Use Cases / Sectors */}
      <NewUseCases />

      {/* Why Sondos */}
      <WhySondos />

      {/* CTA Section */}
      <CTASection />

      {/* About / Trust */}
      <AboutTrust />

      {/* Testimonials */}
      <NewTestimonials />

      {/* Blog Teaser */}
      <BlogTeaser />

      {/* FAQ */}
      <Suspense fallback={<LoadingSkeleton type='section' />}>
        <Faq />
      </Suspense>

      {/* WhatsApp Floating Button */}
      <WhatsAppButton />
    </>
  )
}
