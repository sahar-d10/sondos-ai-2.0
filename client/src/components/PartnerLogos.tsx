import { useInView } from 'react-intersection-observer'
import { useLanguage } from '@/hooks/useLanguage'
import Container from './Container'
import Section from './Section'
import LogoMarquee from './LogoMarquee'

export default function PartnerLogos() {
  const { locale } = useLanguage()
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  })

  return (
    <Section className="py-16 md:py-20 bg-gradient-to-b from-white to-gray-50">
      <Container>
        <div 
          ref={ref}
          className={`
            transition-all duration-1000 ease-out
            ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
          `}
        >
          <div className='text-center mb-12'>
            <p className='text-sm sm:text-base text-[#94A3B8] font-medium'>
              {locale === 'ar' ? 'تعتمد علينا الأنظمة المتقدمة' : 'Trusted by advanced systems'}
            </p>
          </div>
          <LogoMarquee />
        </div>
      </Container>
    </Section>
  )
}
