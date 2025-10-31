import Container from './Container'
import Section from './Section'
import { useLanguage } from '@/hooks/useLanguage'
import { Shield, Lock, CheckCircle } from 'lucide-react'

export default function TrustSecurity() {
  const { locale } = useLanguage()

  const securityFeatures = [
    {
      icon: Shield,
      title: {
        ar: 'نظام آمن ومشفّر',
        en: 'Secure & Encrypted System'
      }
    },
    {
      icon: Lock,
      title: {
        ar: 'يحترم خصوصية العملاء',
        en: 'Respects Customer Privacy'
      }
    },
    {
      icon: CheckCircle,
      title: {
        ar: 'متوافق مع أفضل معايير حماية البيانات',
        en: 'Compliant with Best Data Protection Standards'
      }
    }
  ]

  return (
    <Section className='bg-white'>
      <Container>
        <div className='text-center mb-12'>
          <h2 className='text-responsive-3xl sm:text-responsive-4xl font-bold mb-4 text-gray-900'>
            {locale === 'ar' ? '🛡️ الثقة والأمان' : '🛡️ Trust & Security'}
          </h2>
        </div>

        <div className='grid md:grid-cols-3 gap-6 lg:gap-8'>
          {securityFeatures.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className='group text-center p-8 bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl border border-blue-100 hover:border-blue-300 hover:shadow-lg transition-all duration-300'
              >
                <div className='w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform'>
                  <Icon className='h-10 w-10 text-white' />
                </div>
                <h3 className='text-xl font-bold text-gray-900'>
                  {feature.title[locale === 'ar' ? 'ar' : 'en']}
                </h3>
              </div>
            )
          })}
        </div>
      </Container>
    </Section>
  )
}
