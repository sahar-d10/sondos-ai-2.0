import Container from './Container'
import Section from './Section'
import { useLanguage } from '@/hooks/useLanguage'
import { TrendingUp, Users, DollarSign } from 'lucide-react'

export default function ResultsSection() {
  const { locale } = useLanguage()

  const results = [
    {
      icon: TrendingUp,
      title: {
        ar: 'مزيد من الحجوزات',
        en: 'More Bookings'
      },
      gradient: 'from-blue-500 to-blue-600'
    },
    {
      icon: Users,
      title: {
        ar: 'مزيد من العملاء',
        en: 'More Customers'
      },
      gradient: 'from-purple-500 to-purple-600'
    },
    {
      icon: DollarSign,
      title: {
        ar: 'مزيد من الإيرادات',
        en: 'More Revenue'
      },
      gradient: 'from-green-500 to-green-600'
    }
  ]

  return (
    <Section className='bg-gradient-to-b from-white to-gray-50'>
      <Container>
        <div className='text-center mb-12'>
          <h2 className='text-responsive-3xl sm:text-responsive-4xl font-bold mb-4 text-gray-900'>
            {locale === 'ar' ? '🚀 النتيجة' : '🚀 The Result'}
          </h2>
        </div>

        <div className='grid md:grid-cols-3 gap-6 lg:gap-8 mb-12'>
          {results.map((result, index) => {
            const Icon = result.icon
            return (
              <div
                key={index}
                className='group relative overflow-hidden bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 p-8 text-center'
              >
                <div className={`w-20 h-20 bg-gradient-to-br ${result.gradient} rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform`}>
                  <Icon className='h-10 w-10 text-white' />
                </div>
                <h3 className='text-2xl font-bold text-gray-900'>
                  {result.title[locale === 'ar' ? 'ar' : 'en']}
                </h3>
                <div className={`absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-r ${result.gradient} transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left`}></div>
              </div>
            )
          })}
        </div>

        <div className='text-center p-8 bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl border border-blue-200'>
          <p className='text-responsive-xl sm:text-responsive-2xl font-bold text-gray-900'>
            {locale === 'ar' 
              ? 'بنفس ميزانيتك الحالية.' 
              : 'With your current budget.'}
          </p>
        </div>
      </Container>
    </Section>
  )
}
