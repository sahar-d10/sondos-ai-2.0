import Hero from '@/components/Hero'
import CoreFeatures from '@/components/CoreFeatures'
import VideoSection from '@/components/VideoSection'
import PartnerLogos from '@/components/PartnerLogos'
import WhyChooseSondos from '@/components/WhyChooseSondos'
import UseCases from '@/components/UseCases'
import HowItWorks from '@/components/HowItWorks'
import FinalCTA from '@/components/FinalCTA'
import NewTestimonials from '@/components/NewTestimonials'
import WhatsAppButton from '@/components/WhatsAppButton'
import SEOHead from '@/components/SEOHead'

export default function Home() {
  return (
    <>
      <SEOHead page="home" />
      
      {/* Hero Section - مستقبل خدمة العملاء يبدأ هنا */}
      <Hero />

      {/* Video Preview Section */}
      <VideoSection />

      {/* Partner Logos - تعتمد علينا الأنظمة المتقدمة */}
      <PartnerLogos />

      {/* What We Offer - ماذا نقدم؟ */}
      <CoreFeatures />

      {/* Why Choose Sondos-AI - لماذا تختار Sondos-AI؟ */}
      <WhyChooseSondos />

      {/* Use Cases - حالات الاستخدام */}
      <UseCases />

      {/* How It Works - كيف يعمل النظام؟ */}
      <HowItWorks />

      {/* Testimonials */}
      <NewTestimonials />

      {/* Final CTA - ابدأ الآن */}
      <FinalCTA />

      {/* WhatsApp Floating Button */}
      <WhatsAppButton />
    </>
  )
}
