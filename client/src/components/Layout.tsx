import Header from './Header'
import Footer from './Footer'
import WhatsAppButton from './WhatsAppButton'
import React, { Suspense } from 'react'

interface LayoutProps {
  children: React.ReactNode
}

// Loading fallback for Header
const HeaderFallback = () => (
  <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200">
    <div className="container mx-auto px-4 py-4">
      <div className="flex items-center justify-between">
        <div className="w-32 h-10 bg-gray-200 rounded animate-pulse"></div>
        <div className="hidden lg:flex space-x-4">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="w-20 h-6 bg-gray-200 rounded animate-pulse"></div>
          ))}
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-gray-200 rounded animate-pulse"></div>
          <div className="w-20 h-8 bg-gray-200 rounded animate-pulse"></div>
        </div>
      </div>
    </div>
  </header>
)

export default function Layout({ children }: LayoutProps) {
  return (
    <div className='min-h-screen bg-light-bg'>
      <Suspense fallback={<HeaderFallback />}>
        <Header />
      </Suspense>
      <main>{children}</main>
      <Footer />
      <WhatsAppButton />
    </div>
  )
}
