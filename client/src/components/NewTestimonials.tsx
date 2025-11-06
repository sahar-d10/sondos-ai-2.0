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
        ar: 'الحمد لله، كانت تجربتنا مع منصة Sondos AI في فندق الواحة الدولية تجربة مميزة أثرت بشكل إيجابي في مستوى خدمة النزلاء وسرعة الاستجابة لاحتياجاتهم. فقد ساعدتنا المنصة في تنظيم الاتصالات وتوثيق الملاحظات ومتابعة الطلبات بفاعلية عالية، مما رفع من مستوى رضا العملاء وجودة الخدمة. كما أبدى فريق الدعم الفني تعاونًا رائعًا واستجابة فورية لأي استفسار أو ملاحظة. نوصي باستخدام المنصة بكل ثقة، فهي شريك حقيقي في الارتقاء بخدمة العملاء.',
        en: 'Thanks to God, our experience with the Sondos AI platform at Al Waha International Hotel has been exceptional, positively impacting guest service levels and response speed. The platform helped us organize communications, document observations, and follow up on requests with high efficiency, which improved customer satisfaction and service quality. The technical support team showed excellent cooperation and immediate response to any inquiry or note. We recommend using the platform with full confidence, as it is a true partner in elevating customer service.'
      },
      author: {
        ar: 'محمد العتيبي',
        en: 'Mohammed Al-Otaibi'
      },
      position: {
        ar: 'المدير العام لفندق الواحة الدولية',
        en: 'General Manager of Al Waha International Hotel'
      },
      rating: 5
    },
    {
      company: {
        ar: 'مكتب إدارة الخدمات',
        en: 'Services Management Office'
      },
      text: {
        ar: 'نحن في مكتب ادارة الخدمات نفخر باستخدامنا لمنصة Sondos AI التي أحدثت نقلة نوعية في أسلوب تواصلنا مع المراجعين وتنظيم سير المعاملات اليومية. فقد ساعدتنا المنصة على إدارة المكالمات بكفاءة عالية، وتوفير تقارير دقيقة عن الأداء والاتصالات، مما أسهم في رفع جودة الخدمة وتسريع إنجاز الطلبات. كما قدم فريق الدعم الفني مساندة متميزة على مدار الساعة. نوصي جميع الجهات الحكومية والخاصة بالاستفادة من هذه المنصة الرائدة في مجال الذكاء الاصطناعي وخدمة العملاء.',
        en: 'We at the Services Management Office are proud to use the Sondos AI platform, which has brought a qualitative shift in our communication style with clients and the organization of daily transactions. The platform helped us manage calls with high efficiency and provide accurate reports on performance and communications, which contributed to improving service quality and accelerating request completion. The technical support team also provided excellent support around the clock. We recommend all government and private entities to benefit from this leading platform in the field of artificial intelligence and customer service.'
      },
      author: {
        ar: 'سارة الدوسري',
        en: 'Sarah Al-Dosari'
      },
      position: {
        ar: 'مديرة مكتب إدارة الخدمات',
        en: 'Director of Services Management Office'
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
              className='relative bg-white p-8 rounded-2xl shadow-sm border border-gray-200 hover:shadow-xl transition-all duration-300 hover:border-[#3d2daa]'
            >
              <div className='absolute -top-4 -left-4 w-12 h-12 bg-gradient-to-br from-[#3d2daa] to-[#6e59cf] rounded-full flex items-center justify-center shadow-lg'>
                <Quote className='h-6 w-6 text-white' />
              </div>

              <div className='flex gap-1 mb-4'>
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className='h-5 w-5 fill-[#6e59cf] text-[#6e59cf]' />
                ))}
              </div>

              <p className='text-gray-700 text-base mb-6 leading-relaxed'>
                "{testimonial.text[locale === 'ar' ? 'ar' : 'en']}"
              </p>

              <div className='border-t pt-4'>
                <p className='font-bold text-gray-900 mb-1'>
                  {testimonial.author[locale === 'ar' ? 'ar' : 'en']}
                </p>
                <p className='text-gray-600 text-sm'>
                  {testimonial.position[locale === 'ar' ? 'ar' : 'en']}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  )
}
