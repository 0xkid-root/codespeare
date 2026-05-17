'use client'

import { Button } from '@/components/ui/button'

export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
              <span className="text-white font-bold text-lg">C</span>
            </div>
            <span className="text-lg font-semibold text-gray-900 hidden sm:inline">CodeSphere</span>
          </div>

          {/* Navigation - Hidden on mobile */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="/" className="text-gray-600 hover:text-gray-900 font-medium text-sm">Home</a>
            <a href="/about" className="text-gray-600 hover:text-gray-900 font-medium text-sm">About</a>
            <a href="/services" className="text-gray-600 hover:text-gray-900 font-medium text-sm">Services</a>
            <a href="#" className="text-gray-600 hover:text-gray-900 font-medium text-sm">Portfolio</a>
            <a href="#" className="text-gray-600 hover:text-gray-900 font-medium text-sm">Technologies</a>
            <a href="#" className="text-gray-600 hover:text-gray-900 font-medium text-sm">Blog</a>
            <a href="#" className="text-gray-600 hover:text-gray-900 font-medium text-sm">Contact</a>
          </nav>

          {/* CTA Button */}
          <Button className="bg-primary hover:bg-primary/90 text-white font-semibold px-6 py-2 rounded-full text-sm">
            Get A Quote
          </Button>
        </div>
      </div>
    </header>
  )
}
