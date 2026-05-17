'use client'

export function Process() {
  const steps = [
    { number: '01', title: 'Discovery', color: 'text-primary' },
    { number: '02', title: 'UI/UX Design', color: 'text-sky-500' },
    { number: '03', title: 'Development', color: 'text-primary' },
    { number: '04', title: 'Testing', color: 'text-sky-400' },
    { number: '05', title: 'Deployment', color: 'text-primary' },
    { number: '06', title: 'Support', color: 'text-sky-500' },
  ]

  return (
    <section className="py-12 md:py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Our Delivery Process
          </h2>
          <p className="text-gray-600 text-base md:text-lg max-w-2xl mx-auto">
            A streamlined approach to bring your ideas to life with precision and speed.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
          {steps.map((step) => (
            <div key={step.number} className="flex flex-col items-center">
              {/* Circle with number */}
              <div className="w-16 h-16 md:w-20 md:h-20 rounded-full border-2 border-gray-300 flex items-center justify-center mb-4 hover:border-primary transition-colors">
                <span className={`text-lg md:text-2xl font-bold ${step.color}`}>
                  {step.number}
                </span>
              </div>
              {/* Title */}
              <h3 className="text-sm md:text-base font-semibold text-gray-900 text-center">
                {step.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
