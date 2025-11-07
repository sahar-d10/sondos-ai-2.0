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

  if (!isOpen) {
    console.log('❌ Modal closed')
    return null
  }

  console.log('✅ Modal OPEN - Rendering!')

  const modalContent = (
    <>
      {/* Backdrop */}
      <div
        className='fixed inset-0'
        onClick={onClose}
        aria-hidden='true'
        style={{ 
          zIndex: 99998,
          backgroundColor: 'rgba(0, 0, 0, 0.8)',
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          width: '100vw',
          height: '100vh',
          backdropFilter: 'blur(8px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      />

      {/* Modal Container */}
      <div 
        className='fixed inset-0'
        style={{
          zIndex: 99999,
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '1rem',
          pointerEvents: 'none'
        }}
      >
        <div 
          className='relative w-full bg-white rounded-2xl shadow-2xl'
          onClick={(e) => e.stopPropagation()}
          role='dialog'
          aria-modal='true'
          aria-label={locale === 'ar' ? 'نموذج سندس AI' : 'Sondos AI Form'}
          style={{
            maxWidth: '480px',
            width: '100%',
            pointerEvents: 'auto',
            animation: 'modalFadeIn 0.3s ease-out'
          }}
        >
            {/* Close Button */}
            <button
              onClick={onClose}
              className='absolute rounded-full bg-gray-100 p-2 text-gray-600 hover:bg-gray-200 hover:text-gray-900'
              aria-label={locale === 'ar' ? 'إغلاق النموذج' : 'Close form'}
              style={{
                top: '1rem',
                right: '1rem',
                zIndex: 100000
              }}
            >
              <X className='h-5 w-5' />
            </button>

            {/* Iframe Container */}
            <div 
              className='relative w-full overflow-hidden rounded-2xl'
              style={{
                height: '80vh',
                minHeight: '500px',
                maxHeight: '700px'
              }}
            >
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

      <style>{`
        @keyframes modalFadeIn {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
      `}</style>
    </>
  )

  return createPortal(modalContent, document.body)
}
