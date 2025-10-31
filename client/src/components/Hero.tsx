import React, { useState } from 'react'
import Container from './Container'
import Section from './Section'
import Button from './Button'
import LogoMarquee from './LogoMarquee'
import { useLanguage } from '@/hooks/useLanguage'
import { messages } from '@/lib/messages'
import { trackDemoRequest, trackEvent } from '@/lib/analytics-helpers'
import { Play, CheckCircle, TrendingUp, Users } from 'lucide-react'

export default function Hero() {
  const { locale } = useLanguage()
  const t = messages[locale as keyof typeof messages] || messages.en


  const [showWidget, setShowWidget] = useState(false)
  const [widgetUrl, setWidgetUrl] = useState('')




  return (
    <Section 
      className='hero-responsive relative flex items-center overflow-hidden pt-20'
      aria-labelledby="hero-title"
      role="banner"
    >
      {/* Enhanced Background with brand gradient mesh */}
      <div 
        className='pointer-events-none absolute inset-0 overflow-hidden'
        aria-hidden="true"
      >
        <div
          className='absolute inset-0'
          style={{
            background: 'linear-gradient(135deg, rgba(61,45,170,0.06), rgba(255,68,59,0.05))',
          }}
        ></div>
        <div
          className='hero-bg-blur hero-bg-blur--primary absolute -left-20 top-10 h-96 w-96 animate-pulse rounded-full'
          style={{
            background: 'linear-gradient(90deg, rgba(61,45,170,0.18), rgba(255,68,59,0.12))',
          }}
        ></div>
        <div
          className='hero-bg-blur hero-bg-blur--secondary absolute -right-32 top-1/3 h-80 w-80 animate-pulse rounded-full delay-1000'
          style={{
            background: 'linear-gradient(90deg, rgba(255,68,59,0.15), rgba(61,45,170,0.12))',
          }}
        ></div>
        <div
          className='hero-bg-blur hero-bg-blur--tertiary delay-2000 absolute bottom-1/4 left-1/4 h-72 w-72 animate-pulse rounded-full'
          style={{
            background: 'linear-gradient(45deg, rgba(61,45,170,0.14), rgba(255,68,59,0.10))',
          }}
        ></div>
      </div>

      <Container>
        <div className='text-center'>
          {/* Trust badges */}
          <div 
            className='hero-badges animate-fade-in-up flex flex-wrap items-center justify-center gap-3 sm:gap-4 text-responsive-sm text-gray-600 mb-8'
            role="list"
            aria-label={locale === 'ar' ? 'شارات الثقة' : 'Trust badges'}
          >
            <div className='hero-badge flex items-center gap-1' role="listitem">
              <CheckCircle 
                className='h-4 w-4 text-green-500' 
                aria-hidden="true"
              />
              <span>{t.home.badges.customers}</span>
            </div>
            <div className='hero-badge flex items-center gap-1' role="listitem">
              <TrendingUp 
                className='h-4 w-4 text-blue-500' 
                aria-hidden="true"
              />
              <span>{t.home.badges.uptime}</span>
            </div>
            <div className='hero-badge flex items-center gap-1' role="listitem">
              <Users 
                className='h-4 w-4 text-purple-500' 
                aria-hidden="true"
              />
              <span>{t.home.badges.support}</span>
            </div>
          </div>

          {/* Main headline */}
          <div className='hero-content space-y-4 sm:space-y-6 max-w-4xl mx-auto'>
            <h1
              id="hero-title"
              className='text-responsive-4xl sm:text-responsive-5xl lg:text-responsive-6xl font-bold leading-relaxed'
              role="heading"
              aria-level={1}
            >
              <span className='text-gradient-primary block mb-4'>
                {locale === 'ar' ? 'حوّل مكالماتك إلى تجربة ذكية وآلية بالكامل' : 'Transform your calls into a fully intelligent and automated experience'}
              </span>
            </h1>

            {/* Subtitle */}
            <h2 className='text-responsive-2xl sm:text-responsive-3xl font-semibold text-gray-700 mb-4'>
              {locale === 'ar' ? 'سندس – مساعدك الذكي للمكالمات الهاتفية' : 'Sondos – Your intelligent phone assistant'}
            </h2>

            {/* Description */}
            <p className='text-responsive-lg sm:text-responsive-xl text-gray-600 max-w-3xl mx-auto leading-relaxed'>
              {locale === 'ar'
                ? 'استقبل مكالمات عملائك، وأجب عليهم آليًا بصوتٍ طبيعي، على مدار الساعة.'
                : 'Receive your customers\' calls and answer them automatically with a natural voice, around the clock.'}
            </p>


            {/* Widget */}
            {showWidget && (
              <div className='mt-8 max-w-4xl mx-auto'>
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
                  className='w-full h-[600px] border rounded-lg shadow-lg'
                  title="Sondos AI Widget"
                  allow="fullscreen; microphone; camera; autoplay; encrypted-media"
                />
              </div>
            )}

            {/* CTA Buttons */}
            <div className='flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center'>
              <Button
                variant="primary"
                size="lg"
                className='btn-responsive touch-target'
                onClick={() => {
                  trackDemoRequest()
                  trackEvent('cta_clicked', 'engagement', 'app_signup')
                  setWidgetUrl('https://app.sondos-ai.com/widget/index.html?assistant_id=11466cb8-a726-4a5e-bd20-fa7b30bbd09e')
                  setShowWidget(true)
                }}
                aria-label={locale === 'ar' ? 'جرّب الآن' : 'Try it now'}
              >
                <Play className='h-5 w-5' aria-hidden="true" />
                {locale === 'ar' ? 'جرّبه الآن' : 'Try it Now'}
              </Button>
              
              <Button
                variant="secondary"
                size="lg"
                className='btn-responsive touch-target'
                onClick={() => {
                  trackEvent('cta_clicked', 'engagement', 'book_demo')
                  setWidgetUrl('https://app.sondos-ai.com/widget/index.html?assistant_id=11466cb8-a726-4a5e-bd20-fa7b30bbd09e')
                  setShowWidget(true)
                }}
                aria-label={locale === 'ar' ? 'احجز عرضًا توضيحيًا' : 'Book a demo'}
              >
                {locale === 'ar' ? 'احجز عرضًا توضيحيًا' : 'Book a Demo'}
              </Button>
            </div>

            {/* Stats */}
            <div className='grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6 pt-8 max-w-2xl mx-auto'>
              <div className='text-center'>
                <div className='text-responsive-2xl sm:text-responsive-3xl font-bold text-primary'>
                  99.9%
                </div>
                <div className='text-responsive-sm text-gray-600'>
                  {locale === 'ar' ? 'معدل الاستجابة' : 'Response Rate'}
                </div>
              </div>
              <div className='text-center'>
                <div className='text-responsive-2xl sm:text-responsive-3xl font-bold text-primary'>
                  24/7
                </div>
                <div className='text-responsive-sm text-gray-600'>
                  {locale === 'ar' ? 'خدمة متواصلة' : 'Always Available'}
                </div>
              </div>
              <div className='text-center sm:col-span-1 col-span-2'>
                <div className='text-responsive-2xl sm:text-responsive-3xl font-bold text-primary'>
                  50K+
                </div>
                <div className='text-responsive-sm text-gray-600'>
                  {locale === 'ar' ? 'مكالمة يومياً' : 'Calls Daily'}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Logo Marquee */}
        <div className='mt-16 sm:mt-20 lg:mt-24'>
          <div className='text-center mb-8'>
            <p className='text-responsive-sm text-gray-500 mb-4'>
              {locale === 'ar' ? 'يثق بنا آلاف الشركات' : 'Trusted by thousands of companies'}
            </p>
          </div>
          <LogoMarquee />
        </div>
      </Container>
    </Section>
  )
}
