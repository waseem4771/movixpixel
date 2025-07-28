


import React, { useState } from 'react';
import { FiArrowUpRight } from 'react-icons/fi';
import { BsPlayCircle } from 'react-icons/bs';

const ClipPathSVG = () => (
  <svg width="0" height="0" className="absolute">
    <defs>
      <clipPath id="heroSectionClip" clipPathUnits="objectBoundingBox">
        <path d="M0,0 H0.96 C0.955,0.15 0.95,0.25 0.95,0.4 V0.6 C0.95,0.75 0.955,0.85 0.96,1 H0 Z" />
      </clipPath>
    </defs>
  </svg>
);

const ArrowUpLeft = (props) => ( <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" {...props} className={`${props.className} [filter:drop-shadow(-0.8px_0px_0.5px_#ff0055)_drop-shadow(0.8px_0px_0.5px_#00ffff)]`}><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 4.5l-15 15m0 0h11.25m-11.25 0V8.25" /></svg> );
const ArrowDownRight = (props) => ( <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" {...props} className={`${props.className} [filter:drop-shadow(-0.8px_0px_0.5px_#ff0055)_drop-shadow(0.8px_0px_0.5px_#00ffff)]`}><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" /></svg> );

// ==========================================================
// YAHAN FINAL COLOR CHANGE KIYA GAYA HAI
// ==========================================================
const SideNavContainer = ({ children }) => (
  <div className="absolute right-0 top-1/2 -translate-y-1/2 h-40 w-16 z-30">
    <svg viewBox="0 0 64 160" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-full w-full">
      {/* COLOR CHANGE: Aur dark, blackish-violet color (#1E1B4B) */}
      <path d="M64 43.4355C51.8484 43.4355 45.4194 33.3323 45.4194 21.7177C45.4194 10.1032 51.8484 0 64 0V43.4355ZM64 116.565C51.8484 116.565 45.4194 126.668 45.4194 138.282C45.4194 149.897 51.8484 160 64 160V116.565Z" fill="#1E1B4B" />
      <path d="M45.4194 21.7177C45.4194 33.3323 51.8484 43.4355 64 43.4355V116.565C51.8484 116.565 45.4194 126.668 45.4194 138.282C45.4194 153.79 33.7903 160 21.7097 160H10C4.47715 160 0 155.523 0 150V10C0 4.47715 4.47715 0 10 0H21.7097C33.7903 0 45.4194 6.20968 45.4194 21.7177Z" fill="#1E1B4B" />
    </svg>
    <div className="absolute inset-0 flex flex-col items-center justify-center">{children}</div>
  </div>
);

const slides = [
  { bgImage: '/images/Hero/mhero3.jpg', title: 'We Provide 360 Marketing Solutions', description: 'Experience remarkable growth and visibility with our advanced SEO strategies, creative Branding solutions, and high-quality Filming and Documentary services tailored for your success.', stats: '350+', statsText: 'Creative specialists' },
  { bgImage: '/images/Hero/mhero5.jpg', title: 'Digital Marketing Excellence', description: 'Boost your online presence with our comprehensive digital marketing services that drive results and maximize your ROI.', stats: '200+', statsText: 'Happy clients' },
  { bgImage: '/images/Hero/mhero6.jpg', title: 'Creative Video Production', description: 'Captivate your audience with stunning visuals and compelling storytelling from our award-winning production team.', stats: '500+', statsText: 'Projects completed' }
];

const HeroSection = ({ onBgChange }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const { bgImage, title, description, stats, statsText } = slides[currentSlide];
  const thumbnailUrl = 'https://images.unsplash.com/photo-1558507652-2d9626c4e67a?q=80&w=1887&auto=format&fit=crop';

  const nextSlide = () => { const nextIndex = currentSlide === slides.length - 1 ? 0 : currentSlide + 1; setCurrentSlide(nextIndex); onBgChange(slides[nextIndex].bgImage); };
  const prevSlide = () => { const prevIndex = currentSlide === 0 ? slides.length - 1 : currentSlide - 1; setCurrentSlide(prevIndex); onBgChange(slides[prevIndex].bgImage); };

  return (
    <>
      <ClipPathSVG />
      <div className="relative min-h-screen">
        <div 
          className="absolute inset-0 bg-slate-950 z-0"
        ></div>
        <div 
          className="absolute inset-0 z-10"
          style={{ clipPath: 'url(#heroSectionClip)' }}
        >
          <div 
            className="h-full w-full bg-cover bg-center transition-all duration-1000 ease-in-out"
            style={{ backgroundImage: `url(${bgImage})` }}
          >
            <div className="absolute inset-0 bg-black/30"></div>
            <div className="relative h-full flex items-start pt-20 sm:items-center sm:pt-0 px-4 sm:px-8 md:px-16 lg:px-24">
              <div className="text-white max-w-2xl mt-4 sm:mt-0">
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-extrabold leading-tight">{title}</h1>
                <p className="mt-3 sm:mt-4 text-sm sm:text-base md:text-lg text-gray-200">{description}</p>
                <button className="mt-4 sm:mt-6 flex items-center gap-2 bg-blue-600 hover:bg-blue-700 transition-all duration-300 text-white font-semibold py-2 px-4 sm:py-2 sm:px-6 md:py-3 md:px-8 rounded-lg sm:rounded-xl lg:rounded-2xl shadow-lg border border-blue-400/50 text-sm sm:text-base">
                  Discover
                  <FiArrowUpRight className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5" />
                </button>
              </div>
            </div>
            <div className="absolute bottom-4 right-16 sm:right-20 md:right-28 lg:right-32 z-20 bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl sm:rounded-2xl p-3 sm:p-4 shadow-lg">
              <div className="flex items-center gap-3 sm:gap-4 md:gap-5">
                <div className="relative w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32">
                    <img src={thumbnailUrl} alt="Creative Specialist" className="w-full h-full rounded-xl sm:rounded-2xl object-cover" loading="lazy" />
                    <div className="absolute inset-0 bg-black/30 rounded-xl sm:rounded-2xl flex items-center justify-center cursor-pointer group"><div className="flex items-center gap-1 sm:gap-2 opacity-90 group-hover:opacity-100 transition-opacity"><BsPlayCircle className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 text-white" /><span className="font-semibold text-xs sm:text-sm md:text-base text-white">Watch reels</span></div></div>
                </div>
                <div>
                    <p className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-cyan-400">{stats}</p>
                    <p className="text-white/90 text-sm sm:text-base md:text-lg mt-1">{statsText}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <SideNavContainer>
          <button onClick={prevSlide} className="text-white/80 hover:text-white p-2 transition-colors">
            <ArrowUpLeft className="w-5 h-5" />
          </button>
          <div className="h-6 w-px bg-white/30 my-2"></div>
          <button onClick={nextSlide} className="text-white/80 hover:text-white p-2 transition-colors">
            <ArrowDownRight className="w-5 h-5" />
          </button>
        </SideNavContainer>
      </div>
    </>
  );
};

export default HeroSection;