


import React, { useEffect } from 'react';

// Icons (SVGs) for the buttons
const ArrowUpIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 sm:w-6 sm:h-6">
    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 10.5 12 3m0 0 7.5 7.5M12 3v18" />
  </svg>
);

const ArrowUpRightIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 sm:w-5 sm:h-5">
    <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 19.5 15-15m0 0H8.25m11.25 0v11.25" />
  </svg>
);

// Lottie Chat Icon Component
const LottieChatIcon = ({ isMobile }) => {
  useEffect(() => {
    const scriptId = 'dotlottie-script';
    
    if (document.getElementById(scriptId)) {
      return;
    }

    const script = document.createElement('script');
    script.id = scriptId;
    script.type = 'module';
    script.src = 'https://unpkg.com/@lottiefiles/dotlottie-wc@0.6.2/dist/dotlottie-wc.js';
    
    document.head.appendChild(script);

    return () => {
      const existingScript = document.getElementById(scriptId);
      if (existingScript) {
        document.head.removeChild(existingScript);
      }
    };
  }, []);

  return (
    <a href="https://wa.me/YOUR_NUMBER_HERE" target="_blank" rel="noopener noreferrer">
      <dotlottie-wc
        src="https://lottie.host/f7c1f1e6-90f8-4259-a837-bb34f69ef1c8/PhGWDZ2ngy.lottie"
        style={{ width: isMobile ? '60px' : '80px', height: isMobile ? '60px' : '80px' }}
        speed="1"
        autoplay
        loop
      ></dotlottie-wc>
    </a>
  );
};

const Hero = () => {
  const [isMobile, setIsMobile] = React.useState(false);

  React.useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 640);
    };
    
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="relative bg-gradient-to-br from-[#0f172a] via-[#0b1120] to-[#0f172a] text-white min-h-screen flex items-center justify-center px-4 py-8 sm:p-16 font-sans">
      
      <div className="w-full max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-16 items-center">
        
        <div className="flex flex-col gap-4 sm:gap-8">
          <div>
            <p className="text-xs sm:text-sm font-semibold text-gray-400 tracking-wider">[ About Movix's ]</p>
            <h1 className="text-2xl sm:text-4xl lg:text-6xl font-extrabold leading-tight mt-2 sm:mt-4">
              Discover Unmatched Potential with Our Expert Services
            </h1>
          </div>
          <div className="flex items-center gap-4 sm:gap-6 mt-4 sm:mt-8">
            <span className="text-6xl sm:text-8xl lg:text-9xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400"
                  style={{ WebkitTextStroke: '2px rgba(100, 116, 139, 0.5)' }}
            >
              228+
            </span>
            <div className="flex flex-col">
              <h3 className="text-lg sm:text-xl lg:text-2xl font-bold">Successful Projects</h3>
              <p className="text-gray-300 text-sm sm:text-base">Delivered for Our Clients</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 sm:gap-8">
          <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
            Movix Pixel is a leading agency committed to transforming businesses through cutting-edge services. We specialise in delivering tailored strategies in Advertising, Digital Media, Website Development, SEO, Branding, and Filming and Documentary that drive innovation, optimise processes, and unlock new growth opportunities.
          </p>
          <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
            With a team of experts in creative design, digital marketing, web technology, search optimization, brand strategy, and video production, we help companies harness the power of our services to solve complex challenges and gain a competitive edge. From crafting impactful ad campaigns and engaging digital content to building responsive websites, boosting online visibility, creating unique brand identities, and producing high-quality films, we empower organizations to thrive in the digital age with intelligent, scalable, and sustainable solutions.
          </p>
          <button className="self-start px-6 py-3 sm:px-8 sm:py-4 font-semibold rounded-lg bg-gradient-to-r from-purple-600 to-blue-500 hover:opacity-90 transition-opacity flex items-center gap-2 mt-2 sm:mt-4 text-sm sm:text-base">
            Explore more <ArrowUpRightIcon />
          </button>
        </div>

      </div>

      {/* Floating button section */}
      <div className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 flex items-center gap-2 z-50">
        <LottieChatIcon isMobile={isMobile} />
        <div className="bg-white text-black px-3 py-1 sm:px-4 sm:py-2 rounded-lg shadow-lg hidden sm:block">
          <p className="font-semibold text-xs">Need Help? Chat with us</p>
        </div>
      </div>

      <button 
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-4 right-4 sm:bottom-8 sm:right-8 z-50 bg-blue-500 bg-opacity-70 hover:bg-opacity-100 transition-opacity rounded-full p-2 sm:p-3 shadow-lg"
      >
        <ArrowUpIcon />
      </button>

    </div>
  );
};

export default Hero;