import { Mail, Phone, MapPin, Clock, MessageCircle } from 'lucide-react'
import Container from '@/components/Container'
import Section from '@/components/Section'
import SEOHead from '@/components/SEOHead'
import ContactForm from '@/components/ContactForm'
import { useLanguage } from '@/hooks/useLanguage'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

export default function Contact() {
  const { locale } = useLanguage()
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  const faqs = [
    {
      question: locale === 'ar' ? 'هل النظام يتحدث بلهجة عربية؟' : 'Does the system speak in Arabic dialect?',
      answer: locale === 'ar' ? 'نعم — يدعم السعودي والخليجي ولهجات عربية أخرى.' : 'Yes — supports Saudi, Gulf, and other Arabic dialects.'
    },
    {
      question: locale === 'ar' ? 'هل يحل محل الموظفين؟' : 'Does it replace employees?',
      answer: locale === 'ar' ? 'يساعد فريقك ولا يستبدله — يركز الموظف على المهام المهمة ونترك المكالمات للنظام.' : 'It helps your team, not replaces it — employees focus on important tasks while the system handles calls.'
    },
    {
      question: locale === 'ar' ? 'هل أحتاج معدات خاصة؟' : 'Do I need special equipment?',
      answer: locale === 'ar' ? 'لا — يعمل على أي نظام هاتف / سنترال.' : 'No — works with any phone system.'
    },
    {
      question: locale === 'ar' ? 'هل يمكن التدريب على معلومات الشركة؟' : 'Can it be trained on company information?',
      answer: locale === 'ar' ? 'نعم — يتم تخصيصه بناءً على خدماتك ومنتجاتك.' : 'Yes — customized based on your services and products.'
    }
  ]

  return (
    <>
      <SEOHead
        title={locale === 'ar' ? 'تواصل معنا - Sondos AI' : 'Contact Us - Sondos AI'}
        description={locale === 'ar' 
          ? 'تواصل مع فريق Sondos AI - نحن هنا للإجابة على جميع أسئلتك واستفساراتك حول نظام الذكاء الاصطناعي الصوتي'
          : 'Contact Sondos AI team - We are here to answer all your questions about our AI voice system'
        }
      />

      <Section className='bg-gradient-to-b from-gray-50 to-white pt-32 pb-20'>
        <Container>
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className='text-center mb-16'
          >
            <h1 className='text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-[#3d2daa] via-[#6e59cf] to-[#ff443b] bg-clip-text text-transparent'>
              {locale === 'ar' ? '📞 تواصل معنا' : '📞 Contact Us'}
            </h1>
            <p className='text-xl sm:text-2xl text-gray-600 max-w-3xl mx-auto'>
              {locale === 'ar' 
                ? 'هل لديك مشروع أو استفسار؟ يسعدنا خدمتك 👇'
                : 'Have a project or inquiry? We\'re happy to help 👇'
              }
            </p>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className='mb-20 max-w-5xl mx-auto'
          >
            <ContactForm formUrl="https://automate.sondos-ai.com/forms/tfSVkx8EvHI1JIHHa1apw" />
          </motion.div>

          {/* Contact Cards */}
          <div className='grid md:grid-cols-2 gap-8 mb-20 max-w-4xl mx-auto'>
            {/* Email Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className='bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-gray-100'
            >
              <div className='flex items-start gap-4'>
                <div className='w-12 h-12 bg-gradient-to-br from-[#3d2daa] to-[#6e59cf] rounded-xl flex items-center justify-center flex-shrink-0'>
                  <Mail className='h-6 w-6 text-white' />
                </div>
                <div className='flex-1'>
                  <h3 className='text-xl font-bold text-gray-900 mb-2'>
                    {locale === 'ar' ? '📧 البريد الإلكتروني' : '📧 Email'}
                  </h3>
                  <a 
                    href='mailto:info@sondos-ai.com'
                    className='text-[#3d2daa] hover:text-[#6e59cf] font-medium transition-colors'
                  >
                    info@sondos-ai.com
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Phone Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className='bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-gray-100'
            >
              <div className='flex items-start gap-4'>
                <div className='w-12 h-12 bg-gradient-to-br from-[#6e59cf] to-[#ff443b] rounded-xl flex items-center justify-center flex-shrink-0'>
                  <Phone className='h-6 w-6 text-white' />
                </div>
                <div className='flex-1'>
                  <h3 className='text-xl font-bold text-gray-900 mb-2'>
                    {locale === 'ar' ? '📞 رقم التواصل' : '📞 Phone Number'}
                  </h3>
                  <a 
                    href='tel:+966539332954'
                    className='text-[#3d2daa] hover:text-[#6e59cf] font-medium transition-colors block mb-2'
                  >
                    +966 53 933 2954
                  </a>
                  <div className='flex items-center gap-2 text-gray-600'>
                    <MapPin className='h-4 w-4' />
                    <span className='text-sm'>
                      {locale === 'ar' ? '📍 المملكة العربية السعودية' : '📍 Saudi Arabia'}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Response Time */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className='text-center mb-20'
          >
            <div className='inline-flex items-center gap-3 bg-gradient-to-r from-green-50 to-blue-50 px-8 py-4 rounded-full border border-green-200'>
              <Clock className='h-5 w-5 text-green-600' />
              <span className='text-lg font-semibold text-gray-800'>
                {locale === 'ar' ? 'نرد خلال 24 ساعة' : 'We respond within 24 hours'}
              </span>
            </div>
          </motion.div>

          {/* WhatsApp CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className='text-center mb-20'
          >
            <a
              href='https://wa.me/966539332954'
              target='_blank'
              rel='noopener noreferrer'
              className='inline-flex items-center gap-3 bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105'
            >
              <MessageCircle className='h-6 w-6' />
              {locale === 'ar' ? 'تواصل عبر واتساب' : 'Contact via WhatsApp'}
            </a>
          </motion.div>

          {/* FAQ Section */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className='max-w-4xl mx-auto'
          >
            <h2 className='text-3xl sm:text-4xl font-bold text-center mb-12 bg-gradient-to-r from-[#3d2daa] to-[#ff443b] bg-clip-text text-transparent'>
              {locale === 'ar' ? '❓ الأسئلة المتكررة' : '❓ Frequently Asked Questions'}
            </h2>

            <div className='space-y-6'>
              {faqs.map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.1 * index }}
                  className='bg-white rounded-2xl p-6 sm:p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow'
                >
                  <h3 className='text-lg sm:text-xl font-bold text-gray-900 mb-3'>
                    {faq.question}
                  </h3>
                  <p className='text-gray-600 leading-relaxed'>
                    {faq.answer}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </Container>
      </Section>
    </>
  )
}
