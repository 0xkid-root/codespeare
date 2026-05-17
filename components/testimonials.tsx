'use client'

export function Testimonials() {
  const testimonials = [
    {
      id: 1,
      quote: "CodeSphere completely transformed our legacy systems. Their team's expertise in modern web development and their deep understanding of our business needs were exceptional.",
      author: "Sarah Jenkins",
      role: "CTO at TechFlow",
      initials: "SJ",
      bg: "bg-blue-600"
    },
    {
      id: 2,
      quote: "The AI healthcare platform they built for us is world-class. It's fast, secure, and the UX is exactly what we needed to stand out in the market.",
      author: "David Chen",
      role: "CTO at Healthi",
      initials: "DC",
      bg: "bg-orange-600"
    },
    {
      id: 3,
      quote: "Building a crypto exchange is complex, but CodeSphere made it seem easy. Their blockchain developers are top-notch and delivered beyond our expectations.",
      author: "Elena Rodriguez",
      role: "Founder at BlockTrade",
      initials: "ER",
      bg: "bg-amber-600"
    },
  ]

  return (
    <section className="py-12 md:py-20 lg:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Client Success Stories
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="bg-white rounded-lg p-6 md:p-8 shadow-sm border border-gray-200 hover:shadow-lg transition-shadow">
              {/* Quote */}
              <p className="text-gray-700 text-sm md:text-base leading-relaxed mb-6">
                "{testimonial.quote}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                {/* Avatar */}
                <div className={`w-12 h-12 rounded-full ${testimonial.bg} flex items-center justify-center text-white font-bold text-lg flex-shrink-0`}>
                  {testimonial.initials}
                </div>
                
                {/* Author Info */}
                <div>
                  <p className="font-semibold text-gray-900 text-sm">
                    {testimonial.author}
                  </p>
                  <p className="text-gray-600 text-xs">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
