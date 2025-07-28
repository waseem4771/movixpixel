import React, { useState } from 'react'
import { ArrowRightIcon } from '@heroicons/react/24/outline'

const servicesData = [
  {
    id: 1,
    title: 'Network Integration',
    description1: 'Integrating neural network models into existing systems or software applications, enabling businesses to leverage AI capabilities seamlessly.',
    description2: 'In today"s fast-paced and data-driven world, businesses are constantly seeking innovative ways to gain a competitive edge, make smarter decisions, and deliver exceptional customer experiences. One technology that is transforming industries across the globe is neural networks. Harnessing the power of artificial intelligence, neural networks have the ability to analyze vast amounts of data, identify complex patterns, and make accurate predictions, enabling businesses to unlock new opportunities and drive growth.',
  },
  {
    id: 2,
    title: 'Deep learning solutions',
    description1: 'Developing custom deep learning models tailored to your specific business needs, from image recognition to natural language processing.',
    description2: 'Our team specializes in creating sophisticated deep learning solutions that can understand and process complex data, providing insights that were previously impossible to obtain. We help you unlock the full potential of your data.',
  },
  {
    id: 3,
    title: 'Transfer learning',
    description1: 'Utilizing pre-trained models and adapting them to your unique dataset, significantly reducing development time and computational cost.',
    description2: 'Why reinvent the wheel? Transfer learning allows us to leverage state-of-the-art models and fine-tune them for your specific tasks, delivering high-performance results quickly and efficiently.',
  },
  {
    id: 4,
    title: 'Model evaluation',
    description1: 'Rigorously testing and evaluating model performance to ensure accuracy, reliability, and fairness before deployment.',
    description2: 'A model is only as good as its performance. We provide comprehensive evaluation services, using a variety of metrics and techniques to validate your AI models and ensure they meet business objectives.',
  },
  {
    id: 5,
    title: 'Real-time prediction',
    description1: 'Deploying optimized models that can deliver predictions in real-time, enabling dynamic and responsive applications.',
    description2: 'For applications that require immediate insights, we build and deploy highly optimized machine learning models that can handle high-throughput requests with low latency, powering real-time decision-making.',
  },
]

const ServicesSection = () => {
  const [activeServiceId, setActiveServiceId] = useState(1)
  const activeService = servicesData.find((service) => service.id === activeServiceId)

  return (
    <div className="bg-[#181818] text-white font-sans py-8 px-4 sm:py-12 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Mobile Header (shown only on small screens) */}
        <div className="lg:hidden mb-6">
          <h1 className="text-3xl font-bold text-gray-100 mb-4">
            Our Services
          </h1>
          <div className="bg-[#2a2a2a] rounded-lg p-4">
            <select
              onChange={(e) => setActiveServiceId(Number(e.target.value))}
              value={activeServiceId}
              className="w-full bg-[#3a3a3a] text-white p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {servicesData.map((service) => (
                <option key={service.id} value={service.id}>
                  {service.title}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-6 md:gap-8">
          {/* Services List (hidden on mobile, shown on desktop) */}
          <div className="hidden lg:block lg:w-1/3">
            <div className="bg-[#2a2a2a] rounded-xl p-6 h-full sticky top-8">
              <h2 className="text-xl font-semibold mb-6 text-gray-200">
                Our Services
              </h2>
              <ul className="space-y-3">
                {servicesData.map((service) => (
                  <li key={service.id}>
                    <button
                      onClick={() => setActiveServiceId(service.id)}
                      className={`group flex items-center gap-x-3 text-left w-full text-lg transition-colors duration-300 focus:outline-none p-3 rounded-md ${
                        activeServiceId === service.id
                          ? 'text-white font-semibold bg-[#3a3a3a]'
                          : 'text-gray-400 hover:text-white hover:bg-[#333333]'
                      }`}
                    >
                      <ArrowRightIcon 
                        className={`h-5 w-5 transition-opacity duration-300 ${
                          activeServiceId === service.id 
                            ? 'opacity-100' 
                            : 'opacity-0 group-hover:opacity-100'
                        }`} 
                      />
                      <span>{service.title}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Service Details */}
          <div className="w-full lg:w-2/3">
            {activeService && (
              <div className="bg-[#2a2a2a] lg:bg-transparent rounded-xl p-6 sm:p-8">
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6 text-gray-100">
                  {activeService.title}
                </h1>
                <div className="space-y-4 sm:space-y-6">
                  <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
                    {activeService.description1}
                  </p>
                  <p className="text-sm sm:text-base text-gray-400 leading-relaxed">
                    {activeService.description2}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ServicesSection