import Container from './Container'
import Section from './Section'
import { useLanguage } from '@/hooks/useLanguage'
import { Bot, Globe, Zap } from 'lucide-react'

export default function WhatIsSondos() {
  const { locale } = useLanguage()

  return (
    <Section className='bg-gradient-to-b from-white to-gray-50'>
      <Container>
        <div className='max-w-4xl mx-auto text-center'>
          {/* Title */}
          <h2 className='text-responsive-3xl sm:text-responsive-4xl font-bold mb-6 text-gray-900'>
            {locale === 'ar' ? 'ما هي منصة سندس؟' : 'What is Sondos AI Platform?'}
          </h2>

          {/* Description */}
          <div className='space-y-6'>
            <p className='text-responsive-lg text-gray-700 leading-relaxed'>
              {locale === 'ar'
                ? 'منصة سندس هي نظام ذكاء اصطناعي متطور متخصص في إدارة المكالمات الصوتية بشكل ذكي وسلس.'
                : 'Sondos AI platform is an advanced AI system specialized in managing voice calls intelligently and seamlessly.'}
            </p>

            <p className='text-responsive-lg text-gray-700 leading-relaxed'>
              {locale === 'ar'
                ? 'تتحدث 40 لغة، وتتعامل مع العملاء أفضل من فريق كامل وبشكل أسرع، وأتقن، وبأقل تكاليف.'
                : 'It speaks 40 languages and handles customers better than an entire team—faster, more accurate, and at lower costs.'}
            </p>

            <p className='text-responsive-xl font-semibold text-primary mt-8'>
              {locale === 'ar'
                ? 'انطلق بمشروعك بثقة، ودع "سندس" تتولى القيادة.'
                : 'Launch your project with confidence, and let "Sondos AI" take the lead.'}
            </p>
          </div>

          {/* Features Grid */}
          <div className='grid md:grid-cols-3 gap-6 mt-12'>
            <div className='p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow'>
              <div className='w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4'>
                <Bot className='h-6 w-6 text-blue-600' />
              </div>
              <h3 className='font-semibold text-lg mb-2'>
                {locale === 'ar' ? 'ذكاء متقدم' : 'Advanced Intelligence'}
              </h3>
              <p className='text-gray-600 text-sm'>
                {locale === 'ar'
                  ? 'نظام ذكاء اصطناعي متطور يفهم ويستجيب بشكل طبيعي'
                  : 'Advanced AI system that understands and responds naturally'}
              </p>
            </div>

            <div className='p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow'>
              <div className='w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4'>
                <Globe className='h-6 w-6 text-purple-600' />
              </div>
              <h3 className='font-semibold text-lg mb-2'>
                {locale === 'ar' ? '40+ لغة' : '40+ Languages'}
              </h3>
              <p className='text-gray-600 text-sm'>
                {locale === 'ar'
                  ? 'دعم متعدد اللغات واللهجات للتواصل العالمي'
                  : 'Multilingual and dialect support for global communication'}
              </p>
            </div>

            <div className='p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow'>
              <div className='w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4'>
                <Zap className='h-6 w-6 text-green-600' />
              </div>
              <h3 className='font-semibold text-lg mb-2'>
                {locale === 'ar' ? 'أداء فائق' : 'Superior Performance'}
              </h3>
              <p className='text-gray-600 text-sm'>
                {locale === 'ar'
                  ? 'أسرع وأدق وأقل تكلفة من الفرق التقليدية'
                  : 'Faster, more accurate, and more cost-effective than traditional teams'}
              </p>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  )
}
