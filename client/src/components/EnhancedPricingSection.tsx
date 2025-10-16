import { useState } from 'react'
import { Check, ArrowRight, MessageSquare, BarChart } from 'lucide-react'
import Container from './Container'
import Section from './Section'
import Button from './Button'
import { useLanguage } from '@/hooks/useLanguage'
import { messages } from '@/lib/messages'
import { trackEvent } from '@/lib/analytics-helpers'

export default function EnhancedPricingSection() {
  const { locale } = useLanguage()
  const [isYearly, setIsYearly] = useState(false)

  const plans = [
    {
      name: locale === 'ar' ? 'الباقة الأساسية' : 'Basic Package',
      subtitle: locale === 'ar' ? 'للبدء الذكي' : 'Smart Start',
      description:
        locale === 'ar'
          ? 'مثالي للشركات الصغيرة التي تبدأ مع وكلاء الصوت الذكيين.'
          : 'Ideal for small businesses getting started with AI voice agents.',
      price: locale === 'ar' ? (isYearly ? '792 ريال' : '990 ريال') : isYearly ? '$211' : '$264',
      originalPrice: isYearly ? (locale === 'ar' ? '990 ريال' : '$264') : null,
      currency: '',
      period: locale === 'ar' ? '/شهرياً' : '/month',
      popular: false,
      gradient: 'from-emerald-500 to-teal-600',
      icon: '💡',
      features:
        locale === 'ar'
          ? [
              '700 دقيقة مشمولة الخدمة الإضافية: 0.70 ريال',
              '2 مساعدين افتراضيين',
              '5 مكالمات متزامنة',
              '2 حملات',
              'استنساخ صوت واحد + دعم واتساب',
              'الدقيقة الإضافية: 0.70 ريال',
            ]
          : [
              '700 included minutes, then $0.19 / extra minute',
              '2 virtual assistants',
              '5 concurrent calls',
              '2 campaigns',
              '1 voice clone + WhatsApp support',
              'Extra minute: $0.19',
            ],
      highlight: locale === 'ar' ? 'الأكثر اقتصادية' : 'Most affordable',
    },
    {
      name: locale === 'ar' ? 'الباقة الاحترافية' : 'Professional Package',
      subtitle: locale === 'ar' ? 'للنمو والتوسع' : 'Growth & Expansion',
      description:
        locale === 'ar'
          ? 'مثالي للشركات النامية الجاهزة لتوسيع عملياتها.'
          : 'Ideal for growing businesses ready to scale their operations.',
      price:
        locale === 'ar' ? (isYearly ? '1,992 ريال' : '2,490 ريال') : isYearly ? '$531' : '$664',
      originalPrice: isYearly ? (locale === 'ar' ? '2,490 ريال' : '$664') : null,
      currency: '',
      period: locale === 'ar' ? '/شهرياً' : '/month',
      popular: true,
      gradient: 'from-blue-500 to-indigo-600',
      icon: '🚀',
      features:
        locale === 'ar'
          ? [
              '3,000 دقيقة مشمولة الخدمة الإضافية: 0.60 ريال',
              'مساعدين افتراضيين غير محدودين',
              '50 مكالمات متزامنة',
              'حملات غير محدودة',
              '5 أصوات مستنسخة',
              '20,000 تشغيل أتمتة',
              'رقم سعودي مجاني',
              'الدقيقة الإضافية: 0.60 ريال',
            ]
          : [
              '3,000 included minutes, then $0.16 / extra minute',
              'Multiple virtual assistants',
              '50 concurrent calls',
              'Multiple campaigns',
              '5 voice clones',
              '20,000 automation runs',
              'Free local number',
              'Extra minute: $0.16',
            ],
      highlight: locale === 'ar' ? 'الأكثر شعبية' : 'Most popular',
    },
    {
      name: locale === 'ar' ? 'باقة المؤسسات' : 'Enterprise Package',
      subtitle: locale === 'ar' ? 'للأداء الفائق' : 'Superior Performance',
      description:
        locale === 'ar'
          ? 'للمؤسسات الكبيرة التي تتطلب ميزات على مستوى المؤسسات.'
          : 'For large organizations requiring enterprise-grade features.',
      price:
        locale === 'ar' ? (isYearly ? '4,792 ريال' : '5,990 ريال') : isYearly ? '$1,278' : '$1,597',
      originalPrice: isYearly ? (locale === 'ar' ? '5,990 ريال' : '$1,597') : null,
      currency: '',
      period: locale === 'ar' ? '/شهرياً' : '/month',
      popular: false,
      gradient: 'from-purple-500 to-pink-600',
      icon: '⚡',
      features:
        locale === 'ar'
          ? [
              '8,000 دقيقة مشمولة الخدمة الإضافية: 0.55 ريال',
              'مساعدين افتراضيين غير محدودين',
              '500 مكالمات متزامنة',
              'حملات غير محدودة',
              '10 أصوات مستنسخة',
              'أتمتة غير محدودة + تكامل كامل مع CRM و API',
              'رقم سعودي مجاني مميز',
              'الدقيقة الإضافية: 0.55 ريال',
            ]
          : [
              '8,000 included minutes, then $0.15 / extra minute',
              'Multiple virtual assistants',
              '500 concurrent calls',
              'Multiple campaigns',
              '10 voice clones',
              'Advanced automation + Full CRM & API integration',
              'Premium free local number',
              'Extra minute: $0.15',
            ],
      highlight: locale === 'ar' ? 'أفضل قيمة' : 'Best value',
    },
    {
      name: locale === 'ar' ? 'باقة الشركات الكبرى' : 'Corporate Package',
      subtitle: locale === 'ar' ? 'Enterprise' : 'Custom Enterprise',
      description:
        locale === 'ar'
          ? 'حلول مخصصة للشركات الكبيرة والجهات الحكومية.'
          : 'Tailored solutions for large corporations and government entities.',
      price: locale === 'ar' ? 'تواصل معنا' : 'Contact us',
      originalPrice: null,
      currency: '',
      period: locale === 'ar' ? '/عرض مخصص' : '/custom quote',
      popular: false,
      gradient: 'from-amber-500 to-orange-600',
      icon: '👑',
      features:
        locale === 'ar'
          ? [
              'وكلاء افتراضيين بأعداد ضخمة حسب احتياجك',
              'دعم مخصص VIP على مدار الساعة',
              'تكامل كامل مع أنظمتك (CRM, ERP, API)',
              'بنية تحتية موثوقة وقابلة للتوسع عالمياً',
              'إدارة حساب مخصصة + استشارات استراتيجية',
              'مثالية للشركات الكبرى والجهات الحكومية',
            ]
          : [
              'Unlimited virtual agents in large numbers',
              'Unlimited concurrent calls as needed',
              '24/7 VIP dedicated support',
              'Full integration with your systems (CRM, ERP, API)',
              'Globally secure and scalable infrastructure',
              'Dedicated account management + Strategic consulting',
              'Ideal for large companies and government entities',
            ],
      highlight: locale === 'ar' ? 'مستوى المؤسسات' : 'Enterprise grade',
      isCustom: true,
    },
  ]

  return (
    <Section className='bg-gradient-to-b from-gray-50 to-white py-24'>
      <Container>
        <div className='mb-20 text-center'>
          <div className='mb-6 inline-flex items-center rounded-full bg-blue-100 px-4 py-2 text-sm font-medium text-blue-700'>
            <BarChart className='mr-2 h-4 w-4' />
            {locale === 'ar' ? 'باقات سندس AI' : 'Sondos AI Packages'}
          </div>

          <h2 className='mb-6 text-5xl font-bold text-gray-900'>
            {locale === 'ar' ? 'اختر الخطة' : 'Choose the Plan'}{' '}
            <span className='bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent'>
              {locale === 'ar' ? 'المناسبة' : 'That Fits'}
            </span>
          </h2>
          <p className='mx-auto mb-8 max-w-3xl text-xl text-gray-600'>
            {locale === 'ar'
              ? 'من الشركات الناشئة إلى المؤسسات، لدينا الحل الأمثل لتحويل اتصالاتك مع العملاء بالذكاء الاصطناعي'
              : 'From startups to enterprises, we have the perfect solution to transform your customer communications with AI'}
          </p>

          {/* Monthly/Yearly Toggle */}
          <div className='mb-16 flex items-center justify-center'>
            <span
              className={`text-lg font-medium ${locale === 'ar' ? 'ml-4' : 'mr-4'} ${
                !isYearly ? 'text-gray-900' : 'text-gray-500'
              }`}
            >
              {locale === 'ar' ? 'شهري' : 'Monthly'}
            </span>
            <button
              onClick={() => {
                setIsYearly(!isYearly)
              }}
              className={`relative inline-flex h-7 w-12 items-center rounded-full transition-colors ${
                isYearly ? 'bg-blue-600' : 'bg-gray-200'
              }`}
            >
              <span
                className={`inline-block h-5 w-5 transform rounded-full bg-white shadow-lg transition-transform ${
                  isYearly ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
            <span
              className={`text-lg font-medium ${locale === 'ar' ? 'mr-4' : 'ml-4'} ${
                isYearly ? 'text-gray-900' : 'text-gray-500'
              }`}
            >
              {locale === 'ar' ? 'سنوي' : 'Yearly'}
            </span>
            {isYearly && (
              <span
                className={`${
                  locale === 'ar' ? 'mr-3' : 'ml-3'
                } rounded-full bg-gradient-to-r from-green-500 to-emerald-500 px-3 py-1 text-sm font-medium text-white`}
              >
                {locale === 'ar' ? 'وفر 20%' : 'Save 20%'}
              </span>
            )}
          </div>

          {/* Pricing Cards */}
          <div className='mx-auto grid max-w-7xl gap-8 lg:grid-cols-4'>
            {plans.map((plan, index) => (
              <div
                key={index}
                className={`relative rounded-3xl border-2 bg-white p-8 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl ${
                  plan.popular
                    ? 'scale-105 border-blue-500 bg-gradient-to-b from-blue-50/50 to-white ring-4 ring-blue-500/20'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <div className='absolute -top-4 left-1/2 z-10 -translate-x-1/2 transform'>
                    <span className='rounded-full bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-2 text-sm font-semibold text-white shadow-lg'>
                      {plan.highlight}
                    </span>
                  </div>
                )}

                {/* Highlight Badge */}
                {!plan.popular && plan.highlight && (
                  <div className='absolute -top-3 left-4'>
                    <span
                      className={`bg-gradient-to-r ${plan.gradient} rounded-full px-3 py-1 text-xs font-medium text-white`}
                    >
                      {plan.highlight}
                    </span>
                  </div>
                )}

                <div className='text-center'>
                  {/* Icon */}
                  <div className='mb-4'>
                    <div
                      className={`mx-auto h-16 w-16 rounded-2xl bg-gradient-to-r ${plan.gradient} flex items-center justify-center text-2xl shadow-lg`}
                    >
                      {plan.icon}
                    </div>
                  </div>

                  {/* Plan Name & Subtitle */}
                  <h3 className='mb-2 text-2xl font-bold text-gray-900'>{plan.name}</h3>
                  <p
                    className={`mb-4 bg-gradient-to-r bg-clip-text text-sm font-medium text-transparent ${plan.gradient}`}
                  >
                    {plan.subtitle}
                  </p>
                  <p className='mb-6 text-sm leading-relaxed text-gray-600'>{plan.description}</p>

                  {/* Pricing */}
                  <div className='mb-8'>
                    <div className='mb-2 flex items-center justify-center'>
                      {plan.originalPrice && typeof plan.price === 'string' && (
                        <span className='mr-2 text-lg text-gray-400 line-through'>
                          {plan.originalPrice}
                        </span>
                      )}
                      <div className='flex flex-col items-center'>
                        <div className='flex items-baseline'>
                          <span
                            className={`text-4xl font-bold ${
                              plan.isCustom
                                ? `bg-gradient-to-r bg-clip-text text-transparent ${plan.gradient}`
                                : 'text-gray-900'
                            }`}
                          >
                            {typeof plan.price === 'string'
                              ? plan.price.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
                              : String(plan.price)}
                          </span>
                        </div>
                        {!plan.isCustom && locale === 'en' && typeof plan.price === 'string' && (
                          <div className='mt-1 text-sm text-gray-400'>
                            ≈ {Math.round(parseInt(plan.price.replace(/[^0-9]/g, '')) * 3.75)} SAR
                          </div>
                        )}
                      </div>
                    </div>
                    <span className='text-sm text-gray-500'>{plan.period}</span>
                  </div>

                  {/* Features */}
                  <div className='mb-8 space-y-4 text-left'>
                    {plan.features.map((feature, idx) => (
                      <div key={idx} className='flex items-start'>
                        <div
                          className={`h-5 w-5 rounded-full bg-gradient-to-r ${plan.gradient} mr-3 mt-0.5 flex flex-shrink-0 items-center justify-center`}
                        >
                          <Check className='h-3 w-3 text-white' />
                        </div>
                        <span className='text-sm leading-relaxed text-gray-700'>{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <Button
                    className={`w-full py-4 font-semibold transition-all duration-300 ${
                      plan.popular
                        ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg hover:from-blue-700 hover:to-purple-700'
                        : plan.isCustom
                          ? `bg-gradient-to-r ${plan.gradient} text-white shadow-lg hover:opacity-90`
                          : 'bg-gray-900 text-white hover:bg-gray-800'
                    }`}
                    onClick={() => {
                      trackEvent('pricing_plan_selected', 'conversion', plan.name)
                      if (plan.isCustom) {
                        window.open('https://api.whatsapp.com/send/?phone=966531899155', '_blank')
                      } else {
                        window.open('https://app.sondos-ai.com/login', '_blank')
                      }
                    }}
                  >
                    {plan.isCustom ? (
                      <>
                        <MessageSquare
                          className={`h-4 w-4 ${locale === 'ar' ? 'ml-2' : 'mr-2'}`}
                        />
                        {locale === 'ar' ? 'تواصل مع المبيعات' : 'Contact Sales'}
                      </>
                    ) : (
                      <>
                        {locale === 'ar' ? 'ابدأ الآن' : 'Get Started'}
                        <ArrowRight className={`h-4 w-4 ${locale === 'ar' ? 'mr-2' : 'ml-2'}`} />
                      </>
                    )}
                  </Button>

                  {/* Additional info */}
                  {!plan.isCustom && (
                    <p className='mt-3 text-xs text-gray-500'>
                      {locale === 'ar' ? 'بدون رسوم إعداد' : 'No setup fees'}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Trust indicators */}
          <div className='mt-16 flex flex-wrap items-center justify-center gap-8 text-sm text-gray-600'>
            <div className='flex items-center'>
              <Check className={`h-4 w-4 ${locale === 'ar' ? 'ml-2' : 'mr-2'} text-green-500`} />
              {locale === 'ar' ? 'بدون رسوم إعداد' : 'No setup fees'}
            </div>
            <div className='flex items-center'>
              <Check className={`h-4 w-4 ${locale === 'ar' ? 'ml-2' : 'mr-2'} text-green-500`} />
              {locale === 'ar' ? 'إلغاء في أي وقت' : 'Cancel anytime'}
            </div>
            <div className='flex items-center'>
              <Check className={`h-4 w-4 ${locale === 'ar' ? 'ml-2' : 'mr-2'} text-green-500`} />
              {locale === 'ar' ? 'دعم 24/7' : '24/7 support'}
            </div>
            <div className='flex items-center'>
              <Check className={`h-4 w-4 ${locale === 'ar' ? 'ml-2' : 'mr-2'} text-green-500`} />
              {locale === 'ar' ? 'ضمان وقت تشغيل 99.9%' : '99.5% uptime guaranteed'}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  )
}
