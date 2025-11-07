import Container from './Container'
import Section from './Section'
import Button from './Button'
import { useLanguage } from '@/hooks/useLanguage'
import { trackEvent } from '@/lib/analytics-helpers'
import { ArrowRight } from 'lucide-react'
import { Link } from 'wouter'

export default function CTASection() {
  const { locale } = useLanguage()

  return (
    <Section className='bg-gradient-to-br from-primary to-purple-700 text-white relative overflow-hidden'>
      {/* Background Pattern */}
      <div className='absolute inset-0 opacity-10'>
        <div className='absolute inset-0' style={{
          backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
          backgroundSize: '30px 30px'
        }}></div>
      </div>

      <Container>
        <div className='relative z-10 text-center max-w-3xl mx-auto'>
          <h2 className='text-responsive-3xl sm:text-responsive-4xl font-bold mb-6'>
            {locale === 'ar' ? 'لا تتأخر' : 'Don\'t Wait'}
          </h2>
          <p className='text-responsive-xl sm:text-responsive-2xl mb-8 opacity-90'>
            {locale === 'ar'
              ? 'جرّب النسخة التجريبية المجانية الآن'
              : 'Try the free trial now'}
          </p>
          <Link href='/contact'>
            <Button
              variant="secondary"
              size="lg"
              className='bg-white text-primary hover:bg-gray-50 btn-responsive touch-target'
              onClick={() => {
                trackEvent('cta_clicked', 'engagement', 'contact_us_cta')
              }}
            >
              {locale === 'ar' ? 'تواصل معنا الآن' : 'Contact Us Now'}
              <ArrowRight className='h-5 w-5' />
            </Button>
          </Link>
        </div>
      </Container>
    </Section>
  )
}
