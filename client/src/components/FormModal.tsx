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
      console.log('✅ Modal is NOW OPEN!')
      document.body.style.overflow = 'hidden'
    } else {
      console.log('❌ Modal is CLOSED')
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

  if (!isOpen) {
    console.log('⚠️ Modal not rendered (isOpen is false)')
    return null
  }

  console.log('🚀 Rendering modal with Portal to document.body')

  const backdropStyle: React.CSSProperties = {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '1rem',
    zIndex: 99999
  }

  const modalBoxStyle: React.CSSProperties = {
    position: 'relative',
    width: '100%',
    maxWidth: '32rem',
    backgroundColor: '#ffffff',
    borderRadius: '1rem',
    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    overflow: 'hidden',
    maxHeight: '90vh'
  }

  const closeButtonStyle: React.CSSProperties = {
    position: 'absolute',
    top: '1rem',
    right: '1rem',
    zIndex: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: '50%',
    padding: '0.5rem',
    border: 'none',
    cursor: 'pointer',
    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
    transition: 'all 0.2s'
  }

  const iframeContainerStyle: React.CSSProperties = {
    width: '100%',
    height: '85vh',
    maxHeight: '700px'
  }

  const iframeStyle: React.CSSProperties = {
    width: '100%',
    height: '100%',
    border: 'none'
  }

  return createPortal(
    <div style={backdropStyle} onClick={onClose}>
      <div 
        style={modalBoxStyle}
        onClick={(e) => e.stopPropagation()}
        role='dialog'
        aria-modal='true'
        aria-label={locale === 'ar' ? 'نموذج سندس AI' : 'Sondos AI Form'}
      >
        <button
          onClick={onClose}
          style={closeButtonStyle}
          aria-label={locale === 'ar' ? 'إغلاق' : 'Close'}
        >
          <X style={{ width: '1.25rem', height: '1.25rem', color: '#374151' }} />
        </button>

        <div style={iframeContainerStyle}>
          <iframe
            src={formUrl}
            style={iframeStyle}
            title={locale === 'ar' ? 'نموذج سندس AI' : 'Sondos AI Form'}
            allow='fullscreen; clipboard-write'
          />
        </div>
      </div>
    </div>,
    document.body
  )
}
