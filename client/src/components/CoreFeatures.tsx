import { useInView } from 'react-intersection-observer'
import Container from './Container'
import Section from './Section'
import { useLanguage } from '@/hooks/useLanguage'
import { Phone, Calendar, Bell, RefreshCw, BarChart3 } from 'lucide-react'

export default function CoreFeatures() {
  const { locale } = useLanguage()

  const { ref: sectionRef, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  })

  const features = [
    {
      icon: Phone,
      title: {
        ar: 'يتصل بعملائك فورًا',
        en: 'Calls Your Customers Instantly'
      },
      description: {
        ar: 'اتصال تلقائي بقاعدة عملائك دون تأخير',
        en: 'Automatic connection with your customer base without delay'
      },
      gradient: 'from-[#3d2daa] to-[#6e59cf]',
      bgLight: 'bg-[#eef2ff]',
      iconColor: 'text-[#3d2daa]'
    },
    {
      icon: Calendar,
      title: {
        ar: 'يحجز المواعيد ويؤكدها',
        en: 'Books and Confirms Appointments'
      },
      description: {
        ar: 'جدولة تلقائية وتأكيد فوري للحجوزات',
        en: 'Automatic scheduling and instant booking confirmation'
      },
      gradient: 'from-[#6e59cf] to-[#3d2daa]',
      bgLight: 'bg-[#f3ecff]',
      iconColor: 'text-[#6e59cf]'
    },
    {
      icon: Bell,
      title: {
        ar: 'يذكّر بالمواعيد وينفّذ المتابعات',
        en: 'Reminds and Follows Up'
      },
      description: {
        ar: 'تذكير تلقائي ومتابعة مستمرة مع العملاء',
        en: 'Automatic reminders and continuous customer follow-up'
      },
      gradient: 'from-[#ff443b] to-[#6e59cf]',
      bgLight: 'bg-[#ffe9e7]',
      iconColor: 'text-[#ff443b]'
    },
    {
      icon: RefreshCw,
      title: {
        ar: 'يعيد تفعيل العملاء غير المتجاوبين',
        en: 'Re-engages Inactive Customers'
      },
      description: {
        ar: 'استعادة العملاء القدامى وتحويلهم لمبيعات جديدة',
        en: 'Recover old customers and convert them to new sales'
      },
      gradient: 'from-[#ff443b] to-[#3d2daa]',
      bgLight: 'bg-[#ffe9e7]',
      iconColor: 'text-[#ff443b]'
    },
    {
      icon: BarChart3,
      title: {
        ar: 'يقيس النتائج ويعطيك تقارير دقيقة',
        en: 'Measures Results with Accurate Reports'
      },
      description: {
        ar: 'تحليلات شاملة وتقارير مفصلة لكل مكالمة',
        en: 'Comprehensive analytics and detailed reports for every call'
      },
      gradient: 'from-[#6e59cf] to-[#ff443b]',
      bgLight: 'bg-[#f3ecff]',
      iconColor: 'text-[#6e59cf]'
    }
  ]

  return (
    <Section className='relative overflow-hidden bg-gradient-to-b from-white via-gray-50/50 to-white'>
      {/* Decorative background elements */}
      <div className='absolute inset-0 overflow-hidden pointer-events-none' aria-hidden="true">
        <div className='absolute top-20 left-10 w-72 h-72 bg-blue-100/30 rounded-full blur-3xl' />
        <div className='absolute bottom-20 right-10 w-96 h-96 bg-purple-100/30 rounded-full blur-3xl' />
      </div>

      <Container>
        <div 
          ref={sectionRef}
          className={`text-center mb-16 transition-all duration-1000 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className='inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#eef2ff] to-[#f3ecff] border border-[#3d2daa]/20 mb-6'>
            <span className='text-2xl'>🎧</span>
            <span className='text-sm font-medium text-gray-700'>
              {locale === 'ar' ? 'مزايا النظام' : 'System Features'}
            </span>
          </div>

          <h2 className='text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 text-gray-900 leading-tight'>
            🎯 {locale === 'ar' ? 'ماذا نقدم؟' : 'What Do We Offer?'}
          </h2>

          <p className='text-lg sm:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed font-semibold'>
            {locale === 'ar'
              ? 'ذكاء اصطناعي يتحدث ويفهم بلهجات عربية لإدارة المكالمات، الدعم الفني، والمبيعات على مدار الساعة'
              : 'AI that speaks and understands Arabic dialects to manage calls, technical support, and sales 24/7'}
          </p>
        </div>

        <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 relative z-10'>
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className={`group p-8 bg-white/80 backdrop-blur-sm border border-gray-100 rounded-2xl hover:shadow-2xl hover:shadow-gray-200/50 hover:-translate-y-2 transition-all duration-500 ${
                  inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ 
                  transitionDelay: `${index * 100}ms`,
                }}
              >
                {/* Icon container with gradient background */}
                <div className={`relative w-16 h-16 ${feature.bgLight} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-all duration-300`}>
                  <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-300`} />
                  <Icon className={`h-8 w-8 ${feature.iconColor} relative z-10`} />
                </div>

                <h3 className='text-xl font-bold mb-4 text-gray-900 group-hover:text-[#3d2daa] transition-colors duration-300'>
                  {feature.title[locale === 'ar' ? 'ar' : 'en']}
                </h3>

                <p className='text-gray-600 leading-relaxed'>
                  {feature.description[locale === 'ar' ? 'ar' : 'en']}
                </p>

                {/* Decorative bottom border that appears on hover */}
                <div className={`mt-6 h-1 bg-gradient-to-r ${feature.gradient} rounded-full scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`} />
              </div>
            )
          })}
        </div>

        {/* Bottom CTA hint */}
        <div className={`text-center mt-16 transition-all duration-1000 delay-500 ${
          inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <p className='text-base text-gray-500 font-medium'>
            {locale === 'ar' 
              ? '✨ وكل هذا يعمل تلقائيًا 24/7 بدون تدخل بشري' 
              : '✨ All of this works automatically 24/7 without human intervention'}
          </p>
        </div>
      </Container>
    </Section>
  )
}
