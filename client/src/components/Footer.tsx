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
      name: 'X (Twitter)',
      href: 'https://x.com/call_sondos',
      icon: <svg className='h-5 w-5' fill='currentColor' viewBox='0 0 24 24'><path d='M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z'/></svg>,
      color: 'hover:text-gray-400',
    },
    {
      name: 'LinkedIn',
      href: 'https://www.linkedin.com/company/sondos-ai/?viewAsMember=true',
      icon: <Linkedin className='h-5 w-5' />,
      color: 'hover:text-blue-400',
    },
    {
      name: 'TikTok',
      href: 'https://www.tiktok.com/@sondos__ai',
      icon: <svg className='h-5 w-5' fill='currentColor' viewBox='0 0 24 24'><path d='M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z'/></svg>,
      color: 'hover:text-gray-200',
    },
    {
      name: 'Instagram',
      href: 'https://www.instagram.com/sondos__ai/',
      icon: <svg className='h-5 w-5' fill='currentColor' viewBox='0 0 24 24'><path d='M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z'/></svg>,
      color: 'hover:text-pink-500',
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
        { label: locale === 'ar' ? 'تواصل معنا' : 'Contact Us', href: '/contact' },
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
                    +966 11 520 5416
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
                          aria-label={link.label}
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
        className={`back-to-top touch-target hover:bg-primary/90 fixed bottom-24 right-6 z-50 rounded-full bg-primary p-3 text-white shadow-lg transition-all duration-300 ${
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
