import { useInView } from 'react-intersection-observer'
import Container from './Container'
import Section from './Section'
import { useLanguage } from '@/hooks/useLanguage'
import { Clock, DollarSign, Sparkles, Globe, BarChart3, Link2 } from 'lucide-react'

export default function WhyChooseSondos() {
  const { locale } = useLanguage()

  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  })

  const benefits = [
    {
      icon: Clock,
      title: {
        ar: 'رد فوري على المكالمات 24/7',
        en: 'Instant response to calls 24/7'
      }
    },
    {
      icon: DollarSign,
      title: {
        ar: 'تقليل التكلفة التشغيلية حتى 70%',
        en: 'Reduce operating costs by up to 70%'
      }
    },
    {
      icon: Sparkles,
      title: {
        ar: 'تحسين سرعة الرد وتجربة العميل',
        en: 'Improve response speed and customer experience'
      }
    },
    {
      icon: Globe,
      title: {
        ar: 'دعم للهجات العربية الخليجية',
        en: 'Support for Gulf Arabic dialects'
      }
    },
    {
      icon: BarChart3,
      title: {
        ar: 'تقارير وتحليل محادثات دقيقة',
        en: 'Accurate conversation reports and analysis'
      }
    },
    {
      icon: Link2,
      title: {
        ar: 'تكامل سهل مع أنظمة الـCRM ومراكز الاتصال',
        en: 'Easy integration with CRM and call center systems'
      }
    }
  ]

  return (
    <Section className='bg-gradient-to-b from-gray-50 to-white'>
      <Container>
        <div 
          ref={ref}
          className={`
            transition-all duration-1000 ease-out
            ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
          `}
        >
          <div className='text-center mb-12'>
            <h2 className='text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 text-gray-900'>
              ⭐ {locale === 'ar' ? 'لماذا تختار Sondos-AI؟' : 'Why Choose Sondos-AI?'}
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
                      {benefit.title[locale === 'ar' ? 'ar' : 'en']}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  )
}
