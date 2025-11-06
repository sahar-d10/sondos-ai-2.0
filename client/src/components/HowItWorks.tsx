import { useInView } from 'react-intersection-observer'
import Container from './Container'
import Section from './Section'
import { useLanguage } from '@/hooks/useLanguage'
import { Settings, MessageSquare, Phone, BarChart3 } from 'lucide-react'

export default function HowItWorks() {
  const { locale } = useLanguage()

  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  })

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
              🧠 {locale === 'ar' ? 'كيف يعمل النظام؟' : 'How Does the System Work?'}
            </h2>
          </div>
          
          <div className='grid gap-6 md:grid-cols-2 lg:grid-cols-4 max-w-6xl mx-auto'>
            {steps.map((step, index) => (
              <div
                key={index}
                className='relative p-6 rounded-2xl bg-white border-2 border-gray-200 hover:border-[#3d2daa] shadow-md hover:shadow-xl transition-all duration-300 group'
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className='absolute -top-4 -right-4 w-14 h-14 bg-gradient-to-br from-[#3d2daa] via-[#6e59cf] to-[#3d2daa] rounded-full flex items-center justify-center shadow-lg'>
                  <span className='text-3xl font-bold text-white'>{step.number}</span>
                </div>
                <div className='flex flex-col items-center text-center pt-2'>
                  <div className='w-14 h-14 bg-gradient-to-br from-[#eef2ff] to-[#f3ecff] rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform'>
                    <step.icon className='h-7 w-7 text-[#3d2daa]' />
                  </div>
                  <p className='text-base font-semibold text-gray-900 leading-relaxed'>
                    {step.title[locale === 'ar' ? 'ar' : 'en']}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  )
}
