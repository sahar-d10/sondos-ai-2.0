import React from 'react'
import { Link } from 'wouter'
import { cn } from '@/lib/utils'

interface BaseButtonProps {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  children: React.ReactNode
  href?: string
  external?: boolean
}

type ButtonProps = BaseButtonProps & React.ButtonHTMLAttributes<HTMLButtonElement>

export default function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  href,
  external = false,
  ...props
}: ButtonProps) {
  const baseClasses =
    'font-semibold rounded-xl transition-all duration-200 transform hover:scale-105 inline-flex items-center justify-center'

  const variants = {
    primary: 'bg-primary text-white hover:bg-red-600 shadow-custom',
    secondary: 'bg-secondary text-white hover:bg-purple-800 shadow-purple',
    outline: 'bg-white text-primary border-2 border-primary hover:bg-gray-50',
    ghost: 'bg-gray-100 text-gray-700 hover:bg-gray-200',
  }

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3',
    lg: 'px-8 py-4 text-lg',
  }

  const buttonClasses = cn(baseClasses, variants[variant], sizes[size], className)

  // If href is provided, render as a link
  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonClasses}
          {...(props as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
        >
          {children}
        </a>
      )
    } else {
      return (
        <Link
          href={href}
          className={buttonClasses}
          {...(props as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
        >
          {children}
        </Link>
      )
    }
  }

  // Otherwise render as a button
  return (
    <button className={buttonClasses} {...props}>
      {children}
    </button>
  )
}
