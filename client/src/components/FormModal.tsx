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
        zIndex: 50,
        backgroundColor: 'rgba(0, 0, 0, 0.75)'
      }}
      onClick={onClose}
    >
      <div 
        className='relative w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden'
        onClick={(e) => e.stopPropagation()}
        role='dialog'
        aria-modal='true'
        aria-label={locale === 'ar' ? 'نموذج سندس AI' : 'Sondos AI Form'}
        style={{
          maxHeight: '90vh'
        }}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className='absolute top-4 right-4 z-10 rounded-full bg-gray-100 p-2 text-gray-600 hover:bg-gray-200 hover:text-gray-900'
          aria-label={locale === 'ar' ? 'إغلاق النموذج' : 'Close form'}
        >
          <X className='h-5 w-5' />
        </button>

        {/* Iframe */}
        <div className='w-full' style={{ height: '80vh', maxHeight: '700px', minHeight: '500px' }}>
          <iframe
            src={formUrl}
            className='h-full w-full border-0'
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
