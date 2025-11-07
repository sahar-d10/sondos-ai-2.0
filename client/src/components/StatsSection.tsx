import Container from './Container'
import Section from './Section'
import Button from './Button'
import { useLanguage } from '@/hooks/useLanguage'
import { messages } from '@/lib/messages'
import { Star, CheckCircle, TrendingUp, Users, ArrowRight } from 'lucide-react'

export default function StatsSection() {
  const { locale } = useLanguage()
  const isArabic = locale === 'ar'

  const stats = [
    {
      number: '4.9/5',
      label: isArabic ? 'تقييم العملاء' : 'Customer Rating',
      description: isArabic ? 'من 2,850+ عميل راضي' : 'From 2,850+ satisfied clients',
      icon: Star,
    },
    {
      number: '250%',
      label: isArabic ? 'عائد الاستثمار' : 'Return on Investment',
      description: isArabic ? 'نمو مضمون في الأرباح' : 'Guaranteed profit growth',
      icon: TrendingUp,
    },
    {
      number: '+2.5M',
      label: isArabic ? 'مكالمة شهرياً' : 'Monthly Calls',
      description: isArabic ? 'محادثات نجحت' : 'Successful conversations',
      icon: CheckCircle,
    },
    {
      number: '+10,000',
      label: isArabic ? 'مستخدم نشط' : 'Active Users',
      description: isArabic ? 'شركات تنمو مع سندس' : 'Companies growing with Sondos AI',
      icon: Users,
    },
  ]

  return (
    <Section
      className='relative flex items-center overflow-hidden'
      aria-labelledby="stats-title"
    >
      {/* Enhanced Background with brand gradient mesh */}
      <div
        className='pointer-events-none absolute inset-0 overflow-hidden'
        aria-hidden="true"
      >
        <div
          className='absolute inset-0'
          style={{
            background: 'linear-gradient(135deg, rgba(61,45,170,0.06), rgba(255,68,59,0.05))',
          }}
        ></div>
        <div
          className='stats-bg-blur stats-bg-blur--primary absolute -left-20 top-10 h-96 w-96 animate-pulse rounded-full'
          style={{
            background: 'linear-gradient(90deg, rgba(61,45,170,0.18), rgba(255,68,59,0.12))',
          }}
        ></div>
        <div
          className='stats-bg-blur stats-bg-blur--secondary absolute -right-32 top-1/3 h-80 w-80 animate-pulse rounded-full delay-1000'
          style={{
            background: 'linear-gradient(90deg, rgba(255,68,59,0.15), rgba(61,45,170,0.12))',
          }}
        ></div>
        <div
          className='stats-bg-blur stats-bg-blur--tertiary delay-2000 absolute bottom-1/4 left-1/4 h-72 w-72 animate-pulse rounded-full'
          style={{
            background: 'linear-gradient(45deg, rgba(61,45,170,0.14), rgba(255,68,59,0.10))',
          }}
        ></div>
      </div>

      <Container>
        {/* Header */}
        <div className='mb-12 text-center'>
          <h2
            id="stats-title"
            className='mb-4 text-4xl font-bold text-gray-900'
          >
            {isArabic ? 'نغيّر مستقبل الأعمال' : 'Transforming Business Future'}
          </h2>
          <p className='text-xl text-gray-600'>
            {isArabic
              ? 'انضم لآلاف الشركات التي تنمو مع الذكاء الاصطناعي'
              : 'Join thousands of companies already experiencing explosive growth with AI'
            }
          </p>
        </div>

        {/* Stats Grid */}
        <div className='mb-12 grid grid-cols-2 gap-8 lg:grid-cols-4'>
          {stats.map((stat, index) => {
            const IconComponent = stat.icon
            return (
              <div key={index} className='text-center'>
                <div className='mb-3 flex justify-center'>
                  <div className='rounded-full bg-white/80 backdrop-blur-sm p-3 shadow-lg'>
                    <IconComponent
                      className='h-6 w-6 text-primary'
                      aria-hidden="true"
                    />
                  </div>
                </div>
                <div className='mb-2 text-3xl font-bold text-primary md:text-4xl'>
                  {stat.number}
                </div>
                <div className='mb-1 font-semibold text-gray-800'>
                  {stat.label}
                </div>
                <div className='text-sm text-gray-600'>
                  {stat.description}
                </div>
              </div>
            )
          })}
        </div>

        {/* CTA Button */}
        <div className='text-center'>
          <Button
            href="https://api.whatsapp.com/send/?phone=966531899155"
            external={true}
            variant="primary"
            size="lg"
            className='btn-responsive touch-target shadow-xl'
            aria-label={isArabic ? 'تواصل عبر واتساب لمشاهدة نمو عملك' : 'Contact via WhatsApp to see your business grow'}
          >
            <ArrowRight
              className={`h-5 w-5 ${isArabic ? 'mr-2' : 'ml-2'}`}
              aria-hidden="true"
            />
            {isArabic ? 'شاهد عملك ينمو' : 'See Your Business Grow'}
          </Button>
        </div>
      </Container>
    </Section>
  )
}
