import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { Locale, isRTL } from '@/lib/locales'

type LanguageContextValue = {
  locale: Locale
  changeLocale: (newLocale: Locale) => void
  isLoading: boolean
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined)

function updateDocument(locale: Locale) {
  if (typeof document === 'undefined') return
  
  try {
    document.documentElement.lang = locale
    document.documentElement.dir = isRTL(locale) ? 'rtl' : 'ltr'
    if (isRTL(locale)) {
      document.body.classList.add('font-arabic')
    } else {
      document.body.classList.remove('font-arabic')
    }
  } catch (error) {
    console.warn('Failed to update document attributes:', error)
  }
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocale] = useState<Locale>('ar') // Default to Arabic
  const [isLoading, setIsLoading] = useState(true)

  // Initialize locale safely
  useEffect(() => {
    try {
      if (typeof window !== 'undefined') {
        const saved = localStorage.getItem('locale') as Locale | null
        if (saved && (saved === 'ar' || saved === 'en')) {
          setLocale(saved)
        } else {
          // Set default and save to localStorage
          setLocale('ar')
          localStorage.setItem('locale', 'ar')
        }
      }
    } catch (error) {
      console.warn('Failed to initialize locale from localStorage:', error)
      setLocale('ar') // Fallback to Arabic
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    if (!isLoading) {
      updateDocument(locale)
    }
  }, [locale, isLoading])

  const changeLocale = useCallback((newLocale: Locale) => {
    try {
      if (newLocale === 'ar' || newLocale === 'en') {
        setLocale(newLocale)
        if (typeof window !== 'undefined') {
          localStorage.setItem('locale', newLocale)
        }
      } else {
        console.warn('Invalid locale:', newLocale)
      }
    } catch (error) {
      console.error('Failed to change locale:', error)
    }
  }, [])

  const value = useMemo(() => ({ 
    locale, 
    changeLocale, 
    isLoading 
  }), [locale, changeLocale, isLoading])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext)
  
  if (!ctx) {
    // Fallback implementation without hooks to avoid conditional hook calls
    return {
      locale: 'ar' as Locale,
      changeLocale: () => {
        // No-op fallback
        console.warn('useLanguage called outside of LanguageProvider')
      },
      isLoading: false
    }
  }
  return ctx
}
