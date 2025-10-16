import { Globe, Languages } from 'lucide-react'
import { useLanguage } from '@/hooks/useLanguage'

export default function LangSwitcher() {
  const { locale, changeLocale } = useLanguage()

  const handleLanguageToggle = () => {
    // Toggle between Arabic and English
    const newLocale = locale === 'ar' ? 'en' : 'ar'
    changeLocale(newLocale)

    // Show success toast
    const toast = document.createElement('div')
    toast.className =
      'fixed top-4 right-4 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg z-50'
    const msg =
      newLocale === 'ar'
        ? 'تم تغيير اللغة إلى العربية'
        : 'Language switched to English'
    toast.textContent = msg
    document.body.appendChild(toast)

    setTimeout(() => {
      toast.remove()
    }, 3000)
  }

  return (
    <button
      onClick={handleLanguageToggle}
      className='flex items-center gap-2 px-3 py-2 rounded-lg text-gray-700 transition-all duration-200 hover:text-primary hover:bg-gray-50 border border-transparent hover:border-gray-200'
      title={locale === 'ar' ? 'اضغط للتبديل إلى الإنجليزية / Click to switch to English' : 'Click to switch to Arabic / اضغط للتبديل إلى العربية'}
      aria-label={locale === 'ar' ? 'تبديل اللغة إلى الإنجليزية' : 'Switch language to Arabic'}
    >
      <Globe className='h-4 w-4' />
      <span className='hidden sm:inline text-sm font-medium'>
        {locale === 'ar' ? 'العربية' : 'English'}
      </span>
      <span className='sm:hidden text-sm font-medium'>
        {locale === 'ar' ? 'AR' : 'EN'}
      </span>
      <Languages className='h-3 w-3 text-gray-400' />
    </button>
  )
}
