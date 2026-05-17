'use client'

import { useState } from 'react'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { ServiceModal } from '@/components/service-modal'

interface Service {
  id: string
  title: string
  description: string
  fullDescription: string
  features: string[]
  icon: React.ReactNode
}

const services: Service[] = [
  {
    id: 'web-dev',
    title: 'Web Development',
    description: 'Custom web applications built with modern technologies',
    fullDescription: 'We build scalable, high-performance web applications using the latest technologies and frameworks. From single-page applications to complex enterprise systems, we deliver solutions that drive business growth and user engagement.',
    features: [
      'React, Vue, Angular, and Next.js expertise',
      'Responsive and mobile-first design',
      'Progressive Web App (PWA) capabilities',
      'SEO optimization and performance tuning',
      'Integration with third-party APIs and services',
      'Cloud deployment and hosting solutions'
    ],
    icon: (
      <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20m0 0l-.75 3M9 20H5m4 0h10m0 0l.75 3M19 20l.75 3M3 13h2m2 0h2m2 0h2m2 0h2m2 0h2M5 7a2 2 0 012-2h10a2 2 0 012 2v10a2 2 0 01-2 2H7a2 2 0 01-2-2V7z" />
      </svg>
    )
  },
  {
    id: 'blockchain',
    title: 'Blockchain Development',
    description: 'Decentralized solutions and smart contract development',
    fullDescription: 'Leverage blockchain technology to create transparent, secure, and decentralized applications. We specialize in smart contract development, DApp creation, and blockchain infrastructure implementation across Ethereum, Solana, and other networks.',
    features: [
      'Smart contract development (Solidity, Rust)',
      'DApp (Decentralized Application) development',
      'NFT and token creation and management',
      'Blockchain architecture design',
      'Security auditing and compliance',
      'Cross-chain integration and bridges'
    ],
    icon: (
      <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    )
  },
  {
    id: 'custom-software',
    title: 'Custom Software',
    description: 'Tailored solutions for your unique business needs',
    fullDescription: 'We develop custom software solutions specifically designed for your business requirements. Whether you need enterprise applications, automation tools, or specialized systems, our expert team delivers robust and scalable solutions.',
    features: [
      'Requirements analysis and discovery',
      'Custom architecture design',
      'Full-stack development capabilities',
      'Legacy system modernization',
      'Ongoing maintenance and support',
      'Scalability and performance optimization'
    ],
    icon: (
      <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
      </svg>
    )
  },
  {
    id: 'api-integration',
    title: 'API Integration',
    description: 'Seamless integration of third-party services and APIs',
    fullDescription: 'We specialize in integrating various APIs and third-party services to extend your application functionality. From payment gateways to data providers, we ensure smooth integration and optimal performance.',
    features: [
      'REST and GraphQL API implementation',
      'Third-party service integration',
      'Payment gateway integration (Stripe, PayPal)',
      'Social media and authentication APIs',
      'Real-time data synchronization',
      'API security and rate limiting'
    ],
    icon: (
      <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    )
  },
  {
    id: 'cloud-devops',
    title: 'Cloud & DevOps',
    description: 'Infrastructure management and deployment solutions',
    fullDescription: 'Modern cloud infrastructure and DevOps practices to ensure your applications are reliable, scalable, and secure. We help you leverage cloud platforms to reduce costs and improve efficiency.',
    features: [
      'AWS, Azure, and Google Cloud expertise',
      'Kubernetes and container orchestration',
      'CI/CD pipeline setup and optimization',
      'Infrastructure as Code (IaC)',
      'Monitoring and logging solutions',
      'Disaster recovery and backup strategies'
    ],
    icon: (
      <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
      </svg>
    )
  },
  {
    id: 'qa-testing',
    title: 'Quality Assurance & Testing',
    description: 'Comprehensive testing and quality assurance services',
    fullDescription: 'Ensure your applications are reliable, secure, and perform optimally. We provide comprehensive testing strategies including unit testing, integration testing, end-to-end testing, and performance testing.',
    features: [
      'Manual and automated testing',
      'Performance and load testing',
      'Security penetration testing',
      'User acceptance testing (UAT)',
      'Continuous testing in CI/CD pipelines',
      'Test automation frameworks and tools'
    ],
    icon: (
      <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    )
  }
]

export default function ServicesPage() {
  const [selectedService, setSelectedService] = useState<Service | null>(null)

  return (
    <main className="bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-sky-50 to-white py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 text-balance">
              Our Services
            </h1>
            <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
              Comprehensive solutions to transform your business with cutting-edge technology and expert implementation.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {services.map((service) => (
              <div
                key={service.id}
                onClick={() => setSelectedService(service)}
                className="group bg-white rounded-xl border border-gray-200 p-6 md:p-8 hover:shadow-lg hover:border-primary/30 transition-all duration-300 cursor-pointer"
              >
                <div className="mb-6">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                    {service.icon}
                  </div>
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {service.description}
                </p>
                <div className="inline-flex items-center gap-2 text-primary font-semibold group-hover:gap-3 transition-all">
                  Learn More
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="bg-gradient-to-b from-sky-50 to-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 text-balance">
              Why Choose CodeSphere
            </h2>
            <p className="text-lg text-gray-600">Expert team with proven track record</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {[
              { title: '50+', subtitle: 'Projects Delivered', icon: '📦' },
              { title: '8+', subtitle: 'Years Experience', icon: '⭐' },
              { title: '100%', subtitle: 'Client Satisfaction', icon: '😊' },
              { title: '24/7', subtitle: 'Support Available', icon: '🚀' }
            ].map((stat, idx) => (
              <div key={idx} className="bg-white rounded-lg border border-gray-200 p-6 md:p-8 text-center hover:shadow-lg transition-shadow">
                <div className="text-3xl md:text-4xl mb-3">{stat.icon}</div>
                <div className="text-2xl md:text-3xl font-bold text-primary mb-2">{stat.title}</div>
                <div className="text-gray-600">{stat.subtitle}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />

      {/* Service Modal */}
      <ServiceModal
        service={selectedService}
        isOpen={!!selectedService}
        onClose={() => setSelectedService(null)}
      />
    </main>
  )
}
