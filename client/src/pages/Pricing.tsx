import { Check, Sparkles, Rocket, Building2, Star } from 'lucide-react'
import Container from '@/components/Container'
import Section from '@/components/Section'
import { useLanguage } from '@/hooks/useLanguage'
import SEOHead from '@/components/SEOHead'

export default function Pricing() {
  const { locale } = useLanguage()
  const isArabic = locale === 'ar'

  const plans = [
    {
      icon: Star,
      badge: '⭐',
      name: { ar: 'خطة البداية', en: 'Starter Plan' },
      subtitle: { ar: 'مناسبة للمشاريع الصغيرة', en: 'Perfect for Small Projects' },
      price: { ar: '120 ريال', en: '$32' },
      period: { ar: '/شهريًا', en: '/month' },
      popular: false,
      buttonText: { ar: 'ابدأ التجربة مجانًا', en: 'Start Free Trial' },
      features: [
        { ar: '300 مكالمة شهريًا', en: '300 monthly calls' },
        { ar: 'ذكاء صوتي يفهم اللهجة العربية', en: 'AI voice that understands Arabic dialect' },
        { ar: 'حجز مواعيد تلقائي', en: 'Automatic appointment booking' },
        { ar: 'متابعة العملاء تلقائيًا', en: 'Automatic customer follow-up' },
        { ar: 'لوحة تحكم وتقارير', en: 'Dashboard and reports' },
      ]
    },
    {
      icon: Rocket,
      badge: '🔥',
      name: { ar: 'خطة النمو', en: 'Growth Plan' },
      subtitle: { ar: 'للشركات اللي تبغى توسّع مبيعاتها بسرعة', en: 'For businesses looking to expand sales quickly' },
      price: { ar: '390 ريال', en: '$104' },
      period: { ar: '/شهريًا', en: '/month' },
      popular: true,
      popularBadge: { ar: 'الأكثر اختيارًا', en: 'Most Popular' },
      buttonText: { ar: 'ابدأ الآن', en: 'Start Now' },
      features: [
        { ar: '1,000 مكالمة شهريًا', en: '1,000 monthly calls' },
        { ar: 'تخصيص أسلوب الردود', en: 'Customize response style' },
        { ar: 'ربط مع أنظمة الحجز', en: 'Integration with booking systems' },
        { ar: 'كشف نية العميل', en: 'Customer intent detection' },
        { ar: 'تحليلات متقدمة', en: 'Advanced analytics' },
        { ar: 'دعم أولوية', en: 'Priority support' },
      ]
    },
    {
      icon: Building2,
      badge: '🏢',
      name: { ar: 'خطة المؤسسات', en: 'Enterprise Plan' },
      subtitle: { ar: 'لحجم مكالمات عالي وفِرق مبيعات كبيرة', en: 'For high call volume and large sales teams' },
      price: { ar: 'سعر مخصص', en: 'Custom Price' },
      period: { ar: 'حسب احتياجك', en: 'Based on needs' },
      popular: false,
      buttonText: { ar: 'احجز استشارة', en: 'Book Consultation' },
      features: [
        { ar: 'عدد مكالمات غير محدد', en: 'Unlimited calls' },
        { ar: 'تخصيص كامل للمحادثة', en: 'Full conversation customization' },
        { ar: 'رقم خاص', en: 'Dedicated number' },
        { ar: 'مدير حساب مخصص', en: 'Dedicated account manager' },
        { ar: 'تقارير تفصيلية ودمج CRM', en: 'Detailed reports and CRM integration' },
      ]
    },
  ]

  const allPlansInclude = [
    { ar: 'ذكاء صوتي عربي', en: 'Arabic voice AI' },
    { ar: 'تقارير متقدمة', en: 'Advanced reports' },
    { ar: 'دعم فني', en: 'Technical support' },
    { ar: 'تحديثات مجانية', en: 'Free updates' },
  ]

  return (
    <>
      <SEOHead page="pricing" />
      <div className='min-h-screen bg-gradient-to-b from-gray-50 to-white'>
        {/* Hero Section */}
        <Section className='py-16 lg:py-24'>
          <Container>
            <div className='mx-auto max-w-4xl text-center space-y-6'>
              <h1 className='text-4xl font-bold text-gray-900 md:text-5xl lg:text-6xl'>
                {isArabic ? 'صفحة الأسعار' : 'Pricing Page'}
              </h1>
              <p className='text-2xl font-semibold text-gray-800 md:text-3xl'>
                {isArabic
                  ? 'خطط تناسب كل مرحلة — وهدفها واحد: تنمية مبيعاتك 🚀'
                  : 'Plans for Every Stage — One Goal: Growing Your Sales 🚀'}
              </p>
              <p className='text-xl text-gray-600'>
                {isArabic ? 'جرّب مجانًا — بدون بطاقة بنكية' : 'Try Free — No Credit Card Required'}
              </p>
            </div>
          </Container>
        </Section>

        {/* Pricing Cards */}
        <Section className='py-16 bg-white'>
          <Container>
            <div className='grid gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto'>
              {plans.map((plan, index) => (
                <div
                  key={index}
                  className={`relative rounded-3xl border-2 bg-white p-8 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl ${
                    plan.popular
                      ? 'scale-105 border-primary ring-4 ring-primary/20 bg-gradient-to-b from-red-50/50 to-white'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  {/* Popular Badge */}
                  {plan.popular && (
                    <div className='absolute -top-4 left-1/2 z-10 -translate-x-1/2 transform'>
                      <span className='rounded-full bg-gradient-to-r from-primary to-purple-600 px-6 py-2 text-sm font-bold text-white shadow-lg'>
                        {plan.popularBadge?.[isArabic ? 'ar' : 'en']}
                      </span>
                    </div>
                  )}

                  <div className='text-center space-y-6'>
                    {/* Icon */}
                    <div className='flex justify-center'>
                      <div className='h-20 w-20 rounded-2xl bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center shadow-lg'>
                        <span className='text-4xl'>{plan.badge}</span>
                      </div>
                    </div>

                    {/* Plan Name & Subtitle */}
                    <div>
                      <h3 className='mb-2 text-2xl font-bold text-gray-900'>
                        {plan.name[isArabic ? 'ar' : 'en']}
                      </h3>
                      <p className='text-sm text-gray-600 leading-relaxed'>
                        {plan.subtitle[isArabic ? 'ar' : 'en']}
                      </p>
                    </div>

                    {/* Pricing */}
                    <div className='py-4'>
                      <div className='flex items-baseline justify-center'>
                        <span className='text-4xl font-bold text-gray-900'>
                          {plan.price[isArabic ? 'ar' : 'en']}
                        </span>
                      </div>
                      <span className='text-sm text-gray-500'>
                        {plan.period[isArabic ? 'ar' : 'en']}
                      </span>
                    </div>

                    {/* Features */}
                    <div className='space-y-4 text-left py-4'>
                      {plan.features.map((feature, idx) => (
                        <div key={idx} className='flex items-start gap-3'>
                          <div className='flex-shrink-0 w-5 h-5 rounded-full bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center mt-0.5'>
                            <Check className='h-3 w-3 text-white' />
                          </div>
                          <span className='text-sm text-gray-700 leading-relaxed'>
                            {feature[isArabic ? 'ar' : 'en']}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* CTA Button */}
                    <button
                      onClick={() => {
                        if (index === 2) {
                          // Enterprise - open WhatsApp
                          window.open('https://api.whatsapp.com/send/?phone=966531899155', '_blank')
                        } else {
                          // Other plans - go to home/demo
                          window.location.href = '/'
                        }
                      }}
                      className={`w-full py-4 px-6 rounded-xl font-bold text-lg transition-all duration-300 ${
                        plan.popular
                          ? 'bg-gradient-to-r from-primary to-purple-600 text-white shadow-lg hover:shadow-xl hover:scale-105'
                          : 'bg-gray-900 text-white hover:bg-gray-800'
                      }`}
                    >
                      {plan.buttonText[isArabic ? 'ar' : 'en']}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </Container>
        </Section>

        {/* All Plans Include */}
        <Section className='py-16 bg-gradient-to-b from-white to-gray-50'>
          <Container>
            <div className='mx-auto max-w-4xl'>
              <div className='text-center mb-12'>
                <h2 className='text-3xl font-bold text-gray-900 mb-4 md:text-4xl'>
                  {isArabic ? '✅ كل الخطط تشمل' : '✅ All Plans Include'}
                </h2>
              </div>
              <div className='grid grid-cols-2 md:grid-cols-4 gap-6'>
                {allPlansInclude.map((item, index) => (
                  <div
                    key={index}
                    className='flex flex-col items-center gap-3 p-6 rounded-2xl bg-white shadow-md border border-gray-200 hover:shadow-lg transition-all'
                  >
                    <div className='w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center'>
                      <Check className='h-6 w-6 text-white' />
                    </div>
                    <p className='text-sm font-semibold text-gray-900 text-center'>
                      {item[isArabic ? 'ar' : 'en']}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Container>
        </Section>

        {/* Final CTA */}
        <Section className='py-20 bg-gradient-to-br from-primary via-purple-600 to-blue-700 text-white relative overflow-hidden'>
          <div className='absolute inset-0 opacity-10'>
            <div className='absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl'></div>
            <div className='absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl'></div>
          </div>
          <Container>
            <div className='relative z-10 text-center max-w-4xl mx-auto space-y-8'>
              <h2 className='text-4xl font-bold md:text-5xl'>
                {isArabic ? 'جاهز للبدء؟ 🚀' : 'Ready to Start? 🚀'}
              </h2>
              <p className='text-2xl font-semibold text-white/90'>
                {isArabic
                  ? 'جرّب النظام الآن مجانًا — بدون التزام'
                  : 'Try the System Now for Free — No Commitment'}
              </p>
              <div className='flex justify-center gap-4'>
                <a
                  href='/'
                  className='inline-flex items-center justify-center gap-3 rounded-xl bg-white px-10 py-5 text-xl font-bold text-primary transition-all hover:scale-105 hover:shadow-2xl'
                >
                  <Sparkles className='h-6 w-6' />
                  {isArabic ? 'ابدأ تجربتك المجانية' : 'Start Your Free Trial'}
                </a>
              </div>
              <p className='text-lg text-white/80'>
                {isArabic ? '✅ بدون بطاقة بنكية • ✅ إلغاء في أي وقت' : '✅ No Credit Card • ✅ Cancel Anytime'}
              </p>
            </div>
          </Container>
        </Section>
      </div>
    </>
  )
}
