import React, { useState } from 'react'
import { useInView } from 'react-intersection-observer'
import Container from './Container'
import Section from './Section'
import Button from './Button'
import LogoMarquee from './LogoMarquee'
import { useLanguage } from '@/hooks/useLanguage'
import { messages } from '@/lib/messages'
import { trackDemoRequest, trackEvent } from '@/lib/analytics-helpers'
import { Play, Sparkles, TrendingUp, Users, CheckCircle2 } from 'lucide-react'

export default function Hero() {
  const { locale } = useLanguage()
  const t = messages[locale as keyof typeof messages] || messages.en

  const [showWidget, setShowWidget] = useState(false)
  const [widgetUrl, setWidgetUrl] = useState('')

  // Scroll animation hooks
  const { ref: heroRef, inView: heroInView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  })

  const { ref: ctaRef, inView: ctaInView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  })

  return (
    <Section 
      className='relative flex items-center overflow-hidden pt-20 pb-12 lg:pb-16'
      aria-labelledby="hero-title"
      role="banner"
    >
      {/* Modern Gradient Mesh Background */}
      <div 
        className='pointer-events-none absolute inset-0 overflow-hidden'
        aria-hidden="true"
      >
        {/* Mesh gradient background */}
        <div
          className='absolute inset-0 opacity-60'
          style={{
            background: `
              radial-gradient(at 40% 20%, #eef2ff 0px, transparent 50%),
              radial-gradient(at 80% 0%, #f3ecff 0px, transparent 50%),
              radial-gradient(at 0% 50%, #ffe9e7 0px, transparent 50%),
              radial-gradient(at 80% 50%, #f3ecff 0px, transparent 50%),
              radial-gradient(at 0% 100%, #eef2ff 0px, transparent 50%)
            `,
          }}
        />
        
        {/* Animated gradient blobs */}
        <div
          className='absolute -left-20 top-10 h-96 w-96 rounded-full blur-3xl animate-pulse'
          style={{
            background: 'radial-gradient(circle, rgba(61,45,170,0.15) 0%, transparent 70%)',
          }}
        />
        <div
          className='absolute -right-32 top-1/3 h-80 w-80 rounded-full blur-3xl animate-pulse'
          style={{
            background: 'radial-gradient(circle, rgba(110,89,207,0.12) 0%, transparent 70%)',
            animationDelay: '1s',
          }}
        />
        <div
          className='absolute bottom-1/4 left-1/4 h-72 w-72 rounded-full blur-3xl animate-pulse'
          style={{
            background: 'radial-gradient(circle, rgba(255,68,59,0.12) 0%, transparent 70%)',
            animationDelay: '2s',
          }}
        />
      </div>

      <Container>
        <div className='text-center relative z-10'>
          {/* Main headline with scroll animation */}
          <div 
            ref={heroRef}
            className={`space-y-6 sm:space-y-8 max-w-5xl mx-auto transition-all duration-1000 ${
              heroInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            {/* Badge - New */}
            <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#eef2ff] to-[#f3ecff] border border-[#3d2daa]/20 mb-4 transition-all duration-700 delay-100 ${
              heroInView ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
            }`}>
              <Sparkles className='h-4 w-4 text-[#3d2daa]' />
              <span className='text-sm font-medium bg-gradient-to-r from-[#3d2daa] to-[#ff443b] bg-clip-text text-transparent'>
                {locale === 'ar' ? 'تقنية الذكاء الاصطناعي الجديدة' : 'Powered by AI Technology'}
              </span>
            </div>

            <h1
              id="hero-title"
              className='text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight tracking-tight'
              role="heading"
              aria-level={1}
              style={{
                color: '#1E293B',
                lineHeight: '1.2',
              }}
            >
              <span className='block mb-3 bg-gradient-to-r from-[#3d2daa] via-[#6e59cf] to-[#ff443b] bg-clip-text text-transparent'>
                {locale === 'ar' ? 'مكالمات ذكاء اصطناعي' : 'AI-Powered Voice Calls'}
              </span>
              <span className='block text-[#2C3E50]'>
                {locale === 'ar' ? 'تزيد مبيعاتك… بدون موظفين' : 'That Boost Your Sales'}
              </span>
            </h1>

            {/* Description */}
            <p className='text-lg sm:text-xl lg:text-2xl text-[#475569] max-w-3xl mx-auto leading-relaxed font-normal'>
              {locale === 'ar'
                ? 'نظام اتصال ذكي يتصل بعملائك، يتحدث بصوت طبيعي، يفهم نية العميل، ويحوّلهم لحجوزات ومبيعات — تلقائيًا.'
                : 'An intelligent calling system that calls your customers, speaks naturally, understands customer intent, and converts them to bookings and sales — automatically.'}
            </p>

            {/* Key Benefits - Quick highlights */}
            <div className='flex flex-wrap justify-center gap-4 sm:gap-6 pt-4'>
              {[
                { icon: CheckCircle2, text: locale === 'ar' ? '100% صوت طبيعي' : '100% Natural Voice' },
                { icon: TrendingUp, text: locale === 'ar' ? 'يزيد المبيعات' : 'Increases Sales' },
                { icon: Users, text: locale === 'ar' ? 'متاح 24/7' : 'Available 24/7' },
              ].map((benefit, index) => (
                <div 
                  key={index}
                  className={`flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border border-gray-100 transition-all duration-700 ${
                    heroInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                  }`}
                  style={{ transitionDelay: `${200 + index * 100}ms` }}
                >
                  <benefit.icon className='h-5 w-5 text-[#3d2daa]' />
                  <span className='text-sm font-medium text-[#1E293B]'>{benefit.text}</span>
                </div>
              ))}
            </div>

            {/* Widget */}
            {showWidget && (
              <div className='mt-8 max-w-4xl mx-auto animate-fade-in-up'>
                <div className='flex justify-end mb-4'>
                  <Button
                    onClick={() => setShowWidget(false)}
                    variant="secondary"
                    size="sm"
                  >
                    {locale === 'ar' ? 'إغلاق' : 'Close'}
                  </Button>
                </div>
                <iframe
                  src={widgetUrl}
                  className='w-full h-[600px] border-0 rounded-2xl shadow-2xl'
                  title="Sondos AI Widget"
                  allow="fullscreen; microphone; camera; autoplay; encrypted-media"
                />
              </div>
            )}

            {/* CTA Buttons */}
            <div 
              ref={ctaRef}
              className={`flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center pt-6 transition-all duration-1000 ${
                ctaInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <Button
                variant="primary"
                size="lg"
                className='group relative overflow-hidden bg-gradient-to-r from-[#3d2daa] to-[#ff443b] hover:shadow-lg hover:shadow-[#3d2daa]/30 transition-all duration-300 hover:-translate-y-1 text-white font-semibold px-8 py-4 rounded-xl'
                onClick={() => {
                  trackDemoRequest()
                  trackEvent('cta_clicked', 'engagement', 'app_signup')
                  setWidgetUrl('https://app.sondos-ai.com/widget/index.html?assistant_id=11466cb8-a726-4a5e-bd20-fa7b30bbd09e')
                  setShowWidget(true)
                }}
                aria-label={locale === 'ar' ? 'جرّب مجانًا' : 'Try it for free'}
              >
                <div className='flex items-center gap-2 relative z-10'>
                  <Play className='h-5 w-5 group-hover:scale-110 transition-transform' aria-hidden="true" />
                  <span>{locale === 'ar' ? 'جرّبه مجانًا' : 'Try it for Free'}</span>
                </div>
                <div className='absolute inset-0 bg-gradient-to-r from-[#ff443b] to-[#3d2daa] opacity-0 group-hover:opacity-100 transition-opacity duration-300' />
              </Button>
              
              <Button
                variant="secondary"
                size="lg"
                className='bg-white border-2 border-[#3d2daa] text-[#3d2daa] hover:bg-[#eef2ff] transition-all duration-300 hover:-translate-y-1 font-semibold px-8 py-4 rounded-xl shadow-md hover:shadow-lg'
                onClick={() => {
                  trackEvent('cta_clicked', 'engagement', 'book_demo')
                  setWidgetUrl('https://app.sondos-ai.com/widget/index.html?assistant_id=11466cb8-a726-4a5e-bd20-fa7b30bbd09e')
                  setShowWidget(true)
                }}
                aria-label={locale === 'ar' ? 'شاهد تجربة صوت الذكاء' : 'Watch AI Voice Demo'}
              >
                {locale === 'ar' ? 'شاهد تجربة صوت الذكاء' : 'Watch AI Voice Demo'}
              </Button>
            </div>
          </div>
        </div>

        {/* Partner Logos */}
        <div className='mt-20 sm:mt-24 lg:mt-28 relative z-10'>
          <div className='text-center mb-12'>
            <p className='text-sm sm:text-base text-[#94A3B8] font-medium'>
              {locale === 'ar' ? 'تعتمد علينا الأنظمة المتقدمة' : 'Trusted by advanced systems'}
            </p>
          </div>
          <LogoMarquee />
        </div>
      </Container>
    </Section>
  )
}
