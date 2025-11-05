import Container from '@/components/Container'
import Section from '@/components/Section'
import { useLanguage } from '@/hooks/useLanguage'
import SEOHead from '@/components/SEOHead'
import { useInView } from 'react-intersection-observer'
import { 
  Sparkles,
  Phone,
  DollarSign,
  Clock,
  Globe,
  BarChart3,
  Link2,
  PhoneCall,
  Building2,
  Stethoscope,
  UtensilsCrossed,
  ShoppingBag,
  Settings,
  MessageSquare,
  CheckCircle2,
  PlayCircle
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useState } from 'react'

export default function About() {
  const { locale } = useLanguage()
  const isArabic = locale === 'ar'
  const [showWidget, setShowWidget] = useState(false)
  const [widgetUrl, setWidgetUrl] = useState('')

  const { ref: heroRef, inView: heroInView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  })

  const { ref: featuresRef, inView: featuresInView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  })

  const { ref: benefitsRef, inView: benefitsInView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  })

  const { ref: useCasesRef, inView: useCasesInView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  })

  const { ref: stepsRef, inView: stepsInView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  })

  const benefits = [
    {
      icon: Clock,
      title: { ar: 'رد فوري على المكالمات 24/7', en: 'Instant response to calls 24/7' }
    },
    {
      icon: DollarSign,
      title: { ar: 'تقليل التكلفة التشغيلية حتى 70%', en: 'Reduce operating costs by up to 70%' }
    },
    {
      icon: Sparkles,
      title: { ar: 'تحسين سرعة الرد وتجربة العميل', en: 'Improve response speed and customer experience' }
    },
    {
      icon: Globe,
      title: { ar: 'دعم للهجات العربية الخليجية', en: 'Support for Gulf Arabic dialects' }
    },
    {
      icon: BarChart3,
      title: { ar: 'تقارير وتحليل محادثات دقيقة', en: 'Accurate conversation reports and analysis' }
    },
    {
      icon: Link2,
      title: { ar: 'تكامل سهل مع أنظمة الـCRM ومراكز الاتصال', en: 'Easy integration with CRM and call center systems' }
    }
  ]

  const useCases = [
    { 
      icon: PhoneCall, 
      name: { ar: 'مراكز اتصال وخدمة عملاء', en: 'Call centers and customer service' } 
    },
    { 
      icon: Building2, 
      name: { ar: 'البنوك والتأمين', en: 'Banks and insurance' } 
    },
    { 
      icon: UtensilsCrossed, 
      name: { ar: 'المطاعم والتوصيل', en: 'Restaurants and delivery' } 
    },
    { 
      icon: Stethoscope, 
      name: { ar: 'العيادات والمستشفيات', en: 'Clinics and hospitals' } 
    },
    { 
      icon: ShoppingBag, 
      name: { ar: 'شركات التجزئة والخدمات', en: 'Retail and service companies' } 
    }
  ]

  const steps = [
    {
      number: '1',
      icon: Settings,
      title: { ar: 'تفعيل النظام وربطه برقمك', en: 'Activate the system and link it to your number' }
    },
    {
      number: '2',
      icon: MessageSquare,
      title: { ar: 'تدريب الذكاء الاصطناعي على خدماتك', en: 'Train AI on your services' }
    },
    {
      number: '3',
      icon: Phone,
      title: { ar: 'استقبال المكالمات والرد ذاتياً', en: 'Receive calls and respond automatically' }
    },
    {
      number: '4',
      icon: BarChart3,
      title: { ar: 'تقارير فورية وتحليل أداء', en: 'Instant reports and performance analysis' }
    }
  ]

  return (
    <>
      <SEOHead page="about" />
      <div className='min-h-screen bg-gradient-to-b from-gray-50 to-white'>
        {/* Hero Section */}
        <Section className='py-20 lg:py-28 bg-gradient-to-br from-[#eef2ff] via-white to-[#f3ecff] relative overflow-hidden'>
          <div className='absolute inset-0 opacity-40'>
            <div className='absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-[#3d2daa] to-[#6e59cf] rounded-full blur-3xl'></div>
            <div className='absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-br from-[#6e59cf] to-[#ff443b] rounded-full blur-3xl'></div>
          </div>
          <Container>
            <div 
              ref={heroRef}
              className={`
                relative z-10 mx-auto max-w-5xl text-center
                transition-all duration-1000 ease-out
                ${heroInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
              `}
            >
              <h1 className='mb-6 text-4xl font-bold text-gray-900 md:text-5xl lg:text-6xl leading-tight'>
                {isArabic ? 'مستقبل خدمة العملاء يبدأ هنا' : 'The Future of Customer Service Starts Here'}
              </h1>
              <p className='mb-8 text-xl md:text-2xl font-semibold text-gray-700 leading-relaxed'>
                {isArabic 
                  ? 'حوّل مكالمات عملائك إلى تجربة ذكية وسريعة بدعم الذكاء الاصطناعي'
                  : 'Transform your customer calls into a smart and fast experience with AI support'}
              </p>
              <div className='mb-12 mx-auto max-w-4xl'>
                <p className='text-lg md:text-xl text-gray-600 leading-relaxed'>
                  {isArabic
                    ? 'Sondos-AI هي منصة ذكاء اصطناعي صوتية تُدير مكالمات العملاء بدلًا من الموظفين، ترد على الأسئلة، تجمع البيانات، وتحوّل كل تفاعل إلى فرصة نجاح—بدقة وجودة محادثة بشرية.'
                    : 'Sondos-AI is a voice AI platform that manages customer calls instead of employees, answers questions, collects data, and turns every interaction into a success opportunity—with the accuracy and quality of human conversation.'}
                </p>
              </div>
              
              <div className='flex flex-col sm:flex-row gap-4 justify-center items-center'>
                <Button
                  size="lg"
                  className='group relative bg-gradient-to-r from-[#3d2daa] to-[#6e59cf] hover:from-[#6e59cf] hover:to-[#3d2daa] text-white font-bold px-8 py-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 text-lg overflow-hidden'
                  onClick={() => {
                    setWidgetUrl('https://app.sondos-ai.com/widget/index.html?assistant_id=11466cb8-a726-4a5e-bd20-fa7b30bbd09e')
                    setShowWidget(true)
                  }}
                >
                  <div className='flex items-center gap-2 relative z-10'>
                    <Sparkles className='h-5 w-5 group-hover:scale-110 transition-transform' />
                    <span>{isArabic ? 'ابدأ تجربتك المجانية' : 'Start Your Free Trial'}</span>
                  </div>
                  <div className='absolute inset-0 bg-gradient-to-r from-[#ff443b] to-[#3d2daa] opacity-0 group-hover:opacity-100 transition-opacity duration-300' />
                </Button>
                
                <Button
                  variant="secondary"
                  size="lg"
                  className='bg-white border-2 border-[#3d2daa] text-[#3d2daa] hover:bg-[#eef2ff] transition-all duration-300 hover:-translate-y-1 font-bold px-8 py-6 rounded-xl shadow-md hover:shadow-lg text-lg'
                  onClick={() => {
                    setWidgetUrl('https://app.sondos-ai.com/widget/index.html?assistant_id=11466cb8-a726-4a5e-bd20-fa7b30bbd09e')
                    setShowWidget(true)
                  }}
                >
                  <PlayCircle className='h-5 w-5 ml-2' />
                  {isArabic ? 'احجز عرض تجريبي' : 'Book a Demo'}
                </Button>
              </div>
            </div>
          </Container>
        </Section>

        {/* What We Offer Section */}
        <Section className='py-16 bg-white'>
          <Container>
            <div 
              ref={featuresRef}
              className={`
                text-center max-w-4xl mx-auto
                transition-all duration-1000 ease-out
                ${featuresInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
              `}
            >
              <h2 className='mb-6 text-3xl font-bold text-gray-900 md:text-4xl'>
                🎯 {isArabic ? 'ماذا نقدم؟' : 'What Do We Offer?'}
              </h2>
              <div className='p-8 bg-gradient-to-br from-[#eef2ff] to-[#f3ecff] rounded-2xl border-2 border-[#3d2daa]/20 shadow-lg'>
                <p className='text-xl md:text-2xl font-semibold text-gray-900 leading-relaxed'>
                  {isArabic
                    ? 'ذكاء اصطناعي يتحدث ويفهم بلهجات عربية لإدارة المكالمات، الدعم الفني، والمبيعات على مدار الساعة'
                    : 'AI that speaks and understands in Arabic dialects to manage calls, technical support, and sales 24/7'}
                </p>
              </div>
            </div>
          </Container>
        </Section>

        {/* Why Choose Us Section */}
        <Section className='py-16 bg-gradient-to-b from-gray-50 to-white'>
          <Container>
            <div 
              ref={benefitsRef}
              className={`
                transition-all duration-1000 ease-out
                ${benefitsInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
              `}
            >
              <div className='mb-12 text-center'>
                <h2 className='mb-4 text-3xl font-bold text-gray-900 md:text-4xl'>
                  ⭐ {isArabic ? 'لماذا تختار Sondos-AI؟' : 'Why Choose Sondos-AI?'}
                </h2>
              </div>
              <div className='grid gap-6 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto'>
                {benefits.map((benefit, index) => (
                  <div
                    key={index}
                    className='group p-6 rounded-2xl bg-white border-2 border-gray-200 hover:border-[#3d2daa] shadow-md hover:shadow-xl transition-all duration-300'
                    style={{ transitionDelay: `${index * 100}ms` }}
                  >
                    <div className='flex items-start gap-4'>
                      <div className='flex-shrink-0 w-14 h-14 bg-gradient-to-br from-[#3d2daa] to-[#6e59cf] rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform'>
                        <benefit.icon className='h-7 w-7 text-white' />
                      </div>
                      <div className='flex-1'>
                        <p className='text-base font-semibold text-gray-900 leading-relaxed'>
                          {benefit.title[isArabic ? 'ar' : 'en']}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Container>
        </Section>

        {/* Use Cases Section */}
        <Section className='py-16 bg-white'>
          <Container>
            <div 
              ref={useCasesRef}
              className={`
                transition-all duration-1000 ease-out
                ${useCasesInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
              `}
            >
              <div className='mb-12 text-center'>
                <h2 className='mb-4 text-3xl font-bold text-gray-900 md:text-4xl'>
                  💡 {isArabic ? 'حالات الاستخدام' : 'Use Cases'}
                </h2>
              </div>
              <div className='grid gap-6 md:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto'>
                {useCases.map((useCase, index) => (
                  <div
                    key={index}
                    className='flex items-center gap-4 p-6 rounded-2xl bg-gradient-to-br from-[#eef2ff] to-white border-2 border-[#3d2daa]/20 hover:border-[#3d2daa] shadow-md hover:shadow-lg transition-all duration-300'
                    style={{ transitionDelay: `${index * 100}ms` }}
                  >
                    <div className='flex-shrink-0 w-14 h-14 bg-gradient-to-br from-[#3d2daa] to-[#6e59cf] rounded-xl flex items-center justify-center'>
                      <useCase.icon className='h-7 w-7 text-white' />
                    </div>
                    <p className='text-base font-semibold text-gray-900'>
                      {useCase.name[isArabic ? 'ar' : 'en']}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Container>
        </Section>

        {/* How It Works Section */}
        <Section className='py-16 bg-gradient-to-b from-gray-50 to-white'>
          <Container>
            <div 
              ref={stepsRef}
              className={`
                transition-all duration-1000 ease-out
                ${stepsInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
              `}
            >
              <div className='mb-12 text-center'>
                <h2 className='mb-4 text-3xl font-bold text-gray-900 md:text-4xl'>
                  🧠 {isArabic ? 'كيف يعمل النظام؟' : 'How Does the System Work?'}
                </h2>
              </div>
              <div className='grid gap-6 md:grid-cols-2 lg:grid-cols-4 max-w-6xl mx-auto'>
                {steps.map((step, index) => (
                  <div
                    key={index}
                    className='relative p-6 rounded-2xl bg-white border-2 border-gray-200 hover:border-[#3d2daa] shadow-md hover:shadow-xl transition-all duration-300 group'
                    style={{ transitionDelay: `${index * 100}ms` }}
                  >
                    <div className='absolute -top-4 -right-4 w-12 h-12 bg-gradient-to-br from-[#3d2daa] to-[#6e59cf] rounded-full flex items-center justify-center shadow-lg'>
                      <span className='text-2xl font-bold text-white'>{step.number}</span>
                    </div>
                    <div className='flex flex-col items-center text-center pt-4'>
                      <div className='w-16 h-16 bg-gradient-to-br from-[#eef2ff] to-[#f3ecff] rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform'>
                        <step.icon className='h-8 w-8 text-[#3d2daa]' />
                      </div>
                      <p className='text-base font-semibold text-gray-900 leading-relaxed'>
                        {step.title[isArabic ? 'ar' : 'en']}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Container>
        </Section>

        {/* CTA Section */}
        <Section className='py-20 bg-gradient-to-br from-[#3d2daa] via-[#6e59cf] to-[#3d2daa] text-white relative overflow-hidden'>
          <div className='absolute inset-0 opacity-10'>
            <div className='absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl'></div>
            <div className='absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl'></div>
          </div>
          <Container>
            <div className='relative z-10 text-center max-w-4xl mx-auto space-y-8'>
              <h2 className='text-4xl font-bold md:text-5xl mb-6'>
                {isArabic ? 'ابدأ الآن وحوّل مكالماتك إلى نجاحات! 🚀' : 'Start Now and Turn Your Calls Into Success! 🚀'}
              </h2>
              
              <div className='grid md:grid-cols-3 gap-6 mb-8'>
                <div className='p-6 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20'>
                  <CheckCircle2 className='h-10 w-10 mx-auto mb-3 text-white' />
                  <p className='font-semibold text-lg'>{isArabic ? 'جودة بشرية' : 'Human Quality'}</p>
                </div>
                <div className='p-6 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20'>
                  <CheckCircle2 className='h-10 w-10 mx-auto mb-3 text-white' />
                  <p className='font-semibold text-lg'>{isArabic ? 'توفير 70% تكلفة' : '70% Cost Savings'}</p>
                </div>
                <div className='p-6 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20'>
                  <CheckCircle2 className='h-10 w-10 mx-auto mb-3 text-white' />
                  <p className='font-semibold text-lg'>{isArabic ? 'عمل 24/7' : '24/7 Operation'}</p>
                </div>
              </div>

              <Button
                size="lg"
                className='bg-white text-[#3d2daa] hover:bg-gray-100 font-bold px-10 py-6 rounded-xl shadow-2xl hover:scale-105 transition-all text-xl'
                onClick={() => {
                  setWidgetUrl('https://app.sondos-ai.com/widget/index.html?assistant_id=11466cb8-a726-4a5e-bd20-fa7b30bbd09e')
                  setShowWidget(true)
                }}
              >
                <Sparkles className='h-6 w-6 ml-2' />
                {isArabic ? 'ابدأ تجربتك المجانية الآن' : 'Start Your Free Trial Now'}
              </Button>
            </div>
          </Container>
        </Section>
      </div>

      {showWidget && (
        <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm' onClick={() => setShowWidget(false)}>
          <div className='relative w-full max-w-2xl h-[80vh] bg-white rounded-2xl shadow-2xl' onClick={e => e.stopPropagation()}>
            <button
              onClick={() => setShowWidget(false)}
              className='absolute -top-4 -right-4 w-10 h-10 bg-red-500 hover:bg-red-600 text-white rounded-full flex items-center justify-center shadow-lg z-10 transition-colors'
              aria-label='Close'
            >
              ✕
            </button>
            <iframe
              src={widgetUrl}
              className='w-full h-full rounded-2xl'
              title='Sondos AI Demo'
            />
          </div>
        </div>
      )}
    </>
  )
}
