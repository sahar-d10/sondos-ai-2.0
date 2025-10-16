import { lazy, Suspense } from 'react'
import Hero from '@/components/Hero'
import ProblemsSection from '@/components/ProblemsSection'
import SolutionSection from '@/components/SolutionSection'
import HowItWorksSection from '@/components/HowItWorksSection'
import SEOHead from '@/components/SEOHead'
import { trackEvent } from '@/lib/analytics-helpers'

// Lazy load components below the fold for better performance
const StatsSection = lazy(() => import('@/components/StatsSection'))
const TestimonialsSection = lazy(() => import('@/components/TestimonialsSection'))
const FeatureRow = lazy(() => import('@/components/FeatureRow'))
const UseCases = lazy(() => import('@/components/UseCases'))
const EnhancedPricingSection = lazy(() => import('@/components/EnhancedPricingSection'))
const Integrations = lazy(() => import('@/components/Integrations'))
const Faq = lazy(() => import('@/components/Faq'))

import Container from '@/components/Container'
import Section from '@/components/Section'
import LoadingSkeleton from '@/components/LoadingSkeleton'
import { useLanguage } from '@/hooks/useLanguage'
import { messages } from '@/lib/messages'

export default function Home() {
  const { locale } = useLanguage()
  const t = messages[locale as keyof typeof messages] || messages.en


  return (
    <>
      <SEOHead page="home" />
      {/* Hero */}
      <Hero />

      {/* Social Proof (Stats) */}
      <Suspense fallback={<LoadingSkeleton type='section' />}>
        <StatsSection />
      </Suspense>

      {/* Problems → Solution */}
      <ProblemsSection />
      <SolutionSection />

      {/* Features Grid */}
      <FeatureRow />

      {/* How it works */}
      <HowItWorksSection />


      {/* Use cases */}
      <UseCases />

      {/* Integrations */}
      <Suspense fallback={<LoadingSkeleton type='section' />}>
        <Integrations />
      </Suspense>

      {/* Testimonials */}
      <Suspense fallback={<LoadingSkeleton type='testimonial' />}>
        <TestimonialsSection />
      </Suspense>

      {/* Pricing */}
      <Suspense fallback={<LoadingSkeleton type='pricing' />}>
        <EnhancedPricingSection />
      </Suspense>

      {/* FAQ */}
      <Suspense fallback={<LoadingSkeleton type='section' />}>
        <Faq />
      </Suspense>
    </>
  )
}
