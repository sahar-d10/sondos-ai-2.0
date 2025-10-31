import Container from './Container'
import Section from './Section'
import Button from './Button'
import { useLanguage } from '@/hooks/useLanguage'
import { ArrowRight, Calendar } from 'lucide-react'

export default function BlogTeaser() {
  const { locale } = useLanguage()

  const articles = [
    {
      title: {
        ar: 'كيف تقلل تكاليف خدمة العملاء باستخدام المساعد الصوتي؟',
        en: 'How to Reduce Customer Service Costs Using Voice Assistants?'
      },
      excerpt: {
        ar: 'اكتشف كيف يمكن للذكاء الاصطناعي الصوتي أن يخفض تكاليفك بنسبة تصل إلى 70%',
        en: 'Discover how voice AI can reduce your costs by up to 70%'
      },
      date: {
        ar: '١٥ نوفمبر ٢٠٢٤',
        en: 'November 15, 2024'
      }
    },
    {
      title: {
        ar: 'أفضل ممارسات الذكاء الاصطناعي في الاتصالات',
        en: 'Best AI Practices in Communications'
      },
      excerpt: {
        ar: 'تعرف على أحدث الاستراتيجيات لتطبيق الذكاء الاصطناعي في خدمة العملاء',
        en: 'Learn the latest strategies for implementing AI in customer service'
      },
      date: {
        ar: '٨ نوفمبر ٢٠٢٤',
        en: 'November 8, 2024'
      }
    },
    {
      title: {
        ar: 'مستقبل الأتمتة في تجربة العملاء',
        en: 'The Future of Automation in Customer Experience'
      },
      excerpt: {
        ar: 'استكشف التوجهات المستقبلية وكيف ستغير الذكاء الاصطناعي طريقة تواصلك مع عملائك',
        en: 'Explore future trends and how AI will transform your customer communication'
      },
      date: {
        ar: '١ نوفمبر ٢٠٢٤',
        en: 'November 1, 2024'
      }
    }
  ]

  return (
    <Section className='bg-white'>
      <Container>
        <div className='text-center mb-12'>
          <h2 className='text-responsive-3xl sm:text-responsive-4xl font-bold mb-4 text-gray-900'>
            {locale === 'ar' ? 'تابع أحدث مقالاتنا' : 'Follow Our Latest Articles'}
          </h2>
          <p className='text-responsive-lg text-gray-600 max-w-2xl mx-auto'>
            {locale === 'ar'
              ? 'مقالات وأفكار حول الذكاء الاصطناعي وخدمة العملاء'
              : 'Articles and insights about AI and customer service'}
          </p>
        </div>

        <div className='grid md:grid-cols-3 gap-6 lg:gap-8'>
          {articles.map((article, index) => (
            <div
              key={index}
              className='group bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300'
            >
              <div className='h-48 bg-gradient-to-br from-primary/20 to-purple-200'></div>
              <div className='p-6'>
                <div className='flex items-center gap-2 text-sm text-gray-500 mb-3'>
                  <Calendar className='h-4 w-4' />
                  <span>{article.date[locale === 'ar' ? 'ar' : 'en']}</span>
                </div>
                <h3 className='text-xl font-bold mb-3 text-gray-900 group-hover:text-primary transition-colors'>
                  {article.title[locale === 'ar' ? 'ar' : 'en']}
                </h3>
                <p className='text-gray-600 mb-4 line-clamp-2'>
                  {article.excerpt[locale === 'ar' ? 'ar' : 'en']}
                </p>
                <button className='flex items-center gap-2 text-primary font-semibold group-hover:gap-3 transition-all'>
                  {locale === 'ar' ? 'اقرأ المزيد' : 'Read More'}
                  <ArrowRight className='h-4 w-4' />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className='text-center mt-10'>
          <Button
            href="/blog"
            variant="secondary"
            size="lg"
          >
            {locale === 'ar' ? 'عرض جميع المقالات' : 'View All Articles'}
            <ArrowRight className='h-5 w-5' />
          </Button>
        </div>
      </Container>
    </Section>
  )
}
