import Hero from '@/components/Hero'
import CoreFeatures from '@/components/CoreFeatures'
import VideoSection from '@/components/VideoSection'
import PartnerLogos from '@/components/PartnerLogos'
import WhyVoiceAI from '@/components/WhyVoiceAI'
import ResultsSection from '@/components/ResultsSection'
import TargetAudience from '@/components/TargetAudience'
import TrustSecurity from '@/components/TrustSecurity'
import SmartDashboard from '@/components/SmartDashboard'
import NaturalVoice from '@/components/NaturalVoice'
import FinalCTA from '@/components/FinalCTA'
import NewTestimonials from '@/components/NewTestimonials'
import WhatsAppButton from '@/components/WhatsAppButton'
import SEOHead from '@/components/SEOHead'

export default function Home() {
  return (
    <>
      <SEOHead page="home" />
      
      {/* Hero Section - مكالمات ذكاء اصطناعي تزيد مبيعاتك */}
      <Hero />

      {/* Partner Logos - تعتمد علينا الأنظمة المتقدمة */}
      <PartnerLogos />

      {/* What Our System Offers - ماذا يقدم نظامنا؟ */}
      <CoreFeatures />

      {/* Video Preview Section */}
      <VideoSection />

      {/* Why Voice AI Matters - لماذا الذكاء الصوتي مهم اليوم؟ */}
      <WhyVoiceAI />

      {/* Results - النتيجة */}
      <ResultsSection />

      {/* Target Audience - لمن هذا النظام؟ */}
      <TargetAudience />

      {/* Trust & Security - الثقة والأمان */}
      <TrustSecurity />

      {/* Smart Dashboard - لوحة تحكم ذكية */}
      <SmartDashboard />

      {/* Natural Voice - صوت طبيعي 100% */}
      <NaturalVoice />

      {/* Testimonials */}
      <NewTestimonials />

      {/* Final CTA - ابدأ الآن */}
      <FinalCTA />

      {/* WhatsApp Floating Button */}
      <WhatsAppButton />
    </>
  )
}
