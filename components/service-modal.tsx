'use client'

import { Button } from '@/components/ui/button'
import { X } from 'lucide-react'

interface Service {
  id: string
  title: string
  description: string
  fullDescription: string
  features: string[]
  icon: React.ReactNode
}

interface ServiceModalProps {
  service: Service | null
  isOpen: boolean
  onClose: () => void
}

export function ServiceModal({ service, isOpen, onClose }: ServiceModalProps) {
  if (!isOpen || !service) return null

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/50 z-40 transition-opacity"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
          {/* Header */}
          <div className="sticky top-0 bg-white border-b border-gray-200 p-6 md:p-8 flex items-start justify-between">
            <div className="flex items-start gap-4">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-lg bg-primary/10">
                {service.icon}
              </div>
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
                  {service.title}
                </h2>
                <p className="text-gray-600 mt-2">{service.description}</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Content */}
          <div className="p-6 md:p-8 space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Overview</h3>
              <p className="text-gray-600 leading-relaxed">
                {service.fullDescription}
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Key Features</h3>
              <ul className="space-y-3">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0 mt-2" />
                    <span className="text-gray-600">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-sky-50 rounded-lg p-4 md:p-6">
              <p className="text-gray-700 text-sm">
                <span className="font-semibold text-primary">Ready to get started? </span>
                Our team is ready to help you implement this service and achieve your business goals.
              </p>
            </div>

            <Button className="w-full bg-primary hover:bg-primary/90 text-white font-semibold py-3 rounded-lg">
              Request This Service
            </Button>
          </div>
        </div>
      </div>
    </>
  )
}
