import React from 'react';

const PortfolioSection = () => {
  return (
    <div className="bg-[#111113] text-white min-h-screen flex items-center justify-center px-4 py-12 sm:p-6 md:p-12 lg:p-16 font-sans">
      
      <div className="max-w-7xl w-full mx-auto flex flex-col md:flex-row justify-between items-center gap-12 md:gap-8">
        
        {/* Left Column: Title and Heading */}
        {/* === تبدیلی: اب ٹیکسٹ ہر اسکرین پر بائیں طرف سے شروع ہوگا === */}
        <div className="text-left w-full">
          <p className="text-xs sm:text-sm text-gray-400 tracking-wider mb-3 sm:mb-4">
            World Wide Projects
          </p>
          
          {/* ہیڈنگ کی لائنیں آپ کی دی گئی ترتیب کے مطابق ہیں */}
          <h1 className="text-3xl xs:text-4xl sm:text-5xl lg:text-7xl font-semibold leading-tight">
            <span className="block whitespace-nowrap">Shape Your</span>
            <span className="block whitespace-nowrap">Vision with</span>
            <span className="block whitespace-nowrap">Our Portfolio of</span>
            <span className="block whitespace-nowrap">Innovative Works and</span>
            <span className="block whitespace-nowrap">Cinematic Excellence</span>
          </h1>
        </div>
        
        {/* Right Column: Project Counter */}
        {/* تبدیلی: کاؤنٹر کو بھی موبائل پر بائیں طرف کیا گیا ہے */}
        <div className="flex-shrink-0 flex items-center space-x-1 sm:space-x-2 mt-8 md:mt-4 self-start md:self-center">
          <span 
            className="text-5xl xs:text-6xl sm:text-7xl lg:text-9xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-blue-400"
            style={{ WebkitTextStroke: '1.5px rgba(100, 116, 139, 0.5)' }}
          >
            316+
          </span>
          
          <span className="transform -rotate-90 text-gray-400 tracking-widest text-sm sm:text-lg whitespace-nowrap">
            Projects
          </span>
        </div>
        
      </div>
    </div>
  );
};

export default PortfolioSection;