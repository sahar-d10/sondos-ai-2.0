import Container from './Container'
import Section from './Section'
import { useLanguage } from '@/hooks/useLanguage'
import { Award, Target, Heart } from 'lucide-react'

export default function AboutTrust() {
  const { locale } = useLanguage()

  return (
    <Section className='bg-gradient-to-b from-white to-gray-50'>
      <Container>
        <div className='max-w-4xl mx-auto'>
          <div className='text-center mb-10'>
            <h2 className='text-responsive-3xl sm:text-responsive-4xl font-bold mb-4 text-gray-900'>
              {locale === 'ar' ? 'من نحن' : 'About Us'}
            </h2>
          </div>

          <div className='bg-white rounded-2xl p-8 md:p-12 shadow-sm border border-gray-100'>
            <p className='text-responsive-lg text-gray-700 leading-relaxed mb-8 text-center'>
              {locale === 'ar'
                ? 'نحن في منصة سندس فريق من المهندسين والمطورين والمستشارين المتخصصين في الذكاء الاصطناعي ومعالجة اللغات.'
                : 'At Sondos platform, we are a team of engineers, developers, and consultants specialized in artificial intelligence and language processing.'}
            </p>

            <div className='grid md:grid-cols-3 gap-6 mt-10'>
              <div className='text-center'>
                <div className='w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4'>
                  <Award className='h-8 w-8 text-blue-600' />
                </div>
                <h3 className='font-semibold text-lg mb-2'>
                  {locale === 'ar' ? 'خبرة واسعة' : 'Extensive Experience'}
                </h3>
                <p className='text-gray-600 text-sm'>
                  {locale === 'ar'
                    ? 'سنوات من الخبرة في الذكاء الاصطناعي'
                    : 'Years of AI expertise'}
                </p>
              </div>

              <div className='text-center'>
                <div className='w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4'>
                  <Target className='h-8 w-8 text-purple-600' />
                </div>
                <h3 className='font-semibold text-lg mb-2'>
                  {locale === 'ar' ? 'تركيز على النتائج' : 'Results-Focused'}
                </h3>
                <p className='text-gray-600 text-sm'>
                  {locale === 'ar'
                    ? 'نقيس نجاحنا بنتائج عملائنا'
                    : 'We measure success by client results'}
                </p>
              </div>

              <div className='text-center'>
                <div className='w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4'>
                  <Heart className='h-8 w-8 text-green-600' />
                </div>
                <h3 className='font-semibold text-lg mb-2'>
                  {locale === 'ar' ? 'شغف بالابتكار' : 'Passion for Innovation'}
                </h3>
                <p className='text-gray-600 text-sm'>
                  {locale === 'ar'
                    ? 'نحب ما نعمل ونطور باستمرار'
                    : 'We love what we do and constantly innovate'}
                </p>
              </div>
            </div>

            <div className='mt-10 p-6 bg-gradient-to-r from-primary/5 to-purple-100/50 rounded-xl border border-primary/20'>
              <p className='text-responsive-lg font-semibold text-center text-gray-900'>
                {locale === 'ar'
                  ? 'نؤمن أن النجاح يقاس بتحقيق نتائج حقيقية لأعمالك'
                  : 'We believe success is measured by achieving real results for your business'}
              </p>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  )
}
