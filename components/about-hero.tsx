'use client'

export function AboutHero() {
  return (
    <section className="bg-gradient-to-b from-blue-50 to-white py-16 md:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="mb-6">
          <span className="inline-block text-sm font-semibold text-primary mb-2">
            About CodeSphere
          </span>
        </div>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 text-balance">
          Empowering the Future with Digital Innovation
        </h1>
        <p className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed">
          We are a collective of engineers, designers, and innovators passionate about solving complex problems and building scalable software that drives real business value.
        </p>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          <div>
            <div className="text-4xl md:text-5xl font-bold text-primary mb-2">2018</div>
            <p className="text-gray-600 font-medium">Year Founded</p>
          </div>
          <div>
            <div className="text-4xl md:text-5xl font-bold text-primary mb-2">150+</div>
            <p className="text-gray-600 font-medium">Global Team Members</p>
          </div>
          <div>
            <div className="text-4xl md:text-5xl font-bold text-primary mb-2">500+</div>
            <p className="text-gray-600 font-medium">Projects Delivered</p>
          </div>
        </div>
      </div>
    </section>
  )
}
