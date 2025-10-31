import Container from './Container'
import Section from './Section'
import { useLanguage } from '@/hooks/useLanguage'
import { Users, Globe, Lock, Clock, Rocket } from 'lucide-react'

export default function WhySondos() {
  const { locale } = useLanguage()

  const reasons = [
    {
      icon: Users,
      title: {
        ar: 'فريق عالمي بخبرة استثنائية',
        en: 'Global Team with Exceptional Expertise'
      }
    },
    {
      icon: Globe,
      title: {
        ar: 'تقنيات تدعم 40+ لغة',
        en: 'Technologies Supporting 40+ Languages'
      }
    },
    {
      icon: Lock,
      title: {
        ar: 'أعلى درجات الأمان والامتثال',
        en: 'Highest Security and Compliance Standards'
      }
    },
    {
      icon: Clock,
      title: {
        ar: 'دعم فني 24/7',
        en: '24/7 Technical Support'
      }
    },
    {
      icon: Rocket,
      title: {
        ar: 'انطلاق سريع وسهل',
        en: 'Quick and Easy Launch'
      }
    }
  ]

  return (
    <Section className='bg-white'>
      <Container>
        <div className='text-center mb-12'>
          <h2 className='text-responsive-3xl sm:text-responsive-4xl font-bold mb-4 text-gray-900'>
            {locale === 'ar' ? 'لماذا تختار منصة سندس؟' : 'Why Choose Sondos Platform?'}
          </h2>
          <p className='text-responsive-lg text-gray-600 max-w-2xl mx-auto'>
            {locale === 'ar'
              ? 'نحن نقدم لك الأفضل في كل جانب'
              : 'We provide you with the best in every aspect'}
          </p>
        </div>

        <div className='grid md:grid-cols-2 lg:grid-cols-5 gap-6'>
          {reasons.map((reason, index) => {
            const Icon = reason.icon
            return (
              <div
                key={index}
                className='text-center p-6 rounded-xl bg-gradient-to-br from-gray-50 to-white border border-gray-200 hover:border-primary hover:shadow-lg transition-all duration-300'
              >
                <div className='w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4'>
                  <Icon className='h-8 w-8 text-primary' />
                </div>
                <h3 className='font-semibold text-gray-900 text-lg leading-snug'>
                  {reason.title[locale === 'ar' ? 'ar' : 'en']}
                </h3>
              </div>
            )
          })}
        </div>
      </Container>
    </Section>
  )
}
