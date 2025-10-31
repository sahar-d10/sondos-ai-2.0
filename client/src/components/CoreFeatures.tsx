import Container from './Container'
import Section from './Section'
import { useLanguage } from '@/hooks/useLanguage'
import { Zap, Globe2, Workflow, BarChart3, TrendingDown } from 'lucide-react'

export default function CoreFeatures() {
  const { locale } = useLanguage()

  const features = [
    {
      icon: Zap,
      title: {
        ar: 'رد تلقائي فوري على المكالمات',
        en: 'Instant Automatic Call Response'
      },
      description: {
        ar: 'بدون انتظار أو طوابير',
        en: 'No waiting or queues'
      },
      color: 'blue'
    },
    {
      icon: Globe2,
      title: {
        ar: 'فهم كل اللغات واللهجات',
        en: 'Understand All Languages and Dialects'
      },
      description: {
        ar: 'حديثٌ سلس ومريح',
        en: 'Smooth and comfortable conversation'
      },
      color: 'purple'
    },
    {
      icon: Workflow,
      title: {
        ar: 'تكامل سهل مع أنظمة شركتك',
        en: 'Easy Integration with Your Systems'
      },
      description: {
        ar: 'إدارة العملاء، واتساب، البريد الإلكتروني…',
        en: 'CRM, WhatsApp, Email, and more...'
      },
      color: 'green'
    },
    {
      icon: BarChart3,
      title: {
        ar: 'لوحة تحكم وتحليلات قوية',
        en: 'Powerful Dashboard and Analytics'
      },
      description: {
        ar: 'تتبّع الأداء، مؤشرات الجودة، وتقارير مفصلة',
        en: 'Track performance, quality metrics, and detailed reports'
      },
      color: 'orange'
    },
    {
      icon: TrendingDown,
      title: {
        ar: 'تقليل تكاليف التشغيل',
        en: 'Reduce Operating Costs'
      },
      description: {
        ar: 'تحسين تجربة العملاء',
        en: 'Improve customer experience'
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
    <Section className='bg-white'>
      <Container>
        <div className='text-center mb-12'>
          <h2 className='text-responsive-3xl sm:text-responsive-4xl font-bold mb-4 text-gray-900'>
            {locale === 'ar' ? 'المزايا الأساسية' : 'Core Features'}
          </h2>
          <p className='text-responsive-lg text-gray-600 max-w-2xl mx-auto'>
            {locale === 'ar'
              ? 'اكتشف مزايا منصة سندس التي تجعلها الخيار الأمثل لإدارة مكالماتك'
              : 'Discover the features that make Sondos the optimal choice for managing your calls'}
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
