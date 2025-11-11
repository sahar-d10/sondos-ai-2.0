import React from 'react'
import { useLanguage } from '@/hooks/useLanguage'

interface ContactFormProps {
  formUrl: string
}

export default function ContactForm({ formUrl }: ContactFormProps) {
  const { locale } = useLanguage()
  
  const actualFormUrl = formUrl.includes('useDraft=true') 
    ? formUrl 
    : `${formUrl}${formUrl.includes('?') ? '&' : '?'}useDraft=true`

  return (
    <div className='w-full bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200'>
      <div className='bg-gradient-to-r from-[#3d2daa] to-[#ff443b] p-6'>
        <h2 className='text-2xl sm:text-3xl font-bold text-white text-center'>
          {locale === 'ar' ? '📝 ابدأ تجربتك المجانية الآن' : '📝 Start Your Free Trial Now'}
        </h2>
        <p className='text-white/90 text-center mt-2'>
          {locale === 'ar' 
            ? 'املأ النموذج وسنتواصل معك في أقرب وقت' 
            : 'Fill out the form and we\'ll contact you soon'}
        </p>
      </div>
      
      <div className='w-full' style={{ height: '700px' }}>
        <iframe
          src={actualFormUrl}
          style={{
            width: '100%',
            height: '100%',
            border: 'none'
          }}
          title={locale === 'ar' ? 'نموذج سندس AI' : 'Sondos AI Form'}
          allow='fullscreen; clipboard-write'
        />
      </div>
    </div>
  )
}
