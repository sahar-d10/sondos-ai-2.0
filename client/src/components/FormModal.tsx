import React, { useEffect } from 'react'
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
    console.log('🔔 FormModal isOpen changed:', isOpen)
    if (isOpen) {
      document.body.style.overflow = 'hidden'
      console.log('🚀 Modal should be visible now')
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
    console.log('❌ Modal is closed - returning null')
    return null
  }

  console.log('🎉 Modal is OPEN - rendering now!')

  return (
    <>
      {/* Backdrop */}
      <div
        className='fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-300 animate-fade-in'
        onClick={onClose}
        aria-hidden='true'
        style={{ 
          zIndex: 9998,
          backgroundColor: 'rgba(0, 0, 0, 0.7)',
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backdropFilter: 'blur(4px)'
        }}
      />

      {/* Modal Container */}
      <div 
        className='fixed inset-0 overflow-y-auto'
        style={{
          zIndex: 9999,
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0
        }}
      >
        <div className='flex min-h-full items-center justify-center p-4 sm:p-6'>
          <div
            className='relative w-full max-w-[480px] bg-white rounded-2xl shadow-2xl animate-scale-in'
            onClick={(e) => e.stopPropagation()}
            role='dialog'
            aria-modal='true'
            aria-labelledby='modal-title'
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className='absolute top-4 right-4 z-10 rounded-full bg-gray-100 p-2 text-gray-600 transition-all hover:bg-gray-200 hover:text-gray-900 hover:scale-110 active:scale-95'
              aria-label={locale === 'ar' ? 'إغلاق النموذج' : 'Close form'}
            >
              <X className='h-5 w-5' />
            </button>

            {/* Iframe Container */}
            <div className='relative h-[80vh] min-h-[500px] max-h-[700px] w-full overflow-hidden rounded-2xl'>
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
      </div>

      <style>{`
        @keyframes fade-in {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes scale-in {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        .animate-fade-in {
          animation: fade-in 0.2s ease-out;
        }

        .animate-scale-in {
          animation: scale-in 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }

        /* Mobile full screen */
        @media (max-width: 640px) {
          .animate-scale-in {
            max-width: 100% !important;
            margin: 0 !important;
            border-radius: 0 !important;
          }
          
          .animate-scale-in > div {
            height: 100vh !important;
            max-height: 100vh !important;
            border-radius: 0 !important;
          }
        }
      `}</style>
    </>
  )
}
