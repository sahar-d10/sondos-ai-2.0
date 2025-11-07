import { useEffect } from 'react'
import Container from '@/components/Container'
import Section from '@/components/Section'
import { useLanguage } from '@/hooks/useLanguage'

export default function Signup() {
  const { locale } = useLanguage()

  useEffect(() => {
    window.location.href = 'https://app.sondos-ai.com/signup'
  }, [])

  return (
    <Section>
      <Container>
        <div className='mx-auto max-w-md py-20 text-center'>
          <div className='rounded-2xl bg-white p-8 shadow-custom'>
            <h1 className='mb-4 text-2xl font-bold'>
              {locale === 'ar' ? 'انضم إلى Sondos AI' : 'Join Sondos AI'}
            </h1>
            <p className='text-gray-600'>
              {locale === 'ar' 
                ? 'جاري التحويل إلى صفحة التسجيل...'
                : 'Redirecting to signup page...'
              }
            </p>
            <div className='mt-6'>
              <div className='animate-spin h-6 w-6 border-2 border-primary border-t-transparent rounded-full mx-auto'></div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  )
}
