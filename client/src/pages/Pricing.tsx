import { useState } from 'react'
import {
  CheckCircle,
  Star,
  Users,
  Zap,
  Phone,
  Check,
  MessageSquare,
} from 'lucide-react'
import Container from '@/components/Container'
import Section from '@/components/Section'
import Button from '@/components/Button'
import CostCalculator from '@/components/CostCalculator'
import { useLanguage } from '@/hooks/useLanguage'
import { messages } from '@/lib/messages'
import { trackEvent } from '@/lib/analytics-helpers'
import SEOHead from '@/components/SEOHead'

export default function Pricing() {
  const { locale } = useLanguage()
  const t = messages[locale as keyof typeof messages] || messages.en

  const [showWidget, setShowWidget] = useState(false)
  const [widgetUrl, setWidgetUrl] = useState('')

  const pricingFAQs = [
    {
      question: locale === 'ar' ? 'كيف تعمل أسعار سندس AI?' : 'How does Sondos AI pricing work?',
      answer:
        locale === 'ar' 
          ? 'أسعارنا الشفافة تشمل اشتراكاً شهرياً مع دقائق وميزات متضمنة. كل خطة مصممة لأحجام مختلفة من الشركات - من الناشئة إلى المؤسسات. أنت تدفع فقط مقابل ما تستخدمه خارج الدقائق المتضمنة بأسعار تنافسية للدقيقة.'
          : 'Our transparent pricing includes a monthly subscription with included minutes and features. Each plan is designed for different business sizes - from startups to enterprises. You only pay for what you use beyond the included minutes at competitive per-minute rates.',
    },
    {
      question: locale === 'ar' ? 'ماذا يحدث إذا تجاوزت دقائقي المتضمنة?' : 'What happens if I exceed my included minutes?',
      answer:
        locale === 'ar'
          ? 'إذا تجاوزت دقائق خطتك المتضمنة، سيتم خصم رسوم بمعدل الخطة للدقيقة (0.70 ريال للأساسية، 0.60 ريال للمهنية، 0.55 ريال للمؤسسة). يمكنك مراقبة الاستخدام في الوقت الفعلي وتعيين تنبيهات لتجنب المفاجآت.'
          : "If you exceed your plan's included minutes, you'll be charged at the plan's per-minute rate (0.70 SAR for Basic, 0.60 SAR for Professional, 0.55 SAR for Enterprise). You can monitor usage in real-time and set alerts to avoid surprises.",
    },
    {
      question: locale === 'ar' ? 'هل يمكنني ترقية أو تخفيض خطتي في أي وقت?' : 'Can I upgrade or downgrade my plan anytime?',
      answer:
        locale === 'ar'
          ? 'نعم! يمكنك تغيير خطتك في أي وقت. الترقيات تسري فوراً، والتخفيضات تسري في دورة الفوترة التالية. جميع التغييرات تطبق بشكل تناسبي تلقائياً.'
          : 'Yes! You can change your plan at any time. Upgrades take effect immediately, and downgrades take effect at your next billing cycle. All changes are prorated automatically.',
    },
    {
      question: locale === 'ar' ? 'هل توجد تجربة مجانية متاحة?' : 'Is there a free trial available?',
      answer:
        locale === 'ar'
          ? 'نعم، نقدم تجربة مجانية لمدة 14 يوماً بدون الحاجة لبطاقة ائتمان. ستحصل على وصول لجميع ميزات الخطة المهنية لتتمكن من تجربة القوة الكاملة لسندس AI.'
          : "Yes, we offer a 14-day free trial with no credit card required. You'll get access to all features of the Professional plan so you can experience the full power of Sondos AI.",
    },
    {
      question: locale === 'ar' ? 'ما المتضمن في عملية الإعداد?' : "What's included in the setup process?",
      answer:
        locale === 'ar'
          ? 'جميع الخطط تشمل إعداد مجاني بدون رسوم إضافية. يقدم فريقنا دعم التأهيل والتدريب، ويساعدك في تكوين وكيلك الصوتي الذكي الأول. خطط المؤسسة تشمل دعم تطبيق مخصص.'
          : 'All plans include free setup with no additional fees. Our team provides onboarding support, training, and helps you configure your first AI voice agent. Enterprise plans include dedicated implementation support.',
    },
    {
      question: locale === 'ar' ? 'هل تقدمون حلول مؤسسة مخصصة?' : 'Do you offer custom enterprise solutions?',
      answer:
        locale === 'ar'
          ? 'نعم! مجموعتنا المؤسسية تقدم حلول مخصصة بالكامل للمنظمات الكبيرة. هذا يشمل استخدام عالي الحجم، بنية تحتية مخصصة، خيارات علامة بيضاء، واستشارات استراتيجية لتلبية متطلباتك المحددة.'
          : 'Yes! Our Corporate Package offers fully customized solutions for large organizations. This includes high-volume usage, dedicated infrastructure, white-label options, and strategic consulting to meet your specific requirements.',
    },
    {
      question: locale === 'ar' ? 'ما طرق الدفع التي تقبلونها?' : 'What payment methods do you accept?',
      answer:
        locale === 'ar'
          ? 'نقبل جميع بطاقات الائتمان الرئيسية، والتحويلات المصرفية، ويمكننا استيعاب أوامر الشراء لعملاء المؤسسة. يمكن دفع الخطط السنوية عبر فاتورة للشركات المؤهلة.'
          : 'We accept all major credit cards, bank transfers, and can accommodate purchase orders for enterprise clients. Annual plans can be paid via invoice for qualifying businesses.',
    },
    {
      question: locale === 'ar' ? 'هل يوجد متطلب عقد طويل المدى?' : 'Is there a long-term contract requirement?',
      answer:
        locale === 'ar'
          ? 'لا حاجة لعقود! جميع الخطط شهرية. الخطط السنوية تقدم توفير 20% لكنها غير ملزمة - يمكنك الإلغاء في أي وقت. خطط المؤسسة قد يكون لها شروط مخصصة بناء على احتياجاتك.'
          : 'No contracts required! All plans are month-to-month. Annual plans offer 20% savings but are not binding - you can cancel anytime. Enterprise plans may have custom terms based on your needs.',
    },
  ]

  return (
    <>
      <SEOHead page="pricing" />
      {/* Hero Section */}
      <Section className='relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900 pb-20 pt-32'>
        {/* Background Elements */}
        <div className='absolute inset-0'>
          <div className='absolute left-10 top-20 h-72 w-72 animate-pulse rounded-full bg-blue-500/20 blur-3xl'></div>
          <div className='delay-2000 absolute bottom-10 right-10 h-96 w-96 animate-pulse rounded-full bg-purple-500/20 blur-3xl'></div>
          <div className='absolute left-1/2 top-1/2 h-[800px] w-[800px] -translate-x-1/2 -translate-y-1/2 transform rounded-full bg-gradient-to-r from-blue-600/10 to-purple-600/10 blur-3xl'></div>
        </div>

        <Container className='relative z-10'>
          <div className='mb-20 text-center'>
            {/* Badge */}
            <div className='mb-6 inline-flex items-center rounded-full border border-blue-400/30 bg-blue-500/20 px-4 py-2 text-sm font-medium text-blue-200 backdrop-blur-sm'>
              <Zap className='mr-2 h-4 w-4' />
              {t.pricingPage.trustedBadge}
            </div>

            {/* Main Heading */}
            <h1 className='mb-8 text-6xl font-bold leading-tight text-white md:text-7xl'>
              {t.pricingPage.heroTitle}
              <span className='block bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent'>
                {t.pricingPage.heroTitleHighlight}
              </span>
            </h1>

            {/* Subheading */}
            <p className='mx-auto mb-12 max-w-4xl text-xl leading-relaxed text-blue-100 md:text-2xl'>
              {t.pricingPage.heroDescription}
            </p>

            {/* Stats */}
            <div className='mx-auto mb-12 grid max-w-4xl grid-cols-2 gap-8 md:grid-cols-4'>
              <div className='text-center'>
                <div className='mb-2 text-3xl font-bold text-white'>99.5%</div>
                <div className='text-sm text-blue-200'>{t.pricingPage.stats.uptime}</div>
              </div>
              <div className='text-center'>
                <div className='mb-2 text-3xl font-bold text-white'>50ms</div>
                <div className='text-sm text-blue-200'>{t.pricingPage.stats.responseTime}</div>
              </div>
              <div className='text-center'>
                <div className='mb-2 text-3xl font-bold text-white'>2.5K+</div>
                <div className='text-sm text-blue-200'>{t.pricingPage.stats.activeUsers}</div>
              </div>
              <div className='text-center'>
                <div className='mb-2 text-3xl font-bold text-white'>24/7</div>
                <div className='text-sm text-blue-200'>{t.pricingPage.stats.support}</div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className='flex justify-center'>
              <Button
                size='lg'
                onClick={() => {
                  trackEvent('pricing_hero_cta', 'conversion', 'start_free_trial')
                  setWidgetUrl('https://app.sondos-ai.com/widget/index.html?assistant_id=11466cb8-a726-4a5e-bd20-fa7b30bbd09e')
                  setShowWidget(true)
                }}
                className='bg-gradient-to-r from-[#3d2daa] to-[#6e59cf] px-10 py-4 text-lg font-semibold text-white shadow-xl hover:from-[#6e59cf] hover:to-[#3d2daa] rounded-xl'
              >
                <Star className='mr-2 h-5 w-5' />
                {t.pricingPage.startFreeTrial}
              </Button>
            </div>

            {/* Trust indicators */}
            <div className='mt-8 flex items-center justify-center text-sm text-blue-200'>
              <Check className='mr-2 h-4 w-4' />
              {t.pricingPage.trustIndicators.noCreditCard}
              <span className='mx-3'>•</span>
              <Check className='mr-2 h-4 w-4' />
              {t.pricingPage.trustIndicators.freeTrial}
              <span className='mx-3'>•</span>
              <Check className='mr-2 h-4 w-4' />
              {t.pricingPage.trustIndicators.cancelAnytime}
            </div>
          </div>
        </Container>
      </Section>

      {/* Cost Calculator */}
      <CostCalculator />

      {/* Social Proof & Trust Indicators */}
      <Section className='border-y border-gray-200 bg-white'>
        <Container>
          <div className='py-16 text-center'>
            <h2 className='mb-4 text-3xl font-bold text-gray-900'>
              {t.pricingPage.socialProof.title}
            </h2>
            <p className='mx-auto mb-12 max-w-2xl text-lg text-gray-600'>
              {t.pricingPage.socialProof.subtitle}
            </p>

            {/* Stats Row */}
            <div className='mb-16 grid grid-cols-2 gap-8 md:grid-cols-4'>
              <div className='text-center'>
                <div className='mb-2 text-4xl font-bold text-blue-600'>2,500+</div>
                <div className='text-gray-600'>{t.pricingPage.socialProof.stats.activeUsers}</div>
              </div>
              <div className='text-center'>
                <div className='mb-2 text-4xl font-bold text-green-600'>1M+</div>
                <div className='text-gray-600'>{t.pricingPage.socialProof.stats.callsHandled}</div>
              </div>
              <div className='text-center'>
                <div className='mb-2 text-4xl font-bold text-purple-600'>98%</div>
                <div className='text-gray-600'>{t.pricingPage.socialProof.stats.satisfaction}</div>
              </div>
              <div className='text-center'>
                <div className='mb-2 text-4xl font-bold text-orange-600'>24/7</div>
                <div className='text-gray-600'>{t.pricingPage.socialProof.stats.availability}</div>
              </div>
            </div>

            {/* Testimonials */}
            <div className='mx-auto grid max-w-6xl gap-8 md:grid-cols-3'>
              <div className='rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-50 p-8 shadow-lg'>
                <div className='mb-4 flex items-center'>
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className='h-5 w-5 fill-current text-yellow-400' />
                  ))}
                </div>
                <p className='mb-6 italic text-gray-700'>
                  {locale === 'ar' 
                    ? '"سندس AI زادت كفاءة مكالماتنا بنسبة 150%. عملاؤنا يحبون الردود الفورية ووفرنا بشكل كبير في تكاليف الموظفين."'
                    : '"Sondos AI increased our call efficiency by 150%. Our customers love the instant responses and we\'ve saved significantly on staffing costs."'
                  }
                </p>
                <div className='flex items-center'>
                  <div className={`${locale === 'ar' ? 'ml-4' : 'mr-4'} flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-purple-500 font-bold text-white`}>
                    {locale === 'ar' ? 'أح' : 'AK'}
                  </div>
                  <div>
                    <div className='font-semibold text-gray-900'>
                      {locale === 'ar' ? 'أحمد خان' : 'Ahmed Khan'}
                    </div>
                    <div className='text-sm text-gray-600'>
                      {locale === 'ar' ? 'الرئيس التنفيذي، تك كورب السعودية' : 'CEO, TechCorp Saudi'}
                    </div>
                  </div>
                </div>
              </div>

              <div className='rounded-2xl bg-gradient-to-br from-green-50 to-emerald-50 p-8 shadow-lg'>
                <div className='mb-4 flex items-center'>
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className='h-5 w-5 fill-current text-yellow-400' />
                  ))}
                </div>
                <p className='mb-6 italic text-gray-700'>
                  {locale === 'ar'
                    ? '"العائد على الاستثمار مذهل. انتقلنا من فقدان 40% من المكالمات إلى الرد على 95%. مبيعاتنا زادت بنسبة 60% منذ تطبيق سندس AI."'
                    : '"The ROI is impressive. We went from missing 40% of calls to answering 95%. Our sales have increased by 60% since implementing Sondos AI."'
                  }
                </p>
                <div className='flex items-center'>
                  <div className={`${locale === 'ar' ? 'ml-4' : 'mr-4'} flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-green-500 to-teal-500 font-bold text-white`}>
                    {locale === 'ar' ? 'سف' : 'SF'}
                  </div>
                  <div>
                    <div className='font-semibold text-gray-900'>
                      {locale === 'ar' ? 'سارة فهد' : 'Sarah Fahad'}
                    </div>
                    <div className='text-sm text-gray-600'>
                      {locale === 'ar' ? 'المديرة، الرياض للتجزئة' : 'Director, Riyadh Retail'}
                    </div>
                  </div>
                </div>
              </div>

              <div className='rounded-2xl bg-gradient-to-br from-purple-50 to-pink-50 p-8 shadow-lg'>
                <div className='mb-4 flex items-center'>
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className='h-5 w-5 fill-current text-yellow-400' />
                  ))}
                </div>
                <p className='mb-6 italic text-gray-700'>
                  {locale === 'ar'
                    ? '"التطبيق كان سلساً والذكاء الاصطناعي يتحدث العربية بشكل طبيعي. عملاؤنا لا يستطيعون التمييز بينه وبين الموظفين البشر."'
                    : '"Implementation was smooth and the AI speaks natural Arabic. Our customers can\'t tell the difference from human agents."'
                  }
                </p>
                <div className='flex items-center'>
                  <div className={`${locale === 'ar' ? 'ml-4' : 'mr-4'} flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-purple-500 to-pink-500 font-bold text-white`}>
                    {locale === 'ar' ? 'مر' : 'MR'}
                  </div>
                  <div>
                    <div className='font-semibold text-gray-900'>
                      {locale === 'ar' ? 'محمد رحمن' : 'Mohammed Rahman'}
                    </div>
                    <div className='text-sm text-gray-600'>
                      {locale === 'ar' ? 'المدير، الخليج للخدمات' : 'Manager, Gulf Services'}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Industry logos placeholder */}
            <div className='mt-16 border-t border-gray-200 pt-8'>
              <p className='mb-6 text-sm text-gray-500'>
                {locale === 'ar' 
                  ? 'نثق به الشركات الرائدة في مختلف المجالات'
                  : 'Trusted by leading companies across industries'
                }
              </p>
              <div className='flex items-center justify-center gap-8 opacity-60'>
                <div className='text-2xl font-bold text-gray-400'>
                  {locale === 'ar' ? 'تك كورب' : 'TechCorp'}
                </div>
                <div className='text-2xl font-bold text-gray-400'>
                  {locale === 'ar' ? 'ريتيل برو' : 'RetailPro'}
                </div>
                <div className='text-2xl font-bold text-gray-400'>
                  {locale === 'ar' ? 'سيرفس ماكس' : 'ServiceMax'}
                </div>
                <div className='text-2xl font-bold text-gray-400'>
                  {locale === 'ar' ? 'جلف تك' : 'GulfTech'}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* FAQ Section */}
      <Section className='bg-white'>
        <Container>
          <div className='mb-16 text-center'>
            <div className='mb-6 inline-flex items-center rounded-full bg-orange-100 px-4 py-2 text-sm font-medium text-orange-700'>
              <MessageSquare className={`h-4 w-4 ${locale === 'ar' ? 'ml-2' : 'mr-2'}`} />
              {t.pricingPage.faqBadge}
            </div>
            <h2 className='mb-6 text-4xl font-bold text-gray-900'>
              {t.pricingPage.faqTitle}{' '}
              <span className='bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent'>
                {t.pricingPage.faqTitleHighlight}
              </span>
            </h2>
            <p className='mx-auto max-w-3xl text-xl text-gray-600'>{t.pricingPage.faqSubtitle}</p>
          </div>

          <div className='mx-auto max-w-5xl'>
            <div className='grid gap-8 md:grid-cols-2'>
              {pricingFAQs.map((faq, index) => (
                <div
                  key={index}
                  className='rounded-2xl border border-gray-200 bg-gradient-to-br from-gray-50 to-white p-8 transition-all duration-300 hover:border-blue-200 hover:shadow-xl'
                >
                  <div className='mb-4 flex items-start'>
                    <div className='mr-4 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-gradient-to-r from-blue-600 to-purple-600'>
                      <span className='text-sm font-bold text-white'>Q</span>
                    </div>
                    <h3 className='text-lg font-bold text-gray-900'>{faq.question}</h3>
                  </div>
                  <p className='ml-12 leading-relaxed text-gray-600'>{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>

          <div className='mt-16 text-center'>
            <div className='mx-auto max-w-4xl rounded-3xl bg-gradient-to-r from-blue-50 to-purple-50 p-12'>
              <h3 className='mb-4 text-2xl font-bold text-gray-900'>
                {t.pricingPage.stillHaveQuestions}
              </h3>
              <p className='mb-8 text-lg text-gray-600'>{t.pricingPage.expertTeamHelp}</p>
              <div className='flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6'>
                <Button
                  href="https://app.sondos-ai.com/"
                  external={true}
                  size='lg'
                  onClick={() => trackEvent('faq_contact_click', 'engagement', 'contact_sales')}
                  className='bg-gradient-to-r from-[#3d2daa] to-[#6e59cf] px-8 py-4 text-white hover:from-[#6e59cf] hover:to-[#3d2daa]'
                >
                  <MessageSquare className={`h-5 w-5 ${locale === 'ar' ? 'ml-2' : 'mr-2'}`} />
                  {t.pricingPage.contactSales}
                </Button>
                <Button
                  href="https://app.sondos-ai.com/"
                  external={true}
                  size='lg'
                  variant='outline'
                  onClick={() => trackEvent('faq_demo_click', 'engagement', 'book_demo')}
                  className='border-2 border-[#3d2daa] px-8 py-4 text-[#3d2daa] hover:bg-blue-50'
                >
                  <Phone className={`h-5 w-5 ${locale === 'ar' ? 'ml-2' : 'mr-2'}`} />
                  {t.pricingPage.bookDemo}
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Final CTA */}
      <Section className='relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900 text-white'>
        {/* Background Effects */}
        <div className='absolute inset-0'>
          <div className='absolute left-0 top-0 h-96 w-96 rounded-full bg-blue-500/20 blur-3xl'></div>
          <div className='absolute bottom-0 right-0 h-96 w-96 rounded-full bg-purple-500/20 blur-3xl'></div>
        </div>

        <Container className='relative z-10'>
          <div className='mx-auto max-w-5xl py-20 text-center'>
            <div className='mb-8 inline-flex items-center rounded-full border border-blue-400/30 bg-blue-500/20 px-4 py-2 text-sm font-medium text-blue-200 backdrop-blur-sm'>
              <Zap className={`h-4 w-4 ${locale === 'ar' ? 'ml-2' : 'mr-2'}`} />
              {t.pricingPage.joinRevolution}
            </div>

            <h2 className='mb-8 text-5xl font-bold leading-tight md:text-6xl'>
              {t.pricingPage.readyToTransform}{' '}
              <span className='bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent'>
                {t.pricingPage.business}
              </span>
              ?
            </h2>

            <p className='mx-auto mb-12 max-w-4xl text-xl leading-relaxed text-blue-100 md:text-2xl'>
              {t.pricingPage.finalSubtitle}
            </p>

            {/* CTA Buttons */}
            <div className='mb-12 flex flex-col items-center justify-center gap-6 sm:flex-row'>
              <Button
                href="https://app.sondos-ai.com/widget/index.html?assistant_id=11466cb8-a726-4a5e-bd20-fa7b30bbd09e"
                external={true}
                size='lg'
                onClick={() => trackEvent('pricing_final_cta', 'conversion', 'start_free_trial')}
                className='bg-gradient-to-r from-[#3d2daa] to-[#6e59cf] px-12 py-5 text-lg font-semibold text-white shadow-2xl hover:from-[#6e59cf] hover:to-[#3d2daa]'
              >
                <Star className={`h-6 w-6 ${locale === 'ar' ? 'ml-3' : 'mr-3'}`} />
                {t.pricingPage.startFreeTrial}
              </Button>
              <Button
                href="https://app.sondos-ai.com/"
                external={true}
                size='lg'
                onClick={() => trackEvent('pricing_final_cta', 'engagement', 'speak_to_sales')}
                className='border-2 border-white/30 bg-white/10 px-12 py-5 text-lg font-semibold text-white backdrop-blur-sm hover:bg-white/20'
              >
                <Users className={`h-6 w-6 ${locale === 'ar' ? 'ml-3' : 'mr-3'}`} />
                {t.pricingPage.speakToSales}
              </Button>
            </div>

            {/* Trust indicators */}
            <div className='mx-auto grid max-w-3xl grid-cols-2 gap-8 text-center md:grid-cols-4'>
              <div className='flex flex-col items-center'>
                <Check className='mb-2 h-6 w-6 text-green-400' />
                <span className='text-sm text-blue-200'>
                  {t.pricingPage.finalTrust.noCreditCard}
                </span>
              </div>
              <div className='flex flex-col items-center'>
                <Check className='mb-2 h-6 w-6 text-green-400' />
                <span className='text-sm text-blue-200'>{t.pricingPage.finalTrust.freeTrial}</span>
              </div>
              <div className='flex flex-col items-center'>
                <Check className='mb-2 h-6 w-6 text-green-400' />
                <span className='text-sm text-blue-200'>{t.pricingPage.finalTrust.setupIn60}</span>
              </div>
              <div className='flex flex-col items-center'>
                <Check className='mb-2 h-6 w-6 text-green-400' />
                <span className='text-sm text-blue-200'>
                  {t.pricingPage.finalTrust.cancelAnytime}
                </span>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Widget */}
      {showWidget && (
        <div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50'>
          <div className='bg-white rounded-lg shadow-lg max-w-4xl w-full mx-4 max-h-[90vh] overflow-hidden'>
            <div className='flex justify-end p-4'>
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
              className='w-full h-[600px] border-0'
              title="Sondos AI Widget"
              allow="fullscreen; microphone; camera; autoplay; encrypted-media"
            />
          </div>
        </div>
      )}
    </>
  )
}
