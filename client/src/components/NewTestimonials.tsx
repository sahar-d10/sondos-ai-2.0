import Container from './Container'
import Section from './Section'
import { useLanguage } from '@/hooks/useLanguage'
import { Quote, Star } from 'lucide-react'

export default function NewTestimonials() {
  const { locale } = useLanguage()

  const testimonials = [
    {
      company: {
        ar: 'فندق الواحة الدولية',
        en: 'Al Waha International Hotel'
      },
      text: {
        ar: 'بفضل منصة سندس، تحسنت تجربة ضيوفنا بشكل ملحوظ. نستقبل الحجوزات والاستفسارات على مدار الساعة بكفاءة عالية.',
        en: 'Thanks to Sondos platform, our guests\' experience has improved significantly. We receive reservations and inquiries 24/7 with high efficiency.'
      },
      author: {
        ar: 'مدير العمليات',
        en: 'Operations Manager'
      },
      rating: 5
    },
    {
      company: {
        ar: 'مكتب إدارة الخدمات الحكومية',
        en: 'Government Services Management Office'
      },
      text: {
        ar: 'خدمة استثنائية ساعدتنا في تقليل زمن انتظار المواطنين وتحسين جودة الردود على استفساراتهم.',
        en: 'Exceptional service that helped us reduce citizens\' waiting time and improve the quality of responses to their inquiries.'
      },
      author: {
        ar: 'مدير خدمة العملاء',
        en: 'Customer Service Manager'
      },
      rating: 5
    }
  ]

  return (
    <Section className='bg-gradient-to-b from-gray-50 to-white'>
      <Container>
        <div className='text-center mb-12'>
          <h2 className='text-responsive-3xl sm:text-responsive-4xl font-bold mb-4 text-gray-900'>
            {locale === 'ar' ? 'ماذا يقول عملاؤنا' : 'What Our Clients Say'}
          </h2>
          <p className='text-responsive-lg text-gray-600 max-w-2xl mx-auto'>
            {locale === 'ar'
              ? 'آراء حقيقية من عملاء استفادوا من خدماتنا'
              : 'Real testimonials from clients who benefited from our services'}
          </p>
        </div>

        <div className='grid md:grid-cols-2 gap-8 max-w-5xl mx-auto'>
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className='relative bg-white p-8 rounded-2xl shadow-sm border border-gray-200 hover:shadow-lg transition-shadow'
            >
              <div className='absolute -top-4 -left-4 w-12 h-12 bg-primary rounded-full flex items-center justify-center'>
                <Quote className='h-6 w-6 text-white' />
              </div>

              <div className='flex gap-1 mb-4'>
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className='h-5 w-5 fill-yellow-400 text-yellow-400' />
                ))}
              </div>

              <p className='text-gray-700 text-lg mb-6 leading-relaxed italic'>
                "{testimonial.text[locale === 'ar' ? 'ar' : 'en']}"
              </p>

              <div className='border-t pt-4'>
                <p className='font-bold text-gray-900 mb-1'>
                  {testimonial.company[locale === 'ar' ? 'ar' : 'en']}
                </p>
                <p className='text-gray-600 text-sm'>
                  {testimonial.author[locale === 'ar' ? 'ar' : 'en']}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  )
}
