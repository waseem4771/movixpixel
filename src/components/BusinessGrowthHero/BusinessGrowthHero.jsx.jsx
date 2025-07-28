import React from 'react';
// Icons import kar rahe hain
import { FaPlay, FaCheckCircle } from 'react-icons/fa';
import { BsArrowUpRight } from 'react-icons/bs';

// Camera image ka URL
const imageUrl = 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1964&auto=format&fit=crop';

const BusinessGrowthHero = () => {
  // Services ki list
  const services = [
    { name: 'Strategic Advertising' },
    { name: 'High-Impact Filming' },
    { name: 'Powerful Branding' },
    { name: 'Advanced SEO & SEM' },
    { name: 'Modern Web Design' },
    { name: 'Integrated Digital Solutions' },
  ];

  return (
    <div className="bg-[#121212] text-white font-sans min-h-screen flex items-center justify-center py-16 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Column: Image and Watch Video Button */}
          <div className="relative w-full max-w-md lg:max-w-none mx-auto">
            {/* Image container jiske corners rounded hain */}
            <div className="w-full h-auto object-cover rounded-3xl shadow-lg overflow-hidden">
                <img
                  src={imageUrl}
                  alt="Professional camera on a dark surface"
                  className="w-full h-full"
                />
            </div>
            
            {/* === "WATCH VIDEO" BUTTON MEIN TABDEELI === */}
            {/* Button ko absolute position di gayi hai taake woh image ke upar aaye */}
            <button className="absolute bottom-6 left-6 bg-black/50 backdrop-blur-md text-white px-5 py-2.5 rounded-xl flex items-center gap-x-3 hover:bg-black/70 transition-all duration-300">
              {/* Icon ke gird circle */}
              <div className="border border-white/80 rounded-full p-1.5 flex items-center justify-center">
                <FaPlay className="w-2.5 h-2.5 ml-[1px] text-white" />
              </div>
              <span className="font-semibold text-sm">Watch video</span>
            </button>
          </div>

          {/* Right Column: Text Content */}
          <div className="flex flex-col justify-center">
            <p className="text-gray-400 tracking-widest text-sm mb-4">[ what we do ]</p>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Driving Business Growth Through Digital Excellence.
            </h1>
            
            <p className="text-gray-300 text-base md:text-lg leading-relaxed mb-4">
              We partner with businesses to navigate the complexities of the modern digital world.
            </p>
            
            <p className="text-gray-300 text-base md:text-lg leading-relaxed mb-8">
              Our integrated solutions span strategic advertising, compelling branding, cutting-edge web design, powerful production & filming, and advanced SEO & SEM, all designed to deliver measurable results and sustainable growth.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 mb-10">
              {services.map((service) => (
                <div key={service.name} className="flex items-center">
                  <FaCheckCircle className="text-white w-5 h-5 mr-3 flex-shrink-0" />
                  <span className="text-gray-200">{service.name}</span>
                </div>
              ))}
            </div>

            {/* === "EXPLORE MORE" BUTTON MEIN TABDEELI === */}
            {/* Isko chota karne ke liye px-6 se px-4 kar diya hai */}
            <a 
              href="#explore" 
              className="
                relative inline-flex self-start p-[2px] rounded-xl 
                bg-gradient-to-tr from-purple-600 to-blue-500 
                cursor-pointer group
              "
            >
              <span 
                className="
                  flex items-center justify-center bg-[#121212] text-gray-300 
                  px-4 py-2 rounded-[10px] group-hover:bg-[#1f1f1f] 
                  transition-all duration-300
                "
              >
                Explore more
                <BsArrowUpRight className="ml-2 transition-transform duration-300 group-hover:rotate-45" />
              </span>
            </a>
          </div>

        </div>
      </div>
    </div>
  );
};

export default BusinessGrowthHero;