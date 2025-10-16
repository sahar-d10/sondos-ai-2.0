import React from 'react'
import { Link } from 'wouter'
import { useState, useEffect } from 'react'
import {
  ArrowUp,
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Award,
  Shield,
  Zap,
} from 'lucide-react'
import Container from './Container'
import Logo from './Logo'
import { useLanguage } from '@/hooks/useLanguage'
import { messages } from '@/lib/messages'

interface FooterSection {
  title: string
  links: FooterLink[]
}

interface FooterLink {
  label: string
  href: string
  external?: boolean
  icon?: React.ReactNode
}

interface SocialLink {
  name: string
  href: string
  icon: React.ReactNode
  color: string
}

export default function Footer() {
  const { locale } = useLanguage()
  const t = messages[locale as keyof typeof messages] || messages.en
  const [email, setEmail] = useState('')
  const [showBackToTop, setShowBackToTop] = useState(false)
  const [isSubscribing, setIsSubscribing] = useState(false)

  // Show back to top button when scrolled
  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 600)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Social media links
  const socialLinks: SocialLink[] = [
    {
      name: 'Linkedin',
      href: 'https://www.linkedin.com/company/sondoscallcenter/',
      icon: <Linkedin className='h-5 w-5' />,
      color: 'hover:text-blue-400',
    },
  ]

  // Footer sections
  const footerSections: FooterSection[] = [
    {
      title: t.footer.sections.product,
      links: [
        { label: t.nav.industries, href: '/industries' },
        { label: t.nav.pricing, href: '/pricing' },
        { label: t.nav.integrations, href: '/integrations' },
        { label: t.nav.getStarted, href: 'https://app.sondos-ai.com/login', external: true },
      ],
    },
    {
      title: t.footer.sections.resources,
      links: [
        { label: t.nav.resources, href: '/resources' },
        { label: t.nav.blog, href: '/blog' },
        { label: t.nav.caseStudies, href: '/case-studies' },
      ],
    },
    {
      title: t.footer.sections.legal,
      links: [
        { label: t.footer.legal.privacy, href: '/privacy' },
        { label: t.footer.legal.terms, href: '/terms' },
      ],
    },
  ]

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return

    setIsSubscribing(true)
    try {
      // Newsletter subscription logic here
      // console.log('Newsletter subscription:', email)
      setEmail('')
    } catch (error) {
      // console.error('Newsletter subscription error:', error)
    } finally {
      setIsSubscribing(false)
    }
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer
      className='footer-responsive relative bg-gray-900 text-white'
      role='contentinfo'
      aria-label={
        locale === 'ar'
          ? 'تذييل الصفحة - روابط ومعلومات إضافية'
          : 'Page footer - additional links and information'
      }
    >
      {/* Main Footer Content */}
      <Container>
        <div className='py-12 sm:py-16 lg:py-20'>
          {/* Top Section - Company Info and Newsletter */}
          <div className='mb-12 grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12'>
            {/* Company Information */}
            <div className='space-y-6'>
              <div className='flex items-center space-x-3 rtl:space-x-reverse'>
                <Logo
                  variant='light'
                  useLockup={false}
                  showText={true}
                  showTagline={false}
                  size={40}
                />
              </div>

              <p className='text-responsive-base max-w-md leading-relaxed text-gray-300'>
                {locale === 'ar'
                  ? 'سندس AI - منصة الذكاء الاصطناعي المتقدمة لحلول الاتصال الذكية. نحن نحدث طريقة تفاعل الشركات مع عملائها من خلال وكلاء الذكاء الاصطناعي المتطورين.'
                  : 'Sondos AI - Advanced AI platform for intelligent communication solutions. We revolutionize how businesses interact with their customers through sophisticated AI agents.'}
              </p>

              {/* Contact Information */}
              <div className='space-y-3'>
                <div className='flex items-center space-x-3 text-gray-300 rtl:space-x-reverse'>
                  <Mail className='h-5 w-5 text-primary' />
                  <span className='text-responsive-sm'>info@sondos-ai.com</span>
                </div>
                <div className='flex items-center space-x-3 text-gray-300 rtl:space-x-reverse'>
                  <Phone className='h-5 w-5 text-primary' />
                  <span className='text-responsive-sm ltr' dir='ltr'>
                    +966115102700
                  </span>
                </div>

                <div className='flex items-center space-x-3 text-gray-300 rtl:space-x-reverse'>
                  <MapPin className='h-5 w-5 text-primary' />
                  <span className='text-responsive-sm'>
                    {locale === 'ar' ? 'الرياض، المملكة العربية السعودية' : 'Riyadh, Saudi Arabia'}
                  </span>
                </div>
              </div>

              {/* Social Links */}
              <div className='flex space-x-4 rtl:space-x-reverse'>
                {socialLinks.map(social => (
                  <a
                    key={social.name}
                    href={social.href}
                    target='_blank'
                    rel='noopener noreferrer'
                    className={`social-link touch-target flex h-10 w-10 items-center justify-center rounded-full bg-gray-800 text-gray-300 transition-all duration-300 ${social.color} hover:bg-gray-700`}
                    aria-label={`${social.name} - ${locale === 'ar' ? 'يفتح في نافذة جديدة' : 'opens in new window'}`}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Newsletter Subscription */}
            <div className='space-y-6'>
              <div>
                <h3 className='text-responsive-xl mb-2 font-bold text-white'>
                  {locale === 'ar' ? 'اشترك في النشرة الإخبارية' : 'Subscribe to Newsletter'}
                </h3>
                <p className='text-responsive-sm text-gray-300'>
                  {locale === 'ar'
                    ? 'احصل على آخر التحديثات والأخبار حول الذكاء الاصطناعي وحلول الاتصال'
                    : 'Get the latest updates and news about AI and communication solutions'}
                </p>
              </div>

              <form onSubmit={handleNewsletterSubmit} className='space-y-4'>
                <div className='flex flex-col gap-3 sm:flex-row'>
                  <input
                    type='email'
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder={locale === 'ar' ? 'بريدك الإلكتروني' : 'Your email'}
                    className='input-responsive flex-1 rounded-lg border border-gray-700 bg-gray-800 text-white placeholder-gray-400 focus:border-transparent focus:ring-2 focus:ring-primary'
                    required
                    aria-label={
                      locale === 'ar' ? 'أدخل بريدك الإلكتروني' : 'Enter your email address'
                    }
                  />
                  <button
                    type='submit'
                    disabled={isSubscribing}
                    className='btn-responsive touch-target hover:bg-primary/90 rounded-lg bg-primary px-6 py-3 font-medium text-white transition-colors disabled:cursor-not-allowed disabled:opacity-50'
                    aria-label={
                      locale === 'ar' ? 'اشتراك في النشرة الإخبارية' : 'Subscribe to newsletter'
                    }
                  >
                    {isSubscribing
                      ? locale === 'ar'
                        ? 'جاري الاشتراك...'
                        : 'Subscribing...'
                      : locale === 'ar'
                        ? 'اشتراك'
                        : 'Subscribe'}
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Middle Section - Footer Links */}
          <div className='grid grid-cols-1 gap-8 border-t border-gray-800 py-8 sm:grid-cols-2 lg:grid-cols-3'>
            {footerSections.map(section => (
              <div key={section.title} className='space-y-4'>
                <h4 className='text-responsive-lg font-semibold text-white'>{section.title}</h4>
                <ul className='space-y-2'>
                  {section.links.map(link => (
                    <li key={link.href}>
                      {link.external ? (
                        <a
                          href={link.href}
                          target='_blank'
                          rel='noopener noreferrer'
                          className='footer-link touch-target text-responsive-sm block text-gray-300 transition-colors hover:text-white'
                          aria-label={`${link.label} - ${locale === 'ar' ? 'يفتح في نافذة جديدة' : 'opens in new window'}`}
                        >
                          {link.label}
                        </a>
                      ) : (
                        <Link
                          href={link.href}
                          className='footer-link touch-target text-responsive-sm block text-gray-300 transition-colors hover:text-white'
                        >
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Bottom Section - Copyright and Additional Info */}
          <div className='flex flex-col items-center justify-between space-y-4 border-t border-gray-800 pt-8 sm:flex-row sm:space-y-0'>
            <div className='text-responsive-sm text-center text-gray-400 sm:text-left'>
              <p>
                © {new Date().getFullYear()} Sondos AI.{' '}
                {locale === 'ar' ? 'جميع الحقوق محفوظة' : 'All rights reserved'}.
              </p>
            </div>

            <div className='text-responsive-sm flex items-center space-x-6 text-gray-400 rtl:space-x-reverse'>
              <div className='flex items-center space-x-2 rtl:space-x-reverse'>
                <Shield className='h-4 w-4 text-green-400' />
                <span>{locale === 'ar' ? 'آمن 100%' : '100% Secure'}</span>
              </div>
              <div className='flex items-center space-x-2 rtl:space-x-reverse'>
                <Zap className='h-4 w-4 text-yellow-400' />
                <span>{locale === 'ar' ? 'سريع' : 'Fast'}</span>
              </div>
              <div className='flex items-center space-x-2 rtl:space-x-reverse'>
                <Award className='h-4 w-4 text-blue-400' />
                <span>{locale === 'ar' ? 'موثوق' : 'Reliable'}</span>
              </div>
            </div>
          </div>
        </div>
      </Container>

      {/* Back to Top Button */}
      <button
        onClick={scrollToTop}
        className={`back-to-top touch-target hover:bg-primary/90 fixed bottom-6 right-6 z-50 rounded-full bg-primary p-3 text-white shadow-lg transition-all duration-300 ${
          showBackToTop ? 'visible' : ''
        }`}
        aria-label={locale === 'ar' ? 'العودة إلى أعلى الصفحة' : 'Back to top of page'}
        title={locale === 'ar' ? 'اضغط للعودة إلى أعلى الصفحة' : 'Click to go back to top'}
      >
        <ArrowUp className='h-5 w-5' />
      </button>
    </footer>
  )
}
