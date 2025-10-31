import Container from './Container'
import Section from './Section'
import { useLanguage } from '@/hooks/useLanguage'
import { Phone, Calendar, Bell, RefreshCw, BarChart3 } from 'lucide-react'

export default function CoreFeatures() {
  const { locale } = useLanguage()

  const features = [
    {
      icon: Phone,
      title: {
        ar: 'يتصل بعملائك فورًا',
        en: 'Calls Your Customers Instantly'
      },
      description: {
        ar: 'اتصال تلقائي بقاعدة عملائك دون تأخير',
        en: 'Automatic connection with your customer base without delay'
      },
      color: 'blue'
    },
    {
      icon: Calendar,
      title: {
        ar: 'يحجز المواعيد ويؤكدها',
        en: 'Books and Confirms Appointments'
      },
      description: {
        ar: 'جدولة تلقائية وتأكيد فوري للحجوزات',
        en: 'Automatic scheduling and instant booking confirmation'
      },
      color: 'purple'
    },
    {
      icon: Bell,
      title: {
        ar: 'يذكّر بالمواعيد وينفّذ المتابعات',
        en: 'Reminds and Follows Up'
      },
      description: {
        ar: 'تذكير تلقائي ومتابعة مستمرة مع العملاء',
        en: 'Automatic reminders and continuous customer follow-up'
      },
      color: 'green'
    },
    {
      icon: RefreshCw,
      title: {
        ar: 'يعيد تفعيل العملاء غير المتجاوبين',
        en: 'Re-engages Inactive Customers'
      },
      description: {
        ar: 'استعادة العملاء القدامى وتحويلهم لمبيعات جديدة',
        en: 'Recover old customers and convert them to new sales'
      },
      color: 'orange'
    },
    {
      icon: BarChart3,
      title: {
        ar: 'يقيس النتائج ويعطيك تقارير دقيقة',
        en: 'Measures Results with Accurate Reports'
      },
      description: {
        ar: 'تحليلات شاملة وتقارير مفصلة لكل مكالمة',
        en: 'Comprehensive analytics and detailed reports for every call'
      },
      color: 'red'
    }
  ]

  const getColorClasses = (color: string) => {
    const colors = {
      blue: 'bg-blue-100 text-blue-600',
      purple: 'bg-purple-100 text-purple-600',
      green: 'bg-green-100 text-green-600',
      orange: 'bg-orange-100 text-orange-600',
      red: 'bg-red-100 text-red-600'
    }
    return colors[color as keyof typeof colors] || colors.blue
  }

  return (
    <Section className='bg-gradient-to-b from-gray-50 to-white'>
      <Container>
        <div className='text-center mb-12'>
          <h2 className='text-responsive-3xl sm:text-responsive-4xl font-bold mb-4 text-gray-900'>
            {locale === 'ar' ? '🎧 ماذا يقدم نظامنا؟' : '🎧 What Does Our System Offer?'}
          </h2>
          <p className='text-responsive-lg text-gray-600 max-w-2xl mx-auto mb-8'>
            {locale === 'ar'
              ? 'كل هذا بدون موظفين… وبدون إدارة… وبتكلفة أقل من موظف واحد.'
              : 'All this without employees… without management… and at a cost less than one employee.'}
          </p>
        </div>

        <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8'>
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className='group p-6 bg-white border border-gray-200 rounded-2xl hover:border-primary hover:shadow-lg transition-all duration-300'
              >
                <div className={`w-14 h-14 ${getColorClasses(feature.color)} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <Icon className='h-7 w-7' />
                </div>
                <h3 className='text-xl font-semibold mb-3 text-gray-900'>
                  {feature.title[locale === 'ar' ? 'ar' : 'en']}
                </h3>
                <p className='text-gray-600 leading-relaxed'>
                  {feature.description[locale === 'ar' ? 'ar' : 'en']}
                </p>
              </div>
            )
          })}
        </div>
      </Container>
    </Section>
  )
}
