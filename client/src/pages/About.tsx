import Container from '@/components/Container'
import Section from '@/components/Section'
import { useLanguage } from '@/hooks/useLanguage'
import SEOHead from '@/components/SEOHead'
import { 
  Sparkles,
  TrendingUp,
  Mic,
  BarChart3,
  CheckCircle2,
  MessageCircle,
  Users,
  Lightbulb,
  Zap,
  Clock,
  Target,
  Brain,
  Phone,
  Calendar,
  Heart,
  Scissors,
  Dumbbell,
  Home,
  Briefcase,
  GraduationCap,
  Building2,
  HelpCircle
} from 'lucide-react'

export default function About() {
  const { locale } = useLanguage()
  const isArabic = locale === 'ar'

  const beliefs = [
    {
      icon: Sparkles,
      text: { ar: 'المستقبل للتواصل الذكي', en: 'The future belongs to intelligent communication' }
    },
    {
      icon: Phone,
      text: { ar: 'المكالمات أهم قناة بيع', en: 'Calls are the most important sales channel' }
    },
    {
      icon: MessageCircle,
      text: { ar: 'السوق العربي يحتاج حلول بلغته ولهجته', en: 'The Arabic market needs solutions in its language and dialect' }
    }
  ]

  const faqs = [
    {
      question: { ar: 'هل الذكاء الصوتي فعلاً يفهم ويتكلم طبيعي؟', en: 'Does voice AI really understand and speak naturally?' },
      answer: { ar: 'نعم. الذكاء يفهم سياق الكلام ويرد بصوت طبيعي عربي.', en: 'Yes. The AI understands context and responds with natural Arabic voice.' }
    },
    {
      question: { ar: 'هل يقدر يحجز مواعيد؟', en: 'Can it book appointments?' },
      answer: { ar: 'أكيد — يربط مع نظام مواعيدك ويأكد الحجز.', en: 'Of course — it connects with your appointment system and confirms bookings.' }
    },
    {
      question: { ar: 'هل يحتاج تدريب؟', en: 'Does it need training?' },
      answer: { ar: 'ولا دقيقة تدريب — جاهز للاستخدام.', en: 'Not even a minute of training — ready to use.' }
    },
    {
      question: { ar: 'هل يشتغل مع الواتساب أو SMS؟', en: 'Does it work with WhatsApp or SMS?' },
      answer: { ar: 'نعم، تذكيرات ومتابعات متعددة القنوات.', en: 'Yes, multi-channel reminders and follow-ups.' }
    },
    {
      question: { ar: 'كيف أبدأ؟', en: 'How do I start?' },
      answer: { ar: 'سجّل، جرّب الخدمة مجانًا، وحدد سيناريو المكالمات… والباقي علينا.', en: 'Sign up, try the service for free, define your call scenario… and leave the rest to us.' }
    }
  ]

  const features = [
    {
      icon: Mic,
      title: { ar: 'صوت طبيعي يفهم اللهجة', en: 'Natural voice that understands dialects' }
    },
    {
      icon: BarChart3,
      title: { ar: 'تتبع وتحليل للنتائج', en: 'Tracking and analytics' }
    },
    {
      icon: Target,
      title: { ar: 'تخصيص سيناريو المكالمات', en: 'Customize call scenarios' }
    },
    {
      icon: Zap,
      title: { ar: 'تجاوب فوري مع العملاء', en: 'Instant customer response' }
    },
    {
      icon: Calendar,
      title: { ar: 'إدارة مواعيد وحجوزات', en: 'Appointment and booking management' }
    },
    {
      icon: Brain,
      title: { ar: 'ذكاء يكشف نية العميل', en: 'AI detects customer intent' }
    },
    {
      icon: Phone,
      title: { ar: 'حملات اتصال تلقائية', en: 'Automated calling campaigns' }
    },
    {
      icon: Clock,
      title: { ar: 'عمل على مدار 24/7', en: '24/7 operation' }
    }
  ]

  const useCases = [
    { icon: Heart, name: { ar: 'العيادات', en: 'Clinics' } },
    { icon: Home, name: { ar: 'العقارات', en: 'Real Estate' } },
    { icon: Scissors, name: { ar: 'الصالونات', en: 'Salons' } },
    { icon: GraduationCap, name: { ar: 'مراكز التدريب', en: 'Training Centers' } },
    { icon: Briefcase, name: { ar: 'الصيانة والخدمات', en: 'Maintenance & Services' } },
    { icon: Dumbbell, name: { ar: 'النوادي الرياضية', en: 'Fitness Clubs' } },
    { icon: Building2, name: { ar: 'شركات التسويق', en: 'Marketing Companies' } }
  ]

  return (
    <>
      <SEOHead page="about" />
      <div className='min-h-screen bg-gradient-to-b from-gray-50 to-white'>
        {/* Hero Section */}
        <Section className='py-16 lg:py-20'>
          <Container>
            <div className='mx-auto max-w-4xl text-center'>
              <h1 className='mb-6 text-4xl font-bold text-gray-900 md:text-5xl lg:text-6xl'>
                {isArabic ? 'من نحن — Sondos AI' : 'About Us — Sondos AI'}
              </h1>
              <div className='space-y-6 text-lg leading-relaxed text-gray-700 md:text-xl'>
                <p>
                  {isArabic
                    ? 'نعيد تعريف طريقة الشركات في التواصل مع العملاء.'
                    : 'We redefine how companies communicate with customers.'}
                </p>
                <p>
                  {isArabic
                    ? 'نحن منصة ذكاء صوتي عربي تساعدك تتواصل مع عملائك، تحجز مواعيد، وتغلق مبيعات — بدون موظفين وبدون إدارة يدويّة.'
                    : 'We are an Arabic voice AI platform that helps you communicate with customers, book appointments, and close sales — without employees and without manual management.'}
                </p>
                <p className='font-semibold text-gray-900'>
                  {isArabic
                    ? 'بفريق تقني وخبرة في الذكاء الاصطناعي والأعمال، هدفنا بسيط:'
                    : 'With a technical team and expertise in AI and business, our goal is simple:'}
                </p>
                <p className='text-2xl font-bold text-primary'>
                  {isArabic
                    ? 'نجعل كل شركة عندها موظف مبيعات يعمل 24/7 — بدون راتب.'
                    : 'Make every company have a sales employee working 24/7 — without salary.'}
                </p>
              </div>
            </div>
          </Container>
        </Section>

        {/* Beliefs Section */}
        <Section className='py-16 bg-white'>
          <Container>
            <div className='mb-12 text-center'>
              <h2 className='mb-4 text-3xl font-bold text-gray-900 md:text-4xl'>
                {isArabic ? 'نؤمن أن:' : 'We Believe That:'}
              </h2>
            </div>
            <div className='mx-auto max-w-3xl space-y-4'>
              {beliefs.map((belief, index) => (
                <div
                  key={index}
                  className='flex items-center gap-4 rounded-2xl bg-gradient-to-r from-blue-50 to-purple-50 p-6 shadow-sm border border-blue-100 hover:border-blue-300 transition-all'
                >
                  <div className='flex-shrink-0 w-14 h-14 bg-gradient-to-br from-primary to-purple-600 rounded-xl flex items-center justify-center'>
                    <belief.icon className='h-7 w-7 text-white' />
                  </div>
                  <p className='text-xl font-semibold text-gray-900'>
                    {belief.text[isArabic ? 'ar' : 'en']}
                  </p>
                </div>
              ))}
              <div className='mt-8 text-center p-6 bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl border border-green-200'>
                <p className='text-2xl font-bold text-primary'>
                  {isArabic ? 'وهذا بالضبط ما نوفّره ✅' : 'And this is exactly what we provide ✅'}
                </p>
              </div>
            </div>
          </Container>
        </Section>

        {/* FAQ Section */}
        <Section className='py-16 bg-gradient-to-b from-white to-gray-50'>
          <Container>
            <div className='mb-12 text-center'>
              <h2 className='mb-4 text-3xl font-bold text-gray-900 md:text-4xl'>
                {isArabic ? '❓ الأسئلة الشائعة' : '❓ Frequently Asked Questions'}
              </h2>
            </div>
            <div className='mx-auto max-w-4xl space-y-6'>
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className='rounded-2xl bg-white p-6 shadow-md border border-gray-200 hover:shadow-lg transition-shadow'
                >
                  <div className='flex items-start gap-4 mb-4'>
                    <HelpCircle className='h-6 w-6 text-primary flex-shrink-0 mt-1' />
                    <h3 className='text-xl font-bold text-gray-900'>
                      {faq.question[isArabic ? 'ar' : 'en']}
                    </h3>
                  </div>
                  <p className='text-lg text-gray-700 leading-relaxed pl-10'>
                    {faq.answer[isArabic ? 'ar' : 'en']}
                  </p>
                </div>
              ))}
            </div>
          </Container>
        </Section>

        {/* Features Section */}
        <Section className='py-16 bg-white'>
          <Container>
            <div className='mb-12 text-center'>
              <h2 className='mb-4 text-3xl font-bold text-gray-900 md:text-4xl'>
                {isArabic ? '⚙️ المزايا' : '⚙️ Features'}
              </h2>
              <p className='text-xl text-gray-600'>
                {isArabic
                  ? 'كل ما تحتاجه لتنمية عملك بدون موظفين إضافيين:'
                  : 'Everything you need to grow your business without additional employees:'}
              </p>
            </div>
            <div className='grid gap-6 md:grid-cols-2 lg:grid-cols-4'>
              {features.map((feature, index) => (
                <div
                  key={index}
                  className='group text-center p-6 rounded-2xl bg-gradient-to-br from-blue-50 to-purple-50 border border-blue-100 hover:border-blue-300 hover:shadow-lg transition-all'
                >
                  <div className='w-16 h-16 bg-gradient-to-br from-primary to-purple-600 rounded-2xl flex items-center justify-center mb-4 mx-auto group-hover:scale-110 transition-transform'>
                    <feature.icon className='h-8 w-8 text-white' />
                  </div>
                  <p className='text-base font-semibold text-gray-900'>
                    {feature.title[isArabic ? 'ar' : 'en']}
                  </p>
                </div>
              ))}
            </div>
          </Container>
        </Section>

        {/* Use Cases Section */}
        <Section className='py-16 bg-gradient-to-b from-gray-50 to-white'>
          <Container>
            <div className='mb-12 text-center'>
              <h2 className='mb-4 text-3xl font-bold text-gray-900 md:text-4xl'>
                {isArabic ? '🏆 الاستخدامات' : '🏆 Use Cases'}
              </h2>
              <p className='text-xl text-gray-600 mb-4'>
                {isArabic ? 'يستخدم في:' : 'Used in:'}
              </p>
            </div>
            <div className='grid gap-4 grid-cols-2 md:grid-cols-3 lg:grid-cols-4 mb-12'>
              {useCases.map((useCase, index) => (
                <div
                  key={index}
                  className='flex items-center gap-3 p-4 rounded-xl bg-white shadow-sm border border-gray-200 hover:shadow-md transition-all'
                >
                  <div className='flex-shrink-0 w-12 h-12 bg-gradient-to-br from-primary to-purple-600 rounded-lg flex items-center justify-center'>
                    <useCase.icon className='h-6 w-6 text-white' />
                  </div>
                  <span className='text-sm font-semibold text-gray-900'>
                    {useCase.name[isArabic ? 'ar' : 'en']}
                  </span>
                </div>
              ))}
            </div>
            <div className='text-center p-6 bg-gradient-to-r from-blue-100 to-purple-100 rounded-2xl border-2 border-blue-200'>
              <p className='text-xl font-bold text-gray-900'>
                {isArabic
                  ? 'أي مشروع يعتمد على التواصل = يناسبه نظامنا'
                  : 'Any project that depends on communication = our system suits it'}
              </p>
            </div>
          </Container>
        </Section>

        {/* CTA Section */}
        <Section className='py-20 bg-gradient-to-br from-primary via-purple-600 to-blue-700 text-white relative overflow-hidden'>
          <div className='absolute inset-0 opacity-10'>
            <div className='absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl'></div>
            <div className='absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl'></div>
          </div>
          <Container>
            <div className='relative z-10 text-center max-w-4xl mx-auto space-y-8'>
              <div className='space-y-4'>
                <h2 className='text-4xl font-bold md:text-5xl mb-4'>
                  {isArabic ? 'خل الذكاء يصير موظفك الأفضل 🔥' : 'Make AI Your Best Employee 🔥'}
                </h2>
                <p className='text-2xl font-semibold text-white/90'>
                  {isArabic 
                    ? 'يتصل — يقنع — يحجز — يتابع… تلقائيًا'
                    : 'Calls — Persuades — Books — Follows up… Automatically'}
                </p>
              </div>

              <div className='grid grid-cols-2 md:grid-cols-4 gap-4 py-8'>
                <div className='p-4 bg-white/10 backdrop-blur-sm rounded-xl'>
                  <CheckCircle2 className='h-8 w-8 mx-auto mb-2 text-white' />
                  <p className='font-semibold'>{isArabic ? 'صوت طبيعي' : 'Natural Voice'}</p>
                </div>
                <div className='p-4 bg-white/10 backdrop-blur-sm rounded-xl'>
                  <CheckCircle2 className='h-8 w-8 mx-auto mb-2 text-white' />
                  <p className='font-semibold'>{isArabic ? 'يفهم اللهجة' : 'Understands Dialect'}</p>
                </div>
                <div className='p-4 bg-white/10 backdrop-blur-sm rounded-xl'>
                  <CheckCircle2 className='h-8 w-8 mx-auto mb-2 text-white' />
                  <p className='font-semibold'>{isArabic ? 'يحجز مواعيد' : 'Books Appointments'}</p>
                </div>
                <div className='p-4 bg-white/10 backdrop-blur-sm rounded-xl'>
                  <CheckCircle2 className='h-8 w-8 mx-auto mb-2 text-white' />
                  <p className='font-semibold'>{isArabic ? 'يزيد مبيعاتك' : 'Increases Sales'}</p>
                </div>
              </div>

              <div className='space-y-4'>
                <p className='text-2xl font-bold mb-6'>
                  {isArabic ? 'جرّبه الآن مجانًا 👇' : 'Try it Now for Free 👇'}
                </p>
                <a
                  href='/'
                  className='inline-flex items-center justify-center gap-3 rounded-xl bg-white px-10 py-5 text-xl font-bold text-primary transition-all hover:scale-105 hover:shadow-2xl'
                >
                  <Sparkles className='h-6 w-6' />
                  {isArabic ? 'ابدأ تجربتك' : 'Start Your Trial'}
                </a>
              </div>

              <div className='pt-8 space-y-3'>
                <p className='text-xl font-semibold text-white/90 mb-4'>
                  {isArabic ? 'خلال أول أسبوع:' : 'Within the first week:'}
                </p>
                <div className='grid md:grid-cols-3 gap-4 text-left'>
                  <div className='flex items-center gap-3 bg-white/10 backdrop-blur-sm p-4 rounded-xl'>
                    <CheckCircle2 className='h-6 w-6 flex-shrink-0 text-green-300' />
                    <span className='font-medium'>{isArabic ? 'زيادة الحجوزات' : 'Increased Bookings'}</span>
                  </div>
                  <div className='flex items-center gap-3 bg-white/10 backdrop-blur-sm p-4 rounded-xl'>
                    <CheckCircle2 className='h-6 w-6 flex-shrink-0 text-green-300' />
                    <span className='font-medium'>{isArabic ? 'استعادة عملاء خامدين' : 'Recover Inactive Customers'}</span>
                  </div>
                  <div className='flex items-center gap-3 bg-white/10 backdrop-blur-sm p-4 rounded-xl'>
                    <CheckCircle2 className='h-6 w-6 flex-shrink-0 text-green-300' />
                    <span className='font-medium'>{isArabic ? 'توفير وقت موظفيك' : 'Save Your Staff Time'}</span>
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </Section>
      </div>
    </>
  )
}
