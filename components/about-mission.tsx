'use client'

export function AboutMission() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="rounded-lg overflow-hidden shadow-lg h-80 md:h-96 bg-gradient-to-br from-blue-100 to-blue-50 flex items-center justify-center">
            <div className="text-center text-gray-400">
              <svg className="w-24 h-24 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <p>Team Image</p>
            </div>
          </div>

          {/* Content */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Our Mission</h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
              At CodeSphere Technologies, we believe that software should be beautiful, scalable, and fundamentally useful. We started with a simple goal: to help businesses navigate the complexities of the digital age with confidence.
            </p>
            <p className="text-gray-600 mb-4 leading-relaxed">
              Over the years, we have grown from a small group of passionate developers into a global software engineering powerhouse. We&apos;ve partnered with everyone from innovative Y Combinator startups to established Fortune 500 enterprises, delivering solutions that push boundaries.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Our mission today remains the same: to bridge the gap between vision and reality through uncompromising engineering standards and forward-thinking design.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
