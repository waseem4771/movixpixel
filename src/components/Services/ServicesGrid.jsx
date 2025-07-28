







import React, { useState, useEffect, useRef } from 'react';

// Arrow icons
const ArrowUpRightIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
    <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 19.5 15-15m0 0H8.25m11.25 0v11.25" />
  </svg>
);

const LeftArrowIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path fillRule="evenodd" d="M7.72 12.53a.75.75 0 0 1 0-1.06l7.5-7.5a.75.75 0 1 1 1.06 1.06L9.31 12l6.97 6.97a.75.75 0 1 1-1.06 1.06l-7.5-7.5Z" clipRule="evenodd" />
  </svg>
);

const RightArrowIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path fillRule="evenodd" d="M16.28 11.47a.75.75 0 0 1 0 1.06l-7.5 7.5a.75.75 0 0 1-1.06-1.06L14.69 12 7.72 5.03a.75.75 0 0 1 1.06-1.06l7.5 7.5Z" clipRule="evenodd" />
  </svg>
);

// Services data
const servicesData = [
  { tag: 'Advertising Agency', heading: 'Elevate Your Brand with Premier Advertising Agency Expertise', bgImage: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=2574&auto=format&fit=crop' },
  { tag: 'Digital Solutions', heading: 'Driving Growth Through Strategic Digital Solutions', bgImage: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2670&auto=format&fit=crop' },
  { tag: 'SEO & SEM', heading: 'Maximize Your Reach, Comprehensive SEO & SEM Solutions', bgImage: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2670&auto=format&fit=crop' },
  { tag: 'Branding', heading: 'Creative Excellence with Impactful Branding', bgImage: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?q=80&w=2574&auto=format&fit=crop' },
];

const ServicesGrid = () => {
  const scrollContainerRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  const handleScroll = () => {
    const el = scrollContainerRef.current;
    if (el) {
      const scrollableWidth = el.scrollWidth - el.clientWidth;
      if (scrollableWidth === 0) {
        setScrollProgress(100);
        return;
      }
      const progress = (el.scrollLeft / scrollableWidth) * 100;
      setScrollProgress(progress);
    }
  };
  
  const scroll = (direction) => {
    const el = scrollContainerRef.current;
    if (el) {
      const scrollAmount = direction === 'left' ? -300 : 300;
      el.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const container = scrollContainerRef.current;
    handleScroll(); // Call once on mount to set initial state
    if (container) {
      container.addEventListener('scroll', handleScroll);
    }
    return () => {
      if (container) {
        container.removeEventListener('scroll', handleScroll);
      }
    };
  }, []);

  return (
    <div className="bg-[#111113] text-white py-12 md:py-20 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto">
        <div 
          ref={scrollContainerRef} 
          className="flex space-x-4 md:space-x-6 overflow-x-auto pb-8 scrollbar-hide"
        >
          {servicesData.map((service, index) => (
            <div 
              key={index}
              // ----- CHANGE IS ONLY IN THIS LINE -----
              className="relative flex-shrink-0 w-[280px] md:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)] h-[24rem] md:h-[28rem] rounded-2xl md:rounded-3xl border border-gray-700/50 p-6 md:p-8 flex flex-col justify-between overflow-hidden group"
            >
              <div className="absolute inset-0">
                <img 
                  src={service.bgImage} 
                  alt={service.tag} 
                  className="w-full h-full object-cover opacity-5 group-hover:opacity-40 transition-opacity duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent group-hover:from-black/40 transition-all duration-300"></div>
              </div>
              <div className="relative z-10 flex flex-col justify-between h-full">
                <div className="self-start">
                  <span className="border border-cyan-400/50 text-cyan-400 rounded-full px-3 md:px-4 py-1 text-xs md:text-sm">
                    {service.tag}
                  </span>
                </div>
                <h3 className="text-xl md:text-2xl font-semibold text-white">
                  {service.heading}
                </h3>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 md:mt-12 flex flex-col md:flex-row justify-between items-center gap-4 md:gap-0">
          <a href="#" className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors order-2 md:order-1">
            Explore more
            <ArrowUpRightIcon />
          </a>

          <div className="flex items-center gap-4 order-1 md:order-2">
            <button 
              onClick={() => scroll('left')} 
              className="text-gray-500 hover:text-white transition-colors disabled:opacity-50" 
              disabled={scrollProgress < 1}
            >
              <LeftArrowIcon />
            </button>
            
            <div className="w-32 sm:w-40 h-2.5 bg-white/20 rounded-full overflow-hidden">
              <div
                className="h-full bg-gray-500 rounded-full transition-all duration-200"
                style={{ width: `${scrollProgress}%` }}
              ></div>
            </div>
            
            <button 
              onClick={() => scroll('right')} 
              className="text-gray-500 hover:text-white transition-colors disabled:opacity-50" 
              disabled={scrollProgress > 99}
            >
              <RightArrowIcon />
            </button>
          </div>
        </div>
      </div>

      <style jsx global>{`
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
};

export default ServicesGrid;







