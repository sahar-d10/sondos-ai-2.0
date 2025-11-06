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
      name: 'Facebook',
      href: 'https://www.facebook.com/sondosai',
      icon: <svg className='h-5 w-5' fill='currentColor' viewBox='0 0 24 24'><path d='M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z'/></svg>,
      color: 'hover:text-blue-500',
    },
    {
      name: 'Instagram',
      href: 'https://www.instagram.com/sondosai',
      icon: <svg className='h-5 w-5' fill='currentColor' viewBox='0 0 24 24'><path d='M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z'/></svg>,
      color: 'hover:text-pink-500',
    },
    {
      name: 'X (Twitter)',
      href: 'https://x.com/sondosai',
      icon: <svg className='h-5 w-5' fill='currentColor' viewBox='0 0 24 24'><path d='M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z'/></svg>,
      color: 'hover:text-gray-400',
    },
    {
      name: 'Snapchat',
      href: 'https://www.snapchat.com/add/sondosai',
      icon: <svg className='h-5 w-5' fill='currentColor' viewBox='0 0 24 24'><path d='M12.206.793c.99 0 4.347.276 5.93 3.821.529 1.193.403 3.219.299 4.847l-.003.06c-.012.18-.022.345-.03.51.075.045.203.09.401.09.3-.016.659-.12 1.033-.301.165-.088.344-.104.464-.104.182 0 .359.029.509.09.45.149.734.479.734.838.015.449-.39.839-1.213 1.168-.089.029-.209.075-.344.119-.45.135-1.139.36-1.333.81-.09.224-.061.524.12.868l.015.015c.06.136 1.526 3.475 4.791 4.014.255.044.435.27.42.509 0 .075-.015.149-.045.225-.24.569-1.273.988-3.146 1.271-.059.091-.12.375-.164.57-.029.179-.074.36-.134.553-.076.271-.27.405-.555.405h-.03c-.135 0-.313-.031-.538-.074-.36-.075-.765-.135-1.273-.135-.3 0-.599.015-.913.074-.6.104-1.123.464-1.723.884-.853.599-1.826 1.288-3.294 1.288-.06 0-.119-.015-.18-.015h-.149c-1.468 0-2.427-.675-3.279-1.273-.599-.42-1.107-.779-1.707-.884-.314-.045-.629-.074-.928-.074-.54 0-.958.089-1.272.149-.211.043-.391.074-.54.074-.374 0-.523-.224-.583-.42-.061-.192-.09-.389-.135-.567-.046-.181-.105-.494-.164-.57-1.874-.299-2.907-.718-3.146-1.287-.03-.104-.045-.148-.045-.225.015-.24.195-.465.435-.509 3.236-.54 4.732-3.879 4.792-4.029l.014-.045c.18-.345.224-.645.119-.869-.195-.434-.884-.658-1.332-.809-.121-.029-.24-.074-.346-.119-1.107-.435-1.257-.93-1.197-1.273.09-.479.674-.793 1.168-.793.146 0 .27.029.383.074.42.194.789.3 1.104.3.234 0 .384-.06.465-.105l-.046-.569c-.098-1.626-.225-3.651.307-4.837C7.392 1.077 10.739.807 11.727.807l.419-.015h.06z'/></svg>,
      color: 'hover:text-yellow-400',
    },
    {
      name: 'LinkedIn',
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
                    +966 53 933 2954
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
