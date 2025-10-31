import Container from './Container'
import Section from './Section'
import { useLanguage } from '@/hooks/useLanguage'
import { BarChart3, Phone, Calendar, TrendingUp, FileText, Star } from 'lucide-react'

export default function SmartDashboard() {
  const { locale } = useLanguage()

  const metrics = [
    {
      icon: Phone,
      label: {
        ar: 'عدد المكالمات',
        en: 'Number of Calls'
      }
    },
    {
      icon: Calendar,
      label: {
        ar: 'الحجوزات',
        en: 'Bookings'
      }
    },
    {
      icon: TrendingUp,
      label: {
        ar: 'التحويل',
        en: 'Conversion'
      }
    },
    {
      icon: FileText,
      label: {
        ar: 'التسجيلات',
        en: 'Recordings'
      }
    },
    {
      icon: Star,
      label: {
        ar: 'التقييمات',
        en: 'Ratings'
      }
    }
  ]

  return (
    <Section className='bg-gradient-to-b from-gray-50 to-white'>
      <Container>
        <div className='text-center mb-12'>
          <h2 className='text-responsive-3xl sm:text-responsive-4xl font-bold mb-4 text-gray-900'>
            {locale === 'ar' ? '📈 لوحة تحكم ذكية' : '📈 Smart Dashboard'}
          </h2>
          <p className='text-responsive-lg text-gray-600 max-w-2xl mx-auto mb-4'>
            {locale === 'ar' 
              ? 'تشوف كل شيء:'
              : 'See everything:'}
          </p>
        </div>

        <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 lg:gap-6 mb-12'>
          {metrics.map((metric, index) => {
            const Icon = metric.icon
            return (
              <div
                key={index}
                className='group text-center p-6 bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100 hover:border-blue-200'
              >
                <div className='w-14 h-14 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mb-3 mx-auto group-hover:scale-110 transition-transform'>
                  <Icon className='h-7 w-7 text-white' />
                </div>
                <p className='text-sm font-semibold text-gray-900'>
                  {metric.label[locale === 'ar' ? 'ar' : 'en']}
                </p>
              </div>
            )
          })}
        </div>

        <div className='text-center p-8 bg-gradient-to-r from-blue-100 via-purple-100 to-blue-100 rounded-2xl border-2 border-blue-200'>
          <p className='text-responsive-xl sm:text-responsive-2xl font-bold text-gray-900'>
            {locale === 'ar' 
              ? 'حتى تعرف بالضبط وش يصير مع عملائك.'
              : 'So you know exactly what\'s happening with your customers.'}
          </p>
        </div>
      </Container>
    </Section>
  )
}
