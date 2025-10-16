import React from 'react'

interface ContainerProps {
  children: React.ReactNode
  className?: string
  fluid?: boolean
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full'
}

export default function Container({ 
  children, 
  className = '', 
  fluid = false,
  maxWidth = 'xl'
}: ContainerProps) {
  const maxWidthClasses = {
    sm: 'max-w-screen-sm',
    md: 'max-w-screen-md', 
    lg: 'max-w-screen-lg',
    xl: 'max-w-screen-xl',
    '2xl': 'max-w-screen-2xl',
    full: 'max-w-none'
  }

  const containerClasses = fluid 
    ? `w-full px-4 sm:px-6 lg:px-8 safe-area-x ${className}`
    : `container-responsive ${maxWidthClasses[maxWidth]} ${className}`

  return (
    <div className={containerClasses}>
      {children}
    </div>
  )
}
