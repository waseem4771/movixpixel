import React from 'react';
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaYoutube } from 'react-icons/fa';
import { FiSend } from 'react-icons/fi';

const ContactSection = () => {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4 py-8 sm:py-12">
      <div className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 bg-black">
        
        {/* Left Side: Information */}
        <div className="text-white p-5 sm:p-8 md:p-10 lg:p-12 flex flex-col justify-between">
          <div>
            <p className="text-xs sm:text-sm font-light mb-3 sm:mb-4">[ get in touch ]</p>
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold leading-snug sm:leading-tight">
              We are always ready to help you and answer your questions
            </h1>
          </div>
          <div className="mt-8 sm:mt-10 md:mt-12">
            <p className="text-gray-300 text-sm sm:text-base mb-6 sm:mb-8">
              Let's connect and begin transforming your digital presence into a powerful asset. We're here to help you achieve your online goals.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <div>
                <h3 className="text-lg sm:text-xl font-semibold mb-1 sm:mb-2">Call Center</h3>
                <p className="text-gray-300 text-sm sm:text-base">+92 344 7096308</p>
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-semibold mb-1 sm:mb-2">Our Location</h3>
                <p className="text-gray-300 text-sm sm:text-base">Building no 3, First Floor, Office no 1, Phase 7, Bahria Town Islamabad</p>
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-semibold mb-1 sm:mb-2">Email</h3>
                <p className="text-gray-300 text-sm sm:text-base">info@movixpixel.com</p>
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-semibold mb-1 sm:mb-2">Social network</h3>
                <div className="flex space-x-3 sm:space-x-4 mt-1 sm:mt-2">
                  <a href="#" className="text-white hover:text-gray-400 transition-colors">
                    <FaFacebookF className="w-4 h-4 sm:w-5 sm:h-5" />
                  </a>
                  <a href="#" className="text-white hover:text-gray-400 transition-colors">
                    <FaTwitter className="w-4 h-4 sm:w-5 sm:h-5" />
                  </a>
                  <a href="#" className="text-white hover:text-gray-400 transition-colors">
                    <FaLinkedinIn className="w-4 h-4 sm:w-5 sm:h-5" />
                  </a>
                  <a href="#" className="text-white hover:text-gray-400 transition-colors">
                    <FaYoutube className="w-4 h-4 sm:w-5 sm:h-5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Contact Form */}
        <div className="bg-white p-5 sm:p-8 md:p-10 lg:p-12 rounded-xl sm:rounded-2xl lg:rounded-3xl">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-black mb-6 sm:mb-8">Get in Touch</h2>
          <form action="#" method="POST" className="space-y-4 sm:space-y-6">
            <div>
              <input 
                type="text" 
                name="full-name" 
                id="full-name" 
                placeholder="Full Name"
                className="w-full px-3 sm:px-4 py-2 sm:py-3 bg-white border border-gray-300 rounded-lg text-sm sm:text-base text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <input 
                type="email" 
                name="email" 
                id="email" 
                placeholder="Email"
                className="w-full px-3 sm:px-4 py-2 sm:py-3 bg-white border border-gray-300 rounded-lg text-sm sm:text-base text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <input 
                type="text" 
                name="subject" 
                id="subject" 
                placeholder="Subject"
                className="w-full px-3 sm:px-4 py-2 sm:py-3 bg-white border border-gray-300 rounded-lg text-sm sm:text-base text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <textarea 
                name="message" 
                id="message" 
                rows="4" 
                placeholder="Message"
                className="w-full px-3 sm:px-4 py-2 sm:py-3 bg-white border border-gray-300 rounded-lg text-sm sm:text-base text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              ></textarea>
            </div>
            <div>
              <button 
                type="submit" 
                className="w-full flex items-center justify-center px-6 sm:px-8 py-2 sm:py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-sm sm:text-base text-white font-bold rounded-lg hover:opacity-90 transition-opacity duration-300"
              >
                Send message
                <FiSend className="ml-2 sm:ml-3" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactSection;