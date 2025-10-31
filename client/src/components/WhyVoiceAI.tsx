import Container from './Container'
import Section from './Section'
import { useLanguage } from '@/hooks/useLanguage'
import { CheckCircle, Zap } from 'lucide-react'

export default function WhyVoiceAI() {
  const { locale } = useLanguage()

  const reasons = [
    {
      text: {
        ar: 'يردّون أكثر على المكالمات',
        en: 'Respond more to phone calls'
      }
    },
    {
      text: {
        ar: 'يثقون بالتواصل البشري',
        en: 'Trust human-like communication'
      }
    },
    {
      text: {
        ar: 'يحتاجون تفاعل سريع وفوري',
        en: 'Need quick and instant interaction'
      }
    }
  ]

  return (
    <Section className='bg-white'>
      <Container>
        <div className='max-w-4xl mx-auto'>
          <div className='text-center mb-12'>
            <h2 className='text-responsive-3xl sm:text-responsive-4xl font-bold mb-6 text-gray-900'>
              {locale === 'ar' ? '💡 لماذا الذكاء الصوتي مهم اليوم؟' : '💡 Why Is Voice AI Important Today?'}
            </h2>
            <p className='text-responsive-lg text-gray-700 mb-8'>
              {locale === 'ar' ? 'لأن العملاء:' : 'Because customers:'}
            </p>
          </div>

          <div className='space-y-4 mb-12'>
            {reasons.map((reason, index) => (
              <div
                key={index}
                className='flex items-start gap-4 p-6 bg-gradient-to-r from-green-50 to-blue-50 rounded-xl hover:shadow-md transition-all duration-300'
              >
                <div className='flex-shrink-0'>
                  <div className='w-8 h-8 bg-green-500 rounded-full flex items-center justify-center'>
                    <CheckCircle className='h-5 w-5 text-white' />
                  </div>
                </div>
                <p className='text-lg text-gray-800 font-medium'>
                  {reason.text[locale === 'ar' ? 'ar' : 'en']}
                </p>
              </div>
            ))}
          </div>

          <div className='text-center p-8 bg-gradient-to-r from-purple-100 via-blue-100 to-purple-100 rounded-2xl border-2 border-purple-200'>
            <p className='text-responsive-xl sm:text-responsive-2xl font-bold text-gray-900 mb-2'>
              {locale === 'ar' 
                ? 'وموظفين المبيعات ما يقدرون يتصلون بكل شخص — لكن ذكاؤنا يقدر ⚡️' 
                : 'Sales employees can\'t call everyone — but our AI can ⚡️'}
            </p>
          </div>
        </div>
      </Container>
    </Section>
  )
}
