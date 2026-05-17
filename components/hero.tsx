'use client'

import { Button } from '@/components/ui/button'

export function Hero() {
  return (
    <section className="relative bg-gradient-to-b from-sky-50 to-white py-12 md:py-20 lg:py-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Badge */}
        <div className="flex justify-center mb-6 md:mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-100 border border-sky-200">
            <span className="text-xs text-primary font-medium">✨</span>
            <span className="text-xs text-gray-700 font-medium">Next-Generation Software Solutions</span>
          </div>
        </div>

        {/* Heading */}
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-center text-gray-900 mb-6 md:mb-8 leading-tight">
          Building Digital Solutions for a
        </h1>

        {/* Subheading */}
        <p className="text-center text-gray-600 text-base md:text-lg max-w-2xl mx-auto mb-8 md:mb-12">
          Modern software solutions for startups, SaaS, AI, enterprise, and blockchain businesses. We engineer the future of digital products.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12 md:mb-16">
          <Button className="bg-primary hover:bg-primary/90 text-white font-semibold px-8 py-3 rounded-full text-base">
            Explore Services
          </Button>
          <Button variant="outline" className="border-gray-300 text-gray-900 hover:bg-gray-50 font-semibold px-8 py-3 rounded-full text-base">
            Contact Us
          </Button>
        </div>

        {/* Services Cards Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {/* Service Card 1 */}
          <div className="bg-white rounded-lg border border-gray-200 p-6 md:p-8 hover:shadow-lg transition-shadow duration-300">
            <div className="mb-4">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10">
                <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Web Development</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Custom web applications built with modern technologies and best practices for optimal performance and user experience.
            </p>
          </div>

          {/* Service Card 2 */}
          <div className="bg-white rounded-lg border border-gray-200 p-6 md:p-8 hover:shadow-lg transition-shadow duration-300">
            <div className="mb-4">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10">
                <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                </svg>
              </div>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">UI/UX Design</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Beautiful, intuitive interfaces designed with user-centered approach to ensure engagement and satisfaction.
            </p>
          </div>

          {/* Service Card 3 */}
          <div className="bg-white rounded-lg border border-gray-200 p-6 md:p-8 hover:shadow-lg transition-shadow duration-300">
            <div className="mb-4">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10">
                <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Quality Assurance</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Rigorous testing and QA processes to ensure your applications are reliable, secure, and bug-free.
            </p>
          </div>

          {/* Service Card 4 */}
          <div className="bg-white rounded-lg border border-gray-200 p-6 md:p-8 hover:shadow-lg transition-shadow duration-300">
            <div className="mb-4">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10">
                <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">AI Integration</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Leverage artificial intelligence to automate processes and unlock intelligent solutions for your business.
            </p>
          </div>

          {/* Service Card 5 */}
          <div className="bg-white rounded-lg border border-gray-200 p-6 md:p-8 hover:shadow-lg transition-shadow duration-300">
            <div className="mb-4">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10">
                <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Security & Compliance</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Enterprise-grade security measures and compliance standards to protect your data and your users.
            </p>
          </div>

          {/* Service Card 6 */}
          <div className="bg-white rounded-lg border border-gray-200 p-6 md:p-8 hover:shadow-lg transition-shadow duration-300">
            <div className="mb-4">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10">
                <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Deployment & Support</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Seamless deployment to production with ongoing monitoring, maintenance, and dedicated support.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
