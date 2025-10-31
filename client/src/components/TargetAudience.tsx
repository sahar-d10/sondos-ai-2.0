import Container from './Container'
import Section from './Section'
import { useLanguage } from '@/hooks/useLanguage'
import { Building2, Scissors, Dumbbell, Home as HomeIcon, GraduationCap, Briefcase } from 'lucide-react'

export default function TargetAudience() {
  const { locale } = useLanguage()

  const businesses = [
    {
      icon: Building2,
      name: {
        ar: 'العيادات الطبية',
        en: 'Medical Clinics'
      },
      gradient: 'from-blue-500 to-blue-600'
    },
    {
      icon: Scissors,
      name: {
        ar: 'الصالونات ومراكز التجميل',
        en: 'Salons & Beauty Centers'
      },
      gradient: 'from-pink-500 to-pink-600'
    },
    {
      icon: Dumbbell,
      name: {
        ar: 'الأندية الرياضية',
        en: 'Fitness Clubs'
      },
      gradient: 'from-orange-500 to-orange-600'
    },
    {
      icon: HomeIcon,
      name: {
        ar: 'العقارات',
        en: 'Real Estate'
      },
      gradient: 'from-green-500 to-green-600'
    },
    {
      icon: Briefcase,
      name: {
        ar: 'الخدمات المنزلية',
        en: 'Home Services'
      },
      gradient: 'from-purple-500 to-purple-600'
    },
    {
      icon: GraduationCap,
      name: {
        ar: 'المدارس ومراكز التدريب',
        en: 'Schools & Training Centers'
      },
      gradient: 'from-indigo-500 to-indigo-600'
    }
  ]

  return (
    <Section className='bg-gradient-to-b from-gray-50 to-white'>
      <Container>
        <div className='text-center mb-12'>
          <h2 className='text-responsive-3xl sm:text-responsive-4xl font-bold mb-4 text-gray-900'>
            {locale === 'ar' ? '👥 لمن هذا النظام؟' : '👥 Who Is This System For?'}
          </h2>
          <p className='text-responsive-lg text-gray-600 max-w-2xl mx-auto'>
            {locale === 'ar' 
              ? 'لأصحاب:'
              : 'For owners of:'}
          </p>
        </div>

        <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-8'>
          {businesses.map((business, index) => {
            const Icon = business.icon
            return (
              <div
                key={index}
                className='group relative overflow-hidden bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 p-6'
              >
                <div className='flex items-center gap-4'>
                  <div className={`w-16 h-16 bg-gradient-to-br ${business.gradient} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform flex-shrink-0`}>
                    <Icon className='h-8 w-8 text-white' />
                  </div>
                  <h3 className='text-xl font-bold text-gray-900'>
                    {business.name[locale === 'ar' ? 'ar' : 'en']}
                  </h3>
                </div>
                <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${business.gradient} transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left`}></div>
              </div>
            )
          })}
        </div>

        <div className='text-center p-6 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl'>
          <p className='text-responsive-lg text-gray-700 font-medium'>
            {locale === 'ar' 
              ? 'وأي نشاط يعتمد على المكالمات والمتابعة والحجز.'
              : 'And any business that depends on calls, follow-ups, and bookings.'}
          </p>
        </div>
      </Container>
    </Section>
  )
}
