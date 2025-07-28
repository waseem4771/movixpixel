

import React from 'react';
import { Link } from 'react-router-dom';
import AboutIntro from '../AboutUs/AboutIntro';
import PortfolioSection from './PortfolioSection';
import ServicesGrid from './ServicesGrid';
import TestimonialSection from './TestimonialSection';
import PricingSection from './PricingSection';
import PartnersSection from '../AboutUs/PartnersSection';
import ContactSection from '../ContactSection/ContactSection';



const Services = () => {
  const clipPathValue = 'polygon(0 14%, 15% 13%, 15% 0%, 85% 0%, 100% 0, 100% 15%, 100% 73%, 93% 73%, 93% 100%, 35% 100%, 35% 85%, 0% 85%)';
  const backgroundImageUrl = '/images/AboutUs/about2.jpg';

  return (
    <>
    <div className="bg-black p-4 md:p-8">
      {/* Relative container */}
      <div className="relative">

        {/* Hero Section */}
        <section 
          className="relative h-[60vh] sm:h-[80vh] bg-cover bg-center text-white"
          style={{
            clipPath: clipPathValue,
            backgroundImage: `url(${backgroundImageUrl})`,
            WebkitClipPath: clipPathValue, 
          }}
        >
          {/* Gradient Overlay */}
          <div 
            className="absolute inset-0"
            style={{ background: 'radial-gradient(ellipse at center, rgba(0,0,0,0.2), rgba(0,0,0,0.7))' }}
          />

          {/* Main centered content */}
          <div className="relative z-10 flex flex-col items-center justify-center h-full px-4">
            <div className="relative inline-block">
              <h1 className="text-3xl sm:text-4xl md:text-6xl font-semibold tracking-wider">
                / Services /
              </h1>
              <div className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 bg-purple-400/70 blur-sm sm:blur-md" />
            </div>
          </div>

          {/* Vertical PIXEL text - hidden on mobile */}
          <div className="absolute bottom-4 right-4 sm:right-8 md:right-20 z-10 hidden sm:block">
            <p 
              className="text-5xl sm:text-6xl md:text-7xl font-light text-transparent transform rotate-180"
              style={{ 
                writingMode: 'vertical-rl',
                WebkitTextStroke: '1px white'
              }}
            >
              PIXEL
            </p>
          </div>
        </section>

        {/* Breadcrumbs - adjusted position for mobile */}
        <div className="absolute bottom-2 sm:bottom-4 left-2 sm:left-8 z-20">
          <div className="bg-gray-900/80 backdrop-blur-sm p-2 sm:p-4 px-3 sm:px-6 rounded-tr-xl sm:rounded-tr-3xl">
            <p className="text-xs sm:text-sm text-white">
              <Link to="/" className="underline hover:text-gray-300">Home</Link>
              <span className="text-gray-400"> / Services</span>
            </p>
          </div>
        </div>

      </div>
    </div>
   <PortfolioSection/>
    <ServicesGrid/>
    <TestimonialSection/>
    <PricingSection/>
    <PartnersSection/>
    <ContactSection/>

    {/* <ContactSection/>  */}
    </>
  );
};

export default Services;