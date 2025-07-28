



import React from 'react'
import { ArrowUpRightIcon, ChevronRightIcon, ChevronUpIcon } from '@heroicons/react/24/solid'

const listItems = [
  'Pacific hake false trevally queen parrotfish black',
  'Prickleback moss revally queen parrotfish black',
  'Queen parrotfish black prickleback moss pacific',
  'Hake false trevally queen'
];

const PageContainer = () => {
  return (
    <div className="bg-[#121212] min-h-screen text-white font-sans p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-7xl mx-auto">
        {/* Mobile-first grid layout */}
        <div className="flex flex-col lg:grid lg:grid-cols-3 gap-6 md:gap-8">
          {/* Left Column - Stacked on mobile, side-by-side on desktop */}
          <div className="lg:col-span-1 flex flex-col gap-6 md:gap-8">
            
            {/* Download Card */}
            <div 
              className="h-[300px] sm:h-[350px] lg:h-[400px] bg-[#a891e4] rounded-2xl lg:rounded-3xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden"
              // === SIRF IS LINE MEIN BADLAV KIYA GAYA HAI ===
              // Opacity 0.3 se 0.4 ki hai aur gradient ko sharp kiya hai taaki dots saaf dikhein.
              style={{
                backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.4) 1px, transparent 0)',
                backgroundSize: '1rem 1rem'
              }}
            >
              <div>
                <p className="text-white text-opacity-80 mb-3 sm:mb-4 text-sm sm:text-base">/ download /</p>
                <h2 className="text-white text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
                  Services <br /> brochure
                </h2>
              </div>
              <button className="mt-8 w-full border border-white text-white rounded-full px-6 py-2 sm:px-8 sm:py-3 flex items-center justify-center gap-x-2 hover:bg-white hover:text-[#a891e4] transition-colors duration-300 text-sm sm:text-base">
                <span>Download</span>
                <ArrowUpRightIcon className="h-4 w-4 sm:h-5 sm:w-5" />
              </button>
            </div>

            {/* AI Strategy Card */}
            <div className="h-[300px] sm:h-[350px] lg:h-[400px] bg-cover bg-center rounded-2xl lg:rounded-3xl p-6 sm:p-8 flex flex-col justify-center text-white relative overflow-hidden"
                 style={{ backgroundImage: "url('https://images.pexels.com/photos/373543/pexels-photo-373543.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1')" }}>
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-600/70 to-blue-800/80 rounded-2xl lg:rounded-3xl"></div>
              <div className="relative z-10">
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4">AI Strategy and Consulting</h2>
                <p className="text-base sm:text-lg text-white text-opacity-90">
                  Provide expert guidance on developing an AI strategy
                </p>
              </div>
            </div>
          </div>

          {/* Right Column - Full width on mobile, 2/3 on desktop */}
          <div className="lg:col-span-2 flex flex-col gap-6 md:gap-8 lg:gap-12">
            {/* Image - Adjust height for mobile */}
            <div className="h-[250px] sm:h-[350px] lg:h-auto lg:flex-grow">
              <img 
                src="https://images.pexels.com/photos/7879611/pexels-photo-7879611.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
                alt="Person wearing VR headset"
                className="w-full h-full object-cover rounded-2xl lg:rounded-3xl"
              />
            </div>

            {/* Paragraph Text */}
            <p className="text-gray-300 leading-relaxed text-sm sm:text-base md:text-lg">
              In today's fast-paced and data-driven world, businesses are constantly seeking innovative ways to gain a competitive edge, make smarter decisions, and deliver exceptional customer experiences. One technology that is transforming industries across the globe is neural networks. Harnessing the power of artificial intelligence, neural networks have the ability to analyze vast amounts of data, identify complex patterns, and make accurate predictions, enabling businesses to unlock new opportunities and drive growth.
            </p>

            {/* Icon List - Adjust spacing and text size for mobile */}
            <ul className="space-y-3 sm:space-y-4">
              {listItems.map((item, index) => (
                <li key={index} className="flex items-start gap-x-2 sm:gap-x-3">
                  <ChevronRightIcon className="h-4 w-4 sm:h-5 sm:w-5 text-cyan-400 flex-shrink-0 mt-1" />
                  <span className="text-gray-200 text-base sm:text-lg">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      
      {/* Floating Action Button - Smaller on mobile */}
      <button className="fixed bottom-6 right-6 sm:bottom-8 sm:right-8 bg-cyan-400 p-3 sm:p-4 rounded-lg sm:rounded-xl shadow-lg hover:bg-cyan-500 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-cyan-300 focus:ring-offset-2 focus:ring-offset-gray-900">
        <ChevronUpIcon className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
      </button>
    </div>
  )
}

export default PageContainer