import Container from './Container'
import Section from './Section'
import { useLanguage } from '@/hooks/useLanguage'
import { Building2, Shield, ShoppingCart, Headphones } from 'lucide-react'

export default function NewUseCases() {
  const { locale } = useLanguage()

  const useCases = [
    {
      icon: Building2,
      title: {
        ar: 'العيادات والمستشفيات',
        en: 'Clinics and Hospitals'
      },
      description: {
        ar: 'تذكير المواعيد تلقائيًا وتقليل زمن الانتظار',
        en: 'Automatic appointment reminders and reduced waiting time'
      },
      gradient: 'from-blue-500 to-blue-600'
    },
    {
      icon: Shield,
      title: {
        ar: 'شركات التأمين والبنوك',
        en: 'Insurance Companies and Banks'
      },
      description: {
        ar: 'الرد على الاستفسارات العامة على مدار الساعة',
        en: '24/7 response to general inquiries'
      },
      gradient: 'from-purple-500 to-purple-600'
    },
    {
      icon: ShoppingCart,
      title: {
        ar: 'التجارة الإلكترونية',
        en: 'E-Commerce'
      },
      description: {
        ar: 'إدارة مكالمات العملاء وتأكيد الطلبات',
        en: 'Manage customer calls and confirm orders'
      },
      gradient: 'from-green-500 to-green-600'
    },
    {
      icon: Headphones,
      title: {
        ar: 'مراكز الاتصال',
        en: 'Call Centers'
      },
      description: {
        ar: 'أتمتة المكالمات الروتينية ليركّز فريقك على المهام المعقدة',
        en: 'Automate routine calls so your team can focus on complex tasks'
      },
      gradient: 'from-orange-500 to-orange-600'
    }
  ]

  return (
    <Section className='bg-gradient-to-b from-gray-50 to-white'>
      <Container>
        <div className='text-center mb-12'>
          <h2 className='text-responsive-3xl sm:text-responsive-4xl font-bold mb-4 text-gray-900'>
            {locale === 'ar' ? 'حالات الاستخدام / القطاعات' : 'Use Cases / Sectors'}
          </h2>
          <p className='text-responsive-lg text-gray-600 max-w-2xl mx-auto'>
            {locale === 'ar'
              ? 'منصة سندس تخدم مختلف القطاعات بحلول ذكية ومتخصصة'
              : 'Sondos platform serves various sectors with intelligent and specialized solutions'}
          </p>
        </div>

        <div className='grid md:grid-cols-2 gap-6 lg:gap-8'>
          {useCases.map((useCase, index) => {
            const Icon = useCase.icon
            return (
              <div
                key={index}
                className='group relative overflow-hidden bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100'
              >
                <div className='p-8'>
                  <div className={`w-16 h-16 bg-gradient-to-br ${useCase.gradient} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <Icon className='h-8 w-8 text-white' />
                  </div>
                  <h3 className='text-2xl font-bold mb-3 text-gray-900'>
                    {useCase.title[locale === 'ar' ? 'ar' : 'en']}
                  </h3>
                  <p className='text-gray-600 text-lg leading-relaxed'>
                    {useCase.description[locale === 'ar' ? 'ar' : 'en']}
                  </p>
                </div>
                <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${useCase.gradient} transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left`}></div>
              </div>
            )
          })}
        </div>
      </Container>
    </Section>
  )
}
