import React, { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'
import { useLanguage } from '@/hooks/useLanguage'

interface FormModalProps {
  isOpen: boolean
  onClose: () => void
  formUrl: string
}

export default function FormModal({ isOpen, onClose, formUrl }: FormModalProps) {
  const { locale } = useLanguage()

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    if (isOpen) {
      document.addEventListener('keydown', handleEscape)
      return () => document.removeEventListener('keydown', handleEscape)
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  return createPortal(
    <div 
      className='fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/80'
      onClick={onClose}
    >
      <div 
        className='relative w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden'
        onClick={(e) => e.stopPropagation()}
        role='dialog'
        aria-modal='true'
        aria-label={locale === 'ar' ? 'نموذج سندس AI' : 'Sondos AI Form'}
        style={{ maxHeight: '90vh' }}
      >
        <button
          onClick={onClose}
          className='absolute top-4 right-4 z-10 rounded-full bg-white/90 backdrop-blur p-2 text-gray-700 hover:bg-white hover:text-gray-900 shadow-lg transition-all'
          aria-label={locale === 'ar' ? 'إغلاق' : 'Close'}
        >
          <X className='w-5 h-5' />
        </button>

        <div className='w-full h-[85vh] max-h-[700px]'>
          <iframe
            src={formUrl}
            className='w-full h-full border-0'
            title={locale === 'ar' ? 'نموذج سندس AI' : 'Sondos AI Form'}
            allow='fullscreen; clipboard-write'
          />
        </div>
      </div>
    </div>,
    document.body
  )
}
