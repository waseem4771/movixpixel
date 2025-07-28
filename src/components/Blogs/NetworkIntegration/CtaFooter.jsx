import React from 'react';
// Icon library se icon import kar rahe hain
import { ArrowUpRightIcon } from '@heroicons/react/24/solid';

const CtaFooter = () => {
  return (
    // Section ka main container - dark background aur upar-neeche kaafi space (padding)
    <div className="bg-[#121212] font-sans py-24 sm:py-32">
      
      {/* Content ko center mein rakhne ke liye wrapper */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Button ko right side par align karne ke liye flex container */}
        <div className="flex justify-end mb-20">
          
          {/* === Gradient Border Button === */}
          {/* 
            Yeh trick hai:
            1. Parent div ko halki si padding (p-[1.5px]) aur gradient background diya hai. Yeh padding border ki motai banegi.
            2. Iske andar actual button hai jiska background page ke background jaisa hi hai.
            Isse parent ka gradient sirf border ki tarah dikhta hai.
          */}
          <div className="p-[1.5px] rounded-xl bg-gradient-to-r from-indigo-500 via-purple-500 to-blue-500">
            <button className="flex w-full items-center justify-center gap-x-2 rounded-xl bg-[#121212] px-7 py-3 text-base font-medium text-white transition hover:bg-gray-800/80">
              <span>Get a Quote</span>
              <ArrowUpRightIcon className="h-5 w-5" />
            </button>
          </div>

        </div>

        {/* === Divider Line === */}
        {/* Ek simple si horizontal line, jiska color halka sa visible hai */}
        <hr className="border-t border-white/10" />

      </div>
    </div>
  );
};

export default CtaFooter;