










import React from 'react';

const ArrowIcon = () => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    fill="none" 
    viewBox="0 0 24 24" 
    strokeWidth={1.5} 
    stroke="currentColor" 
    className="w-4 h-4 md:w-5 md:h-5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
  </svg>
);

const LocationSection = () => {
  const mapEmbedUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3326.333125691068!2d73.0264023152011!3d33.51868398075416!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38df9493f063b6c7%3A0x8f3c7df4847e3a5a!2sClock%20Tower%20Bahria%20Town!5e0!3m2!1sen!2s!4v1678886456789!5m2!1sen!2s";

  return (
    <div className="flex flex-col h-screen bg-black font-sans">
      {/* Map Container */}
      <div className="flex-grow relative">
        <iframe
          src={mapEmbedUrl}
          className="absolute inset-0 w-full h-full border-0 filter grayscale-[100%] hover:grayscale-[70%] transition-all duration-500"
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Location Map"
        ></iframe>
        
        {/* Location Info Overlay - Mobile friendly */}
        <div className="absolute bottom-2 left-2 right-2 sm:bottom-4 sm:left-4 sm:right-auto bg-black/70 text-white p-2 sm:p-3 rounded-lg max-w-[90%] sm:max-w-xs backdrop-blur-sm">
          <h3 className="font-bold text-xs sm:text-sm md:text-base">Our Office</h3>
          <p className="text-[10px] sm:text-xs md:text-sm text-gray-300 mt-1">Clock Tower, Bahria Town, Islamabad</p>
        </div>
      </div>

      {/* Bottom Bar - Mobile optimized */}
      <div className="bg-black px-3 sm:px-4 md:px-6 py-1 sm:py-2">
        <div className="flex justify-end items-center mb-1 sm:mb-2">
          <a
            href="#quote"
            className="group relative inline-block text-white"
          >
            {/* Gradient Border */}
            <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 via-blue-500 to-indigo-400 rounded-full transition-all duration-300 opacity-70 group-hover:opacity-100"></div>
            
            {/* Button Content - Responsive sizing */}
            <div className="relative flex items-center justify-center gap-1 sm:gap-2 md:gap-3 bg-[#111111] rounded-full px-3 py-1 sm:px-4 sm:py-1.5 md:px-6 md:py-2.5 transition-colors duration-300 group-hover:bg-black/80">
              <span className="font-medium sm:font-semibold text-xs sm:text-sm text-gray-300 group-hover:text-white">Get a Quote</span>
              <ArrowIcon />
            </div>
          </a>
        </div>

        <hr className="w-full border-t border-gray-800" />
      </div>
    </div>
  );
};

export default LocationSection;