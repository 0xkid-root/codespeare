'use client'

export function AboutLeadership() {
  const team = [
    {
      name: 'Marcus Vance',
      role: 'Chief Executive Officer',
      image: '👨‍💼'
    },
    {
      name: 'Sophia Chen',
      role: 'Chief Technology Officer',
      image: '👩‍💻'
    },
    {
      name: 'Julian Rossi',
      role: 'Head of Design',
      image: '👨‍🎨'
    },
    {
      name: 'Amara Okafor',
      role: 'VP of Engineering',
      image: '👩‍🔬'
    }
  ]

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Meet the Leadership</h2>
          <p className="text-lg text-gray-600">The visionaries steering CodeSphere towards the future.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <div key={index} className="text-center">
              {/* Avatar Placeholder */}
              <div className="w-full aspect-square rounded-lg bg-gradient-to-br from-blue-100 to-blue-50 flex items-center justify-center mb-6 text-6xl">
                {member.image}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{member.name}</h3>
              <p className="text-primary font-medium text-sm">{member.role}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a href="#" className="text-primary font-semibold hover:text-primary/80 transition-colors inline-flex items-center gap-2">
            Join Our Team
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
