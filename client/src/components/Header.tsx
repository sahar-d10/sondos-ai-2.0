import React, { useState, useEffect, useCallback } from 'react'
import { Menu, X, Search, ChevronDown } from 'lucide-react'
import { Link, useLocation } from 'wouter'
import Container from './Container'
import Logo from './Logo'
import LangSwitcher from './LangSwitcher'
import { useLanguage } from '@/hooks/useLanguage'

/**
 * Navigation Item Interface
 */
interface NavigationItem {
  type: 'link' | 'cta' | 'dropdown'
  href?: string
  label: string
  labelAr?: string
  variant?: 'primary' | 'secondary' | 'ghost'
  external?: boolean
  dropdownItems?: NavigationItem[]
  ariaLabel?: string
  description?: string
}

export default function Header() {
  // Basic state hooks
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [showSearch, setShowSearch] = useState(false)
  const [showWidget, setShowWidget] = useState(false)
  const [widgetUrl, setWidgetUrl] = useState('')
  
  // Router and language hooks
  const [location] = useLocation()
  const { locale, isLoading } = useLanguage()
  
  // Simple navigation items without complex memoization
  const navigationItems: NavigationItem[] = [
    { 
      type: 'link', 
      href: '/industries', 
      label: locale === 'ar' ? 'خدماتنا' : 'Our Services',
      ariaLabel: locale === 'ar' ? 'خدماتنا' : 'Our Services'
    },
    { 
      type: 'link', 
      href: '/how-it-works', 
      label: locale === 'ar' ? 'كيف يعمل' : 'How It Works',
      ariaLabel: locale === 'ar' ? 'كيف يعمل' : 'How It Works'
    },
    { 
      type: 'link', 
      href: '/pricing', 
      label: locale === 'ar' ? 'الأسعار' : 'Pricing',
      ariaLabel: locale === 'ar' ? 'الأسعار' : 'Pricing'
    },
    { 
      type: 'link', 
      href: '/integrations', 
      label: locale === 'ar' ? 'التكاملات' : 'Integrations',
      ariaLabel: locale === 'ar' ? 'التكاملات' : 'Integrations'
    },
    { 
      type: 'dropdown', 
      label: locale === 'ar' ? 'الموارد' : 'Resources',
      ariaLabel: locale === 'ar' ? 'الموارد' : 'Resources',
      dropdownItems: [
        { 
          type: 'link', 
          href: '/resources', 
          label: locale === 'ar' ? 'الموارد' : 'Resources'
        },
        { 
          type: 'link', 
          href: '/blog', 
          label: locale === 'ar' ? 'المدونة' : 'Blog'
        },
        { 
          type: 'link', 
          href: '/case-studies', 
          label: locale === 'ar' ? 'دراسات الحالة' : 'Case Studies'
        },
      ]
    },
    { 
      type: 'link', 
      href: '/about', 
      label: locale === 'ar' ? 'من نحن' : 'About',
      ariaLabel: locale === 'ar' ? 'من نحن' : 'About'
    },
  ]

  // Auth items
  const authItems: NavigationItem[] = [
    { 
      type: 'link', 
      href: 'https://app.sondos-ai.com/login', 
      label: locale === 'ar' ? 'تسجيل الدخول' : 'Login',
      variant: 'ghost',
      external: true
    },
    {
      type: 'cta',
      href: 'https://app.sondos-ai.com/widget/index.html?assistant_id=11466cb8-a726-4a5e-bd20-fa7b30bbd09e',
      label: locale === 'ar' ? 'جرب مجاناً' : 'Try Free Demo',
      variant: 'primary',
      external: true
    },
  ]

  // Scroll handler
  const handleScroll = useCallback(() => {
    const scrolled = window.scrollY > 50
    if (scrolled !== isScrolled) {
      setIsScrolled(scrolled)
    }
  }, [isScrolled])

  // Effects
  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [handleScroll])

  useEffect(() => {
    setIsMobileMenuOpen(false)
  }, [location])

  // Toggle functions
  const toggleMobileMenu = useCallback(() => {
    setIsMobileMenuOpen(prev => !prev)
  }, [])

  const toggleSearch = useCallback(() => {
    setShowSearch(prev => !prev)
  }, [])

  // Render navigation item
  const renderNavigationItem = (item: NavigationItem, isMobile = false) => {
    const baseClasses = isMobile 
      ? 'block w-full text-left px-4 py-3 text-base font-medium transition-colors rounded-lg'
      : 'relative inline-flex items-center px-3 py-2 text-sm font-medium transition-colors rounded-md'
    
    const activeClasses = location === item.href 
      ? 'text-brand-green bg-brand-green-light' 
      : 'text-gray-700 hover:text-brand-green hover:bg-gray-50'

    if (item.type === 'dropdown') {
      return (
        <div key={item.label} className="relative group">
          <button 
            className={`${baseClasses} ${activeClasses} flex items-center gap-1 w-full justify-between`}
          >
            {item.label}
            <ChevronDown className="h-4 w-4 transition-transform group-hover:rotate-180" />
          </button>
          <div className="absolute left-0 mt-2 w-48 bg-white/95 backdrop-blur-md rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50 border border-gray-100">
            <div className="py-2">
              {item.dropdownItems?.map((subItem) => (
                <Link
                  key={subItem.href}
                  href={subItem.href!}
                  className="block px-4 py-2 text-sm text-gray-700 hover:bg-brand-green-light hover:text-brand-green transition-colors rounded-lg mx-2"
                >
                  {subItem.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )
    }

    if (item.type === 'cta') {
      if (item.href === 'https://app.sondos-ai.com/widget/index.html?assistant_id=11466cb8-a726-4a5e-bd20-fa7b30bbd09e') {
        return (
          <button
            key={item.href}
            onClick={() => {
              setWidgetUrl(item.href!)
              setShowWidget(true)
            }}
            className="inline-flex items-center justify-center rounded-xl px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-brand-green to-emerald-600 hover:shadow-lg hover:shadow-brand-green/30 hover:-translate-y-0.5 transition-all duration-300"
          >
            {item.label}
          </button>
        )
      }
      if (item.external) {
        return (
          <a
            key={item.href}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-xl px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-brand-green to-emerald-600 hover:shadow-lg hover:shadow-brand-green/30 hover:-translate-y-0.5 transition-all duration-300"
          >
            {item.label}
          </a>
        )
      }
      return (
        <Link
          key={item.href}
          href={item.href!}
          className="inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 transition-colors"
        >
          {item.label}
        </Link>
      )
    }

    if (item.external) {
      return (
        <a
          key={item.href}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          className={`${baseClasses} ${activeClasses}`}
        >
          {item.label}
        </a>
      )
    }

    return (
      <Link
        key={item.href}
        href={item.href!}
        className={`${baseClasses} ${activeClasses}`}
      >
        {item.label}
      </Link>
    )
  }

  // Loading state
  if (isLoading) {
    return (
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-gray-100 shadow-sm">
        <Container>
          <div className="py-4">
            <div className="flex items-center justify-between">
              <div className="w-32 h-10 bg-gray-200 rounded animate-pulse"></div>
              <div className="hidden lg:flex space-x-4">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="w-20 h-6 bg-gray-200 rounded animate-pulse"></div>
                ))}
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gray-200 rounded animate-pulse"></div>
                <div className="w-20 h-8 bg-gray-200 rounded animate-pulse"></div>
              </div>
            </div>
          </div>
        </Container>
      </header>
    )
  }

  return (
    <>
      <header
        className={`relative z-40 transition-all duration-300 ${
          isScrolled ? 'fixed left-0 right-0 top-0 shadow-lg shadow-gray-200/50 backdrop-blur-xl bg-white/80 border-b border-gray-100' : ''
        }`}
      >
        <Container>
          <div className="py-4">
            <nav className="flex items-center justify-between">
              {/* Logo */}
              <Link 
                href="/" 
                className="flex-shrink-0 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded-md"
              >
                <Logo
                  variant={isScrolled ? 'dark' : 'light'}
                  useLockup={false}
                  showText={true}
                  showTagline={false}
                  size={40}
                />
              </Link>

              {/* Desktop Navigation */}
              <div className="hidden lg:flex items-center space-x-1">
                {navigationItems.map(item => renderNavigationItem(item))}
              </div>

              {/* Right Side Actions */}
              <div className="flex items-center space-x-2 sm:space-x-4">
                {/* Search Toggle */}
                <button
                  onClick={toggleSearch}
                  className="hidden md:flex items-center justify-center w-9 h-9 rounded-md text-gray-500 hover:text-gray-700 hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                >
                  <Search className="h-5 w-5" />
                </button>

                {/* Language Switcher */}
                <LangSwitcher />

                {/* Auth Items */}
                <div className="hidden lg:flex items-center space-x-3">
                  {authItems.map(item => renderNavigationItem(item))}
                </div>

                {/* Mobile Menu Button */}
                <button
                  onClick={toggleMobileMenu}
                  className="lg:hidden flex items-center justify-center w-9 h-9 rounded-md text-gray-700 hover:text-gray-900 hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                >
                  {isMobileMenuOpen ? (
                    <X className="h-6 w-6" />
                  ) : (
                    <Menu className="h-6 w-6" />
                  )}
                </button>
              </div>
            </nav>

            {/* Search Bar */}
            {showSearch && (
              <div className="mt-4 relative">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="search"
                    placeholder={locale === 'ar' ? 'البحث في الموقع...' : 'Search the website...'}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <button
                    onClick={toggleSearch}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </Container>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <>
            <div 
              className="fixed inset-0 bg-black bg-opacity-25 lg:hidden z-40" 
              onClick={toggleMobileMenu}
            />
            <div className="fixed top-0 right-0 bottom-0 bg-white shadow-xl lg:hidden w-80 z-50">
              <div className="flex flex-col h-full">
                <div className="flex items-center justify-between p-4 border-b">
                  <Link href="/" onClick={toggleMobileMenu}>
                    <Logo
                      variant="dark"
                      useLockup={false}
                      showText={true}
                      showTagline={false}
                      size={32}
                    />
                  </Link>
                  <button
                    onClick={toggleMobileMenu}
                    className="p-2 rounded-md text-gray-400 hover:text-gray-600 hover:bg-gray-100"
                  >
                    <X className="h-6 w-6" />
                  </button>
                </div>
                <div className="flex-1 overflow-y-auto py-4">
                  <div className="px-4 space-y-2">
                    {navigationItems.map(item => (
                      <div key={item.href || item.label}>
                        {item.type === 'dropdown' ? (
                          <div className="space-y-2">
                            <div className="px-3 py-2 text-sm font-medium text-gray-900">
                              {item.label}
                            </div>
                            <div className="pl-4 space-y-1">
                              {item.dropdownItems?.map(subItem => (
                                <Link
                                  key={subItem.href}
                                  href={subItem.href!}
                                  className="block px-3 py-2 text-sm text-gray-600 hover:text-blue-600 hover:bg-gray-50 rounded-md transition-colors"
                                  onClick={toggleMobileMenu}
                                >
                                  {subItem.label}
                                </Link>
                              ))}
                            </div>
                          </div>
                        ) : (
                          renderNavigationItem(item, true)
                        )}
                      </div>
                    ))}
                  </div>
                  <div className="px-4 pt-4 border-t">
                    {authItems.map(item => renderNavigationItem(item, true))}
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </header>

      {/* Widget Modal */}
      {showWidget && (
        <div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50'>
          <div className='bg-white rounded-lg shadow-lg max-w-4xl w-full mx-4 max-h-[90vh] overflow-hidden'>
            <div className='flex justify-end p-4'>
              <button
                onClick={() => setShowWidget(false)}
                className="inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-medium text-gray-700 bg-gray-200 hover:bg-gray-300 transition-colors"
              >
                {locale === 'ar' ? 'إغلاق' : 'Close'}
              </button>
            </div>
            <iframe
              src={widgetUrl}
              className='w-full h-[600px] border-0'
              title="Sondos AI Widget"
              allow="fullscreen; microphone; camera; autoplay; encrypted-media"
            />
          </div>
        </div>
      )}
    </>
  )
}
