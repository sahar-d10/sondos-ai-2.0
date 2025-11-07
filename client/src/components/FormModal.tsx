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
    } else {
      document.body.style.overflow = 'unset'
    }

    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }

    if (isOpen) {
      document.addEventListener('keydown', handleEscape)
    }

    return () => {
      document.removeEventListener('keydown', handleEscape)
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  const modalContent = (
    <div 
      className='fixed inset-0 flex items-center justify-center p-4'
      style={{
        zIndex: 9999,
        backgroundColor: 'rgba(0, 0, 0, 0.75)'
      }}
      onClick={onClose}
    >
      <div 
        className='relative w-full max-w-md bg-white rounded-2xl shadow-2xl'
        onClick={(e) => e.stopPropagation()}
        role='dialog'
        aria-modal='true'
        aria-label={locale === 'ar' ? 'نموذج سندس AI' : 'Sondos AI Form'}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className='absolute top-3 right-3 rounded-full bg-gray-100 p-2 text-gray-600 hover:bg-gray-200 hover:text-gray-900 transition-colors'
          aria-label={locale === 'ar' ? 'إغلاق النموذج' : 'Close form'}
          style={{ zIndex: 10 }}
        >
          <X className='h-5 w-5' />
        </button>

        {/* Iframe Container */}
        <div className='w-full overflow-hidden rounded-2xl' style={{ height: '85vh', maxHeight: '700px', minHeight: '500px' }}>
          <iframe
            src={formUrl}
            className='w-full h-full border-0'
            title={locale === 'ar' ? 'نموذج سندس AI' : 'Sondos AI Form'}
            allow='fullscreen; clipboard-write'
            loading='eager'
          />
        </div>
      </div>
    </div>
  )

  return createPortal(modalContent, document.body)
}
