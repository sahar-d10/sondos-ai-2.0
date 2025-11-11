import Container from './Container'
import Section from './Section'
import Button from './Button'
import { useLanguage } from '@/hooks/useLanguage'
import { Rocket, Play } from 'lucide-react'
import { Link } from 'wouter'

export default function FinalCTA() {
  const { locale } = useLanguage()

  return (
    <Section className='bg-gradient-to-br from-blue-600 via-purple-600 to-blue-700 text-white relative overflow-hidden'>
      <div className='absolute inset-0 opacity-10'>
        <div className='absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl'></div>
        <div className='absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl'></div>
      </div>
      
      <Container>
        <div className='relative z-10 text-center max-w-4xl mx-auto'>
          <div className='mb-8'>
            <div className='inline-block p-4 bg-white/10 backdrop-blur-sm rounded-2xl mb-6'>
              <Rocket className='h-16 w-16 text-white' />
            </div>
          </div>

          <h2 className='text-responsive-3xl sm:text-responsive-4xl lg:text-responsive-5xl font-bold mb-6'>
            {locale === 'ar' ? '🔥 ابدأ الآن وخل الذكاء يتصل بدلًا عنك' : '🔥 Start Now and Let AI Call for You'}
          </h2>

          <p className='text-responsive-lg sm:text-responsive-xl mb-10 text-blue-100'>
            {locale === 'ar' 
              ? 'انضم لآلاف الشركات التي تستخدم الذكاء الاصطناعي لزيادة مبيعاتها'
              : 'Join thousands of companies using AI to increase their sales'}
          </p>

          <div className='flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center'>
            <a 
              href="/free-trial"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                variant="secondary"
                size="lg"
                className='btn-responsive touch-target bg-white text-blue-600 hover:bg-gray-100'
              >
                <Play className='h-5 w-5' />
                {locale === 'ar' ? 'جرّب مجانًا' : 'Try for Free'}
              </Button>
            </a>
            
            <Link href='/contact'>
              <Button
                variant="primary"
                size="lg"
                className='btn-responsive touch-target bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 border-2 border-white/20'
              >
                {locale === 'ar' ? 'تواصل معنا الآن' : 'Contact Us Now'}
              </Button>
            </Link>
          </div>
        </div>
      </Container>
    </Section>
  )
}
