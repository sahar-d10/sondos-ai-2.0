import {
  Heart,
  ShoppingCart,
  Phone,
  Home,
  CheckCircle2,
  Calendar,
  FileText,
  MessageSquare,
  ShieldCheck,
  Sparkles,
  Users,
  UserCheck,
  TrendingUp,
  CreditCard,
  ArrowRight,
} from 'lucide-react'
import Container from '@/components/Container'
import Section from '@/components/Section'
import Button from '@/components/Button'
import { useLanguage } from '@/hooks/useLanguage'
import SEOHead from '@/components/SEOHead'

export default function Industries() {
  const { locale } = useLanguage()
  const isArabic = locale === 'ar'

  const services = [
    {
      icon: Heart,
      emoji: '🏥',
      title: { ar: 'الرعاية الصحية', en: 'Healthcare' },
      description: { ar: 'أتمتة المكالمات الطبية', en: 'Automating medical phone calls' },
      color: 'from-red-400 to-pink-600',
      features: [
        {
          icon: Calendar,
          text: { ar: 'جدولة المواعيد والتذكيرات', en: 'Appointment scheduling and reminders' }
        },
        {
          icon: Phone,
          text: { ar: 'متابعة المرضى', en: 'Patient follow-ups' }
        },
        {
          icon: ShieldCheck,
          text: { ar: 'التحقق من التأمين', en: 'Insurance verification' }
        },
        {
          icon: FileText,
          text: { ar: 'إشعارات نتائج الفحوصات', en: 'Test results notifications' }
        }
      ],
      results: [
        { text: { ar: '95% رضا المرضى', en: '95% patient satisfaction' } },
        { text: { ar: '200% زيادة في الكفاءة', en: '200% increase in efficiency' } }
      ]
    },
    {
      icon: ShoppingCart,
      emoji: '🛍️',
      title: { ar: 'التجارة الإلكترونية', en: 'E-commerce' },
      description: { ar: 'متابعة حالة الطلبات', en: 'Order status tracking' },
      color: 'from-green-400 to-emerald-600',
      features: [
        {
          icon: MessageSquare,
          text: { ar: 'متابعة حالة الطلبات', en: 'Order status inquiries' }
        },
        {
          icon: Users,
          text: { ar: 'دعم العملاء الذكي', en: 'Smart customer support' }
        },
        {
          icon: Sparkles,
          text: { ar: 'توصيات المنتجات', en: 'Product recommendations' }
        },
        {
          icon: CreditCard,
          text: { ar: 'معالجة الإرجاع والاستبدال', en: 'Return and exchange processing' }
        }
      ],
      results: [
        { text: { ar: '80% تخفيض في التكاليف', en: '80% cost reduction' } }
      ]
    },
    {
      icon: Phone,
      emoji: '🎧',
      title: { ar: 'مراكز الاتصال', en: 'Call Centers' },
      description: { ar: 'استقبال المكالمات آليًا', en: 'Automated call reception' },
      color: 'from-blue-400 to-indigo-600',
      features: [
        {
          icon: Users,
          text: { ar: 'استقبال المكالمات آليًا', en: 'Automated call reception' }
        },
        {
          icon: UserCheck,
          text: { ar: 'تأهيل العملاء المحتملين', en: 'Lead qualification' }
        },
        {
          icon: MessageSquare,
          text: { ar: 'جمع التقييمات والاستطلاعات', en: 'Survey and feedback collection' }
        },
        {
          icon: Calendar,
          text: { ar: 'حجز المواعيد', en: 'Appointment booking' }
        }
      ],
      results: [
        { text: { ar: '150% زيادة في العملاء المحتملين', en: '150% increase in leads' } }
      ]
    },
    {
      icon: Home,
      emoji: '🏢',
      title: { ar: 'العقارات', en: 'Real Estate' },
      description: { ar: 'الرد على استفسارات العقارات', en: 'Property inquiry handling' },
      color: 'from-purple-400 to-violet-600',
      features: [
        {
          icon: MessageSquare,
          text: { ar: 'الرد على استفسارات العقارات', en: 'Property inquiry responses' }
        },
        {
          icon: Calendar,
          text: { ar: 'جدولة المعاينات', en: 'Viewing scheduling' }
        },
        {
          icon: UserCheck,
          text: { ar: 'فرز العملاء المحتملين', en: 'Lead qualification' }
        },
        {
          icon: TrendingUp,
          text: { ar: 'تقديم تحديثات السوق', en: 'Market updates' }
        }
      ],
      results: [
        { text: { ar: '90% سرعة أعلى في الاستجابة', en: '90% faster response' } }
      ]
    }
  ]

  return (
    <>
      <SEOHead page="industries" />
      
      {/* Hero Section */}
      <Section className='bg-gradient-to-br from-blue-50 via-white to-purple-50/30 pt-24 pb-12'>
        <Container>
          <div className='mx-auto max-w-4xl text-center'>
            <h1 className='mb-6 text-4xl font-bold text-gray-900 md:text-5xl lg:text-6xl'>
              {isArabic ? 'خدماتنا' : 'Our Services'}
            </h1>
            <p className='text-lg leading-relaxed text-gray-700 md:text-xl'>
              {isArabic
                ? 'في منصة سندس AI، نوفر حلول ذكاء اصطناعي متطورة للمكالمات الهاتفية، تساعد الشركات على تحسين تجربة العملاء وزيادة الإنتاجية وتقليل التكاليف، من خلال أتمتة عمليات الاتصال بالصوت البشري الذكي.'
                : 'At Sondos AI platform, we provide advanced AI solutions for phone calls, helping businesses improve customer experience, increase productivity, and reduce costs through automating communication processes with intelligent human voice.'}
            </p>
          </div>
        </Container>
      </Section>

      {/* Services Grid */}
      <Section className='py-16 bg-white'>
        <Container>
          <div className='grid gap-8 lg:grid-cols-2'>
            {services.map((service, index) => (
              <div
                key={index}
                className='group relative overflow-hidden rounded-3xl bg-gradient-to-br from-white to-gray-50 p-8 shadow-lg border border-gray-200 transition-all duration-300 hover:shadow-2xl hover:scale-[1.02]'
              >
                {/* Background gradient decoration */}
                <div className={`absolute -right-20 -top-20 h-40 w-40 rounded-full bg-gradient-to-r ${service.color} opacity-10 blur-3xl transition-opacity group-hover:opacity-20`}></div>
                
                {/* Header */}
                <div className='relative mb-6 flex items-start justify-between'>
                  <div className='flex items-center gap-4'>
                    <div className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r ${service.color} shadow-lg transition-transform group-hover:scale-110`}>
                      <service.icon className='h-8 w-8 text-white' />
                    </div>
                    <div>
                      <h2 className='text-2xl font-bold text-gray-900'>
                        {service.title[isArabic ? 'ar' : 'en']}
                      </h2>
                      <p className='text-gray-600'>
                        {service.description[isArabic ? 'ar' : 'en']}
                      </p>
                    </div>
                  </div>
                  <span className='text-4xl'>{service.emoji}</span>
                </div>

                {/* Features */}
                <div className='relative mb-6 space-y-3'>
                  {service.features.map((feature, idx) => (
                    <div key={idx} className='flex items-start gap-3 rounded-lg bg-white/50 p-3 transition-colors hover:bg-white'>
                      <feature.icon className='mt-0.5 h-5 w-5 flex-shrink-0 text-primary' />
                      <span className='text-gray-700'>
                        {feature.text[isArabic ? 'ar' : 'en']}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Results */}
                <div className='relative border-t pt-6'>
                  <p className='mb-3 text-sm font-semibold text-gray-900'>
                    {isArabic ? 'النتائج:' : 'Results:'}
                  </p>
                  <div className='space-y-2'>
                    {service.results.map((result, idx) => (
                      <div key={idx} className='flex items-center gap-2'>
                        <CheckCircle2 className='h-5 w-5 text-green-500' />
                        <span className='font-medium text-green-700'>
                          {result.text[isArabic ? 'ar' : 'en']}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Hover Arrow */}
                <div className='absolute bottom-6 left-6 flex items-center gap-2 text-primary opacity-0 transition-all group-hover:opacity-100'>
                  <span className='text-sm font-medium'>
                    {isArabic ? 'اعرف المزيد' : 'Learn more'}
                  </span>
                  <ArrowRight className='h-4 w-4 transition-transform group-hover:translate-x-1' />
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Stats Section */}
      <Section className='bg-gradient-to-br from-gray-50 to-white py-16'>
        <Container>
          <div className='mx-auto max-w-5xl'>
            <div className='mb-12 text-center'>
              <h2 className='mb-4 text-3xl font-bold text-gray-900 md:text-4xl'>
                {isArabic ? 'إنجازاتنا بالأرقام' : 'Our Achievements in Numbers'}
              </h2>
              <p className='text-lg text-gray-600'>
                {isArabic
                  ? 'نتائج حقيقية من عملائنا حول العالم'
                  : 'Real results from our clients worldwide'}
              </p>
            </div>

            <div className='grid gap-8 md:grid-cols-4'>
              <div className='rounded-2xl bg-white p-6 text-center shadow-md'>
                <div className='mb-2 text-4xl font-bold text-red-500'>95%</div>
                <div className='text-sm text-gray-600'>
                  {isArabic ? 'رضا المرضى' : 'Patient Satisfaction'}
                </div>
              </div>
              <div className='rounded-2xl bg-white p-6 text-center shadow-md'>
                <div className='mb-2 text-4xl font-bold text-green-500'>80%</div>
                <div className='text-sm text-gray-600'>
                  {isArabic ? 'تقليل التكاليف' : 'Cost Reduction'}
                </div>
              </div>
              <div className='rounded-2xl bg-white p-6 text-center shadow-md'>
                <div className='mb-2 text-4xl font-bold text-blue-500'>150%</div>
                <div className='text-sm text-gray-600'>
                  {isArabic ? 'زيادة العملاء' : 'Lead Increase'}
                </div>
              </div>
              <div className='rounded-2xl bg-white p-6 text-center shadow-md'>
                <div className='mb-2 text-4xl font-bold text-purple-500'>90%</div>
                <div className='text-sm text-gray-600'>
                  {isArabic ? 'سرعة الاستجابة' : 'Faster Response'}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* CTA Section */}
      <Section className='bg-gradient-to-r from-primary to-purple-600 py-20 text-white'>
        <Container>
          <div className='mx-auto max-w-4xl text-center'>
            <h2 className='mb-6 text-3xl font-bold md:text-4xl'>
              {isArabic ? 'جاهز للبدء؟' : 'Ready to Get Started?'}
            </h2>
            <p className='mb-8 text-lg text-white/90'>
              {isArabic
                ? 'انضم إلى مئات الشركات التي تستخدم سندس AI لتحسين خدماتها'
                : 'Join hundreds of companies using Sondos AI to improve their services'}
            </p>
            <div className='flex flex-wrap justify-center gap-4'>
              <Button
                size='lg'
                onClick={() => {
                  window.open('https://app.sondos-ai.com/', '_blank')
                }}
                className='bg-white px-8 py-4 font-bold text-primary hover:bg-gray-100'
              >
                {isArabic ? 'ابدأ الآن مجاناً' : 'Start Free Now'}
              </Button>
              <Button
                size='lg'
                variant='outline'
                onClick={() => {
                  window.location.href = '/contact'
                }}
                className='border-2 border-white bg-transparent px-8 py-4 font-bold text-white hover:bg-white/10'
              >
                {isArabic ? 'تواصل معنا' : 'Contact Us'}
              </Button>
            </div>
          </div>
        </Container>
      </Section>
    </>
  )
}
