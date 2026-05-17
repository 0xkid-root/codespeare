'use client'

import { Button } from '@/components/ui/button'

export function CTA() {
  return (
    <section className="py-12 md:py-20 lg:py-24 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-2xl p-8 md:p-12 lg:p-16 text-center">
          {/* Heading */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 md:mb-6">
            Ready to transform your <br className="hidden sm:inline" />
            ideas into reality?
          </h2>

          {/* Subheading */}
          <p className="text-gray-300 text-base md:text-lg mb-8 md:mb-10 max-w-2xl mx-auto">
            Join top-tier companies that trust CodeSphere for their digital transformation.
          </p>

          {/* CTA Button */}
          <Button className="bg-primary hover:bg-primary/90 text-white font-semibold px-8 py-3 rounded-full text-base">
            Start Your Project
          </Button>
        </div>
      </div>
    </section>
  )
}
