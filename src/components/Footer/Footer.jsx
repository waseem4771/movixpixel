

// src/components/Footer.js

import React from 'react';
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaYoutube } from 'react-icons/fa';

const Footer = () => {
  return (
    // Main footer container with dark background
    // Maine yahan se padding-top (pt-12) hata diya hai kyunki top gradient bar nahi hai
    <footer className="bg-gray-900 text-gray-300">
      
      {/* Top gradient wali line yahan se hata di hai */}
      {/* <div className="h-1 bg-gradient-to-r from-cyan-500 via-purple-500 to-blue-500"></div> */}

      <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
        
        {/* SECTION 1: Stylish layout from the new image */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Column 1: Logo, Social Icons, and "Since 2024" */}
          <div className="md:col-span-1">
            <h2 className="text-3xl font-bold text-white tracking-wider">
              movix<br/>pixcel
            </h2>
            <div className="flex space-x-5 mt-6">
              <a href="#" aria-label="Facebook" className="hover:text-white transition-colors duration-300">
                <FaFacebookF size={20} />
              </a>
              <a href="#" aria-label="Twitter" className="hover:text-white transition-colors duration-300">
                <FaTwitter size={20} />
              </a>
              <a href="#" aria-label="LinkedIn" className="hover:text-white transition-colors duration-300">
                <FaLinkedinIn size={20} />
              </a>
              <a href="#" aria-label="YouTube" className="hover:text-white transition-colors duration-300">
                <FaYoutube size={20} />
              </a>
            </div>
            {/* "Since 2024" with gradient text effect */}
            <div className="mt-8">
              <p className="text-8xl font-thin bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
                since 2025
              </p>
            </div>
          </div>
          
          {/* Column 2: Contacts */}
          <div>
            <h3 className="text-xl font-bold text-white mb-6">Contacts</h3>
            <div className="space-y-4 text-sm">
              <p>Building no 3, First Floor, Office no 1, Phase 7, Bahria Town Islamabad</p>
              <p>+92 3447096308</p>
              <p>+92 3491283335</p>
              <a href="mailto:support@movixpixel.com" className="underline hover:text-white transition-colors duration-300">
                support@movixpixel.com
              </a>
            </div>
          </div>

          {/* Column 3: Company */}
          <div>
            <h3 className="text-xl font-bold text-white mb-6">Company</h3>
            <div className="space-y-3 flex flex-col text-sm">
              <a href="#" className="hover:text-white transition-colors duration-300">About</a>
              <a href="#" className="hover:text-white transition-colors duration-300">Expertise</a>
              <a href="#" className="hover:text-white transition-colors duration-300">Sustainability</a>
              <a href="#" className="hover:text-white transition-colors duration-300">News & Media</a>
              <a href="#" className="hover:text-white transition-colors duration-300">Case Studies</a>
              <a href="#" className="hover:text-white transition-colors duration-300">Contacts</a>
            </div>
          </div>

          {/* Column 4: Services */}
          <div>
            <h3 className="text-xl font-bold text-white mb-6">Services</h3>
            <div className="space-y-3 flex flex-col text-sm">
              <a href="#" className="hover:text-white transition-colors duration-300">Air Freight</a>
              <a href="#" className="hover:text-white transition-colors duration-300">Sea Freight</a>
              <a href="#" className="hover:text-white transition-colors duration-300">Land Transport</a>
              <a href="#" className="hover:text-white transition-colors duration-300">Groupage</a>
              <a href="#" className="hover:text-white transition-colors duration-300">Consultancy</a>
              <a href="#" className="hover:text-white transition-colors duration-300">Value Added Services</a>
            </div>
          </div>

        </div>

        {/* SECTION 2: Copyright and Links from the old design */}
        {/* Ye line wapas add kar di hai */}
        <div className="mt-16 border-t border-gray-800 pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center text-sm text-gray-400">
            {/* Copyright Text */}
            <p className="text-center sm:text-left mb-4 sm:mb-0">
              Movix Pixel 2025 All rights reserved I Design & Develop by Ezitech Institute
            </p>
            
            {/* Terms and Privacy Links */}
            <div className="flex space-x-6">
              <a href="#" className="hover:text-white transition-colors duration-300">Terms of use</a>
              <a href="#" className="hover:text-white transition-colors duration-300">Privacy Policy</a>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;