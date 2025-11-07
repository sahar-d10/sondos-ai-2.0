import { MessageCircle } from 'lucide-react'
import { useLanguage } from '@/hooks/useLanguage'

export default function WhatsAppButton() {
  const { locale } = useLanguage()

  const handleClick = () => {
    window.open('https://wa.me/966115102700', '_blank', 'noopener,noreferrer')
  }

  return (
    <button
      onClick={handleClick}
      className='fixed bottom-6 right-6 z-50 w-14 h-14 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center group animate-bounce hover:animate-none'
      aria-label={locale === 'ar' ? 'تواصل عبر واتساب' : 'Contact via WhatsApp'}
    >
      <MessageCircle className='h-7 w-7' />
      <span className='absolute right-full mr-3 bg-gray-900 text-white px-3 py-2 rounded-lg text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none'>
        {locale === 'ar' ? 'تواصل معنا' : 'Contact Us'}
      </span>
    </button>
  )
}
