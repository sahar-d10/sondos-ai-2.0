import Container from './Container'
import Section from './Section'
import { useLanguage } from '@/hooks/useLanguage'
import { Mic, MessageCircle, Sparkles } from 'lucide-react'

export default function NaturalVoice() {
  const { locale } = useLanguage()

  return (
    <Section className='bg-white'>
      <Container>
        <div className='max-w-4xl mx-auto'>
          <div className='text-center mb-12'>
            <h2 className='text-responsive-3xl sm:text-responsive-4xl font-bold mb-6 text-gray-900'>
              {locale === 'ar' ? '🎤 صوت طبيعي 100%' : '🎤 100% Natural Voice'}
            </h2>
          </div>

          <div className='relative p-8 sm:p-12 bg-gradient-to-br from-purple-50 via-blue-50 to-purple-50 rounded-3xl border-2 border-purple-200 overflow-hidden'>
            <div className='absolute top-0 right-0 w-64 h-64 bg-purple-300 rounded-full opacity-10 blur-3xl'></div>
            <div className='absolute bottom-0 left-0 w-64 h-64 bg-blue-300 rounded-full opacity-10 blur-3xl'></div>
            
            <div className='relative z-10'>
              <div className='flex justify-center gap-4 mb-8'>
                <div className='w-16 h-16 bg-gradient-to-br from-purple-500 to-blue-600 rounded-2xl flex items-center justify-center animate-pulse'>
                  <Mic className='h-8 w-8 text-white' />
                </div>
                <div className='w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center animate-pulse delay-150'>
                  <MessageCircle className='h-8 w-8 text-white' />
                </div>
                <div className='w-16 h-16 bg-gradient-to-br from-purple-600 to-blue-500 rounded-2xl flex items-center justify-center animate-pulse delay-300'>
                  <Sparkles className='h-8 w-8 text-white' />
                </div>
              </div>

              <div className='text-center space-y-6'>
                <p className='text-responsive-xl sm:text-responsive-2xl font-bold text-gray-900'>
                  {locale === 'ar' 
                    ? 'محادثات طبيعية تسأل، تجاوب، تقنع، وتتابع.'
                    : 'Natural conversations that ask, answer, persuade, and follow up.'}
                </p>
                <p className='text-responsive-lg text-gray-700 font-medium'>
                  {locale === 'ar' 
                    ? 'مش روبوت ممل… صوت يتكلم ويبيع فعلاً.'
                    : 'Not a boring robot… a voice that actually talks and sells.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  )
}
