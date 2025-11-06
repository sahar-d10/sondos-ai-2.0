import Container from '@/components/Container'
import Section from '@/components/Section'
import { useLanguage } from '@/hooks/useLanguage'
import SEOHead from '@/components/SEOHead'
import { useInView } from 'react-intersection-observer'
import { 
  Sparkles,
  Target,
  Eye,
  Award,
  MessageSquare,
  Globe,
  Phone,
  FileText,
  Link2,
  Settings,
  CheckCircle2,
  Lightbulb,
  Heart,
  Shield,
  Users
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

  const { ref: valuesRef, inView: valuesInView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  })

  const { ref: servicesRef, inView: servicesInView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  })

  const values = [
    { icon: Lightbulb, text: { ar: 'الابتكار', en: 'Innovation' } },
    { icon: Award, text: { ar: 'الجودة', en: 'Quality' } },
    { icon: Shield, text: { ar: 'الثقة', en: 'Trust' } },
    { icon: Heart, text: { ar: 'تجربة العميل', en: 'Customer Experience' } }
  ]

  const services = [
    {
      icon: MessageSquare,
      title: { ar: 'ذكاء صوتي طبيعي', en: 'Natural Voice AI' },
      description: { ar: 'يتحدث ويتفاعل ويحلل صوت العميل بجودة بشرية', en: 'Speaks, interacts, and analyzes customer voice with human-like quality' }
    },
    {
      icon: Globe,
      title: { ar: 'دعم كامل للهجات', en: 'Complete Dialect Support' },
      description: { ar: 'اللهجات الخليجية، الفصحى، ولهجات عربية متعددة + 40 لغة', en: 'Gulf dialects, Modern Standard Arabic, multiple Arabic dialects + 40 languages' }
    },
    {
      icon: Phone,
      title: { ar: 'معالجة المكالمات', en: 'Call Processing' },
      description: { ar: 'استقبال، تحويل، فهم، والرد بذكاء', en: 'Receive, transfer, understand, and reply intelligently' }
    },
    {
      icon: FileText,
      title: { ar: 'استخراج بيانات وتقارير', en: 'Data Extraction and Reports' },
      description: { ar: 'سجل مكالمات، تحليل نبرة صوت، أسباب الاتصال، تقييم الأداء', en: 'Call logs, tone analysis, contact reasons, performance evaluation' }
    },
    {
      icon: Link2,
      title: { ar: 'تكاملات مع الأنظمة', en: 'System Integrations' },
      description: { ar: 'CRM, WhatsApp, IVR, Call Center APIs', en: 'CRM, WhatsApp, IVR, Call Center APIs' }
    },
    {
      icon: Settings,
      title: { ar: 'تخصيص سيناريو محادثة', en: 'Custom Conversation Scenarios' },
      description: { ar: 'بناء رحلة مكالمة تناسب طبيعة عملك وقطاعك', en: 'Build a call journey that suits your business nature and sector' }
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
              <div className='inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#eef2ff] to-[#f3ecff] border border-[#3d2daa]/20 mb-6'>
                <Users className='h-5 w-5 text-[#3d2daa]' />
                <span className='text-sm font-medium text-gray-700'>
                  {isArabic ? 'نبذة عنا' : 'About Us'}
                </span>
              </div>

              <h1 className='mb-6 text-4xl font-bold text-gray-900 md:text-5xl lg:text-6xl leading-tight'>
                <span className='block mb-3 bg-gradient-to-r from-[#3d2daa] via-[#6e59cf] to-[#ff443b] bg-clip-text text-transparent'>
                  👥 {isArabic ? 'من نحن' : 'Who We Are'}
                </span>
              </h1>
              
              <div className='space-y-6 text-lg md:text-xl text-gray-700 leading-relaxed mb-12'>
                <p className='max-w-4xl mx-auto'>
                  {isArabic
                    ? 'Sondos-AI منصة سعودية متخصصة في تقنيات الصوت والذكاء الاصطناعي، هدفنا تمكين الشركات من تقديم خدمة عملاء فورية وفعّالة عبر روبوت صوتي يتحدث باللهجة العربية بجودة بشرية.'
                    : 'Sondos-AI is a Saudi platform specialized in voice technologies and artificial intelligence, our goal is to empower companies to provide instant and effective customer service through a voice robot that speaks in Arabic dialect with human-like quality.'}
                </p>
                <p className='max-w-4xl mx-auto font-semibold text-gray-900'>
                  {isArabic
                    ? 'نؤمن أن الذكاء الاصطناعي ليس بديلًا عن الإنسان، بل شريك يُسرِّع العمل ويعزز الجودة ويمنح وقتًا أكبر للتطوير والنمو.'
                    : 'We believe that AI is not a replacement for humans, but a partner that accelerates work, enhances quality, and provides more time for development and growth.'}
                </p>
              </div>
            </div>
          </Container>
        </Section>

        {/* Mission, Vision, Values */}
        <Section className='py-16 bg-white'>
          <Container>
            <div className='grid md:grid-cols-3 gap-8 mb-16'>
              {/* Mission */}
              <div className='p-8 rounded-2xl bg-gradient-to-br from-[#eef2ff] to-white border-2 border-[#3d2daa]/20 shadow-lg hover:shadow-xl transition-all'>
                <div className='w-16 h-16 bg-gradient-to-br from-[#3d2daa] to-[#6e59cf] rounded-xl flex items-center justify-center mb-6 mx-auto'>
                  <Target className='h-8 w-8 text-white' />
                </div>
                <h3 className='text-2xl font-bold text-gray-900 mb-4 text-center'>
                  {isArabic ? 'رسالتنا' : 'Our Mission'}
                </h3>
                <p className='text-base text-gray-700 text-center leading-relaxed'>
                  {isArabic
                    ? 'تقديم تجربة اتصال ذكية إنسانية مدعومة بالتقنية، تُسهّل حياة العملاء والشركات.'
                    : 'Delivering a smart, human-like communication experience supported by technology, making life easier for customers and businesses.'}
                </p>
              </div>

              {/* Vision */}
              <div className='p-8 rounded-2xl bg-gradient-to-br from-[#f3ecff] to-white border-2 border-[#6e59cf]/20 shadow-lg hover:shadow-xl transition-all'>
                <div className='w-16 h-16 bg-gradient-to-br from-[#6e59cf] to-[#ff443b] rounded-xl flex items-center justify-center mb-6 mx-auto'>
                  <Eye className='h-8 w-8 text-white' />
                </div>
                <h3 className='text-2xl font-bold text-gray-900 mb-4 text-center'>
                  {isArabic ? 'رؤيتنا' : 'Our Vision'}
                </h3>
                <p className='text-base text-gray-700 text-center leading-relaxed'>
                  {isArabic
                    ? 'أن نكون منصة الذكاء الاصطناعي الصوتي الأولى في الشرق الأوسط.'
                    : 'To be the leading voice AI platform in the Middle East.'}
                </p>
              </div>

              {/* Values */}
              <div className='p-8 rounded-2xl bg-gradient-to-br from-[#ffe9e7] to-white border-2 border-[#ff443b]/20 shadow-lg hover:shadow-xl transition-all'>
                <div className='w-16 h-16 bg-gradient-to-br from-[#ff443b] to-[#3d2daa] rounded-xl flex items-center justify-center mb-6 mx-auto'>
                  <Award className='h-8 w-8 text-white' />
                </div>
                <h3 className='text-2xl font-bold text-gray-900 mb-4 text-center'>
                  {isArabic ? 'قيمنا' : 'Our Values'}
                </h3>
                <div 
                  ref={valuesRef}
                  className='space-y-3'
                >
                  {values.map((value, index) => (
                    <div
                      key={index}
                      className={`
                        flex items-center gap-3 p-3 bg-white/60 rounded-lg
                        transition-all duration-700
                        ${valuesInView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'}
                      `}
                      style={{ transitionDelay: `${index * 100}ms` }}
                    >
                      <value.icon className='h-5 w-5 text-[#3d2daa] flex-shrink-0' />
                      <span className='text-sm font-semibold text-gray-900'>
                        {value.text[isArabic ? 'ar' : 'en']}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Container>
        </Section>

        {/* Services Section */}
        <Section className='py-16 bg-gradient-to-b from-gray-50 to-white'>
          <Container>
            <div 
              ref={servicesRef}
              className={`
                transition-all duration-1000 ease-out
                ${servicesInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
              `}
            >
              <div className='text-center mb-12'>
                <h2 className='text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 text-gray-900'>
                  ⚙️ {isArabic ? 'المزايا / الخدمات' : 'Features / Services'}
                </h2>
              </div>
              
              <div className='grid gap-6 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto'>
                {services.map((service, index) => (
                  <div
                    key={index}
                    className='group p-6 rounded-2xl bg-white border-2 border-gray-200 hover:border-[#3d2daa] shadow-md hover:shadow-xl transition-all duration-300'
                    style={{ transitionDelay: `${index * 100}ms` }}
                  >
                    <div className='flex flex-col items-start gap-4'>
                      <div className='w-14 h-14 bg-gradient-to-br from-[#3d2daa] to-[#6e59cf] rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform'>
                        <service.icon className='h-7 w-7 text-white' />
                      </div>
                      <div className='flex-1'>
                        <h3 className='text-lg font-bold text-gray-900 mb-2'>
                          🗣 {service.title[isArabic ? 'ar' : 'en']}
                        </h3>
                        <p className='text-sm text-gray-600 leading-relaxed'>
                          {service.description[isArabic ? 'ar' : 'en']}
                        </p>
                      </div>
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
                {isArabic ? 'انضم إلى مستقبل خدمة العملاء! 🚀' : 'Join the Future of Customer Service! 🚀'}
              </h2>
              
              <div className='grid md:grid-cols-4 gap-6 mb-8'>
                <div className='p-6 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20'>
                  <CheckCircle2 className='h-10 w-10 mx-auto mb-3 text-white' />
                  <p className='font-semibold text-lg'>{isArabic ? 'جودة بشرية' : 'Human Quality'}</p>
                </div>
                <div className='p-6 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20'>
                  <CheckCircle2 className='h-10 w-10 mx-auto mb-3 text-white' />
                  <p className='font-semibold text-lg'>{isArabic ? 'لهجات عربية' : 'Arabic Dialects'}</p>
                </div>
                <div className='p-6 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20'>
                  <CheckCircle2 className='h-10 w-10 mx-auto mb-3 text-white' />
                  <p className='font-semibold text-lg'>{isArabic ? 'تكاملات سهلة' : 'Easy Integration'}</p>
                </div>
                <div className='p-6 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20'>
                  <CheckCircle2 className='h-10 w-10 mx-auto mb-3 text-white' />
                  <p className='font-semibold text-lg'>{isArabic ? 'تقارير دقيقة' : 'Accurate Reports'}</p>
                </div>
              </div>

              <Button
                size="lg"
                className='bg-gradient-to-r from-[#3d2daa] to-[#6e59cf] text-white hover:from-[#6e59cf] hover:to-[#3d2daa] font-bold px-10 py-6 rounded-xl shadow-2xl hover:scale-105 transition-all text-xl'
                onClick={() => {
                  setWidgetUrl('https://app.sondos-ai.com/widget/index.html?assistant_id=11466cb8-a726-4a5e-bd20-fa7b30bbd09e')
                  setShowWidget(true)
                }}
              >
                <Sparkles className='h-6 w-6 ml-2' />
                {isArabic ? 'ابدأ تجربتك الآن' : 'Start Your Trial Now'}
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
