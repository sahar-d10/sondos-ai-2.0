import { useState } from 'react'
import { Phone, CheckCircle, Loader2 } from 'lucide-react'
import Container from '@/components/Container'
import Section from '@/components/Section'
import SEOHead from '@/components/SEOHead'
import Button from '@/components/Button'
import { useLanguage } from '@/hooks/useLanguage'
import { motion } from 'framer-motion'

export default function FreeTrial() {
  const { locale } = useLanguage()
  const [formData, setFormData] = useState({ name: '', email: '', phone: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError('')

    // Remove spaces from phone number for validation
    const cleanPhone = formData.phone.replace(/\s+/g, '')

    // Validate phone number starts with +
    if (!cleanPhone.startsWith('+')) {
      setError(locale === 'ar' 
        ? 'رقم الجوال يجب أن يبدأ بعلامة + (مثال: +966501234567)'
        : 'Phone number must start with + (example: +966501234567)'
      )
      setIsSubmitting(false)
      return
    }

    // Validate phone number has at least 10 digits after +
    const digits = cleanPhone.substring(1) // Remove +
    if (!/^[0-9]{10,15}$/.test(digits)) {
      setError(locale === 'ar' 
        ? 'رقم الجوال يجب أن يحتوي على 10-15 رقم بعد علامة +'
        : 'Phone number must contain 10-15 digits after +'
      )
      setIsSubmitting(false)
      return
    }

    try {
      const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxm1GkaEb2qH8mxb2Q0JxPPM6fL8rb4wp04nlNCyqw1XWRtYzbJqdhMiz5LVAeRABhG/exec'
      
      // Use GET request with query parameters for better compatibility with Google Apps Script
      // Send clean phone number without spaces
      const params = new URLSearchParams({
        name: formData.name,
        email: formData.email,
        phone: cleanPhone
      })
      
      const response = await fetch(`${GOOGLE_SCRIPT_URL}?${params.toString()}`, {
        method: 'GET',
        mode: 'no-cors'
      })

      // With no-cors, we can't read the response, so we assume success
      setIsSuccess(true)
      
    } catch (err) {
      console.error('Submission error:', err)
      setError(locale === 'ar' ? 'حدث خطأ. يرجى المحاولة مرة أخرى.' : 'An error occurred. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  return (
    <>
      <SEOHead
        title={locale === 'ar' ? 'تجربة مجانية - Sondos AI' : 'Free Trial - Sondos AI'}
        description={locale === 'ar' 
          ? 'ابدأ تجربتك المجانية مع Sondos AI - نظام الذكاء الاصطناعي الصوتي للمكالمات'
          : 'Start your free trial with Sondos AI - AI voice call automation system'
        }
      />

      <Section className='bg-gradient-to-b from-gray-50 to-white pt-32 pb-20 min-h-screen flex items-center'>
        <Container>
          <div className='max-w-2xl mx-auto'>
            {!isSuccess ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                {/* Header */}
                <div className='text-center mb-12'>
                  <h1 className='text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-[#3d2daa] via-[#6e59cf] to-[#ff443b] bg-clip-text text-transparent'>
                    {locale === 'ar' ? '✨ ابدأ تجربتك المجانية' : '✨ Start Your Free Trial'}
                  </h1>
                  <p className='text-xl text-gray-600'>
                    {locale === 'ar' 
                      ? 'املأ النموذج وسنتواصل معك خلال 24 ساعة'
                      : 'Fill out the form and we\'ll contact you within 24 hours'
                    }
                  </p>
                </div>

                {/* Form */}
                <div className='bg-white rounded-2xl shadow-2xl p-8 sm:p-12 border border-gray-200'>
                  <form onSubmit={handleSubmit} className='space-y-6'>
                    {/* Name Field */}
                    <div>
                      <label 
                        htmlFor='name' 
                        className='block text-lg font-semibold text-gray-900 mb-2'
                      >
                        {locale === 'ar' ? 'الاسم الكامل' : 'Full Name'}
                        <span className='text-red-500 ml-1'>*</span>
                      </label>
                      <input
                        type='text'
                        id='name'
                        name='name'
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className='w-full px-4 py-3 text-lg border-2 border-gray-300 rounded-xl focus:border-[#3d2daa] focus:ring-2 focus:ring-[#3d2daa]/20 transition-all outline-none'
                        placeholder={locale === 'ar' ? 'أدخل اسمك الكامل' : 'Enter your full name'}
                      />
                    </div>

                    {/* Email Field */}
                    <div>
                      <label 
                        htmlFor='email' 
                        className='block text-lg font-semibold text-gray-900 mb-2'
                      >
                        {locale === 'ar' ? 'البريد الإلكتروني' : 'Email Address'}
                        <span className='text-red-500 ml-1'>*</span>
                      </label>
                      <input
                        type='email'
                        id='email'
                        name='email'
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className='w-full px-4 py-3 text-lg border-2 border-gray-300 rounded-xl focus:border-[#3d2daa] focus:ring-2 focus:ring-[#3d2daa]/20 transition-all outline-none'
                        placeholder={locale === 'ar' ? 'example@email.com' : 'example@email.com'}
                      />
                    </div>

                    {/* Phone Field */}
                    <div>
                      <label 
                        htmlFor='phone' 
                        className='block text-lg font-semibold text-gray-900 mb-2'
                      >
                        {locale === 'ar' ? 'رقم الجوال' : 'Phone Number'}
                        <span className='text-red-500 ml-1'>*</span>
                      </label>
                      <input
                        type='tel'
                        id='phone'
                        name='phone'
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        className='w-full px-4 py-3 text-lg border-2 border-gray-300 rounded-xl focus:border-[#3d2daa] focus:ring-2 focus:ring-[#3d2daa]/20 transition-all outline-none'
                        placeholder={locale === 'ar' ? '+966 5X XXX XXXX' : '+966 5X XXX XXXX'}
                      />
                      <p className='text-sm text-gray-500 mt-1'>
                        {locale === 'ar' 
                          ? 'مثال: +966501234567'
                          : 'Example: +966501234567'
                        }
                      </p>
                    </div>

                    {/* Error Message */}
                    {error && (
                      <div className='bg-red-50 border-2 border-red-200 rounded-xl p-4 text-red-700'>
                        {error}
                      </div>
                    )}

                    {/* Submit Button */}
                    <Button
                      type='submit'
                      disabled={isSubmitting}
                      className='w-full bg-gradient-to-r from-[#3d2daa] to-[#ff443b] hover:shadow-lg hover:shadow-[#3d2daa]/30 text-white font-bold text-lg py-4 rounded-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed'
                    >
                      {isSubmitting ? (
                        <div className='flex items-center justify-center gap-2'>
                          <Loader2 className='h-5 w-5 animate-spin' />
                          <span>{locale === 'ar' ? 'جاري الإرسال...' : 'Submitting...'}</span>
                        </div>
                      ) : (
                        <span>{locale === 'ar' ? 'إرسال الطلب' : 'Submit Request'}</span>
                      )}
                    </Button>
                  </form>
                </div>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className='text-center'
              >
                {/* Success Message */}
                <div className='bg-white rounded-2xl shadow-2xl p-12 border border-gray-200'>
                  <div className='w-24 h-24 bg-gradient-to-r from-green-400 to-green-600 rounded-full flex items-center justify-center mx-auto mb-6'>
                    <CheckCircle className='h-12 w-12 text-white' />
                  </div>
                  <h2 className='text-3xl sm:text-4xl font-bold text-gray-900 mb-4'>
                    {locale === 'ar' ? 'تم استلام طلبك بنجاح!' : 'Your request has been received successfully!'}
                  </h2>
                  <p className='text-xl text-gray-600 mb-6'>
                    {locale === 'ar' 
                      ? 'وكيلنا الافتراضي سيتصل بك الآن خليك متاح على الرقم اللي أرسلته'
                      : 'Our virtual assistant will call you now, please be available on the number you sent'
                    }
                  </p>
                  
                  <div className='bg-gradient-to-r from-green-50 to-green-100 border-2 border-green-300 rounded-xl p-6 mt-6'>
                    <p className='text-lg text-gray-700 mb-3 font-semibold'>
                      {locale === 'ar' ? 'للتواصل السريع عبر واتساب:' : 'Quick contact via WhatsApp:'}
                    </p>
                    <a
                      href='https://wa.me/966539332954'
                      target='_blank'
                      rel='noopener noreferrer'
                      className='inline-flex items-center gap-3 bg-[#25D366] hover:bg-[#20BA5A] text-white font-bold text-xl px-8 py-4 rounded-xl transition-all duration-300 hover:scale-105 shadow-lg'
                    >
                      <svg className='w-6 h-6' fill='currentColor' viewBox='0 0 24 24'>
                        <path d='M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z'/>
                      </svg>
                      <span dir='ltr'>+966 53 933 2954</span>
                    </a>
                    <p className='text-sm text-gray-600 mt-4'>
                      {locale === 'ar' ? 'الأحد - الخميس (8 صباحاً - 5 مساءً)' : 'Sun - Thu (8 AM - 5 PM)'}
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </Container>
      </Section>
    </>
  )
}
