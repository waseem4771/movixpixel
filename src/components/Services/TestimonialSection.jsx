





import React, { useState } from 'react';

const QuoteIcon = () => (
  <svg width="48" height="36" viewBox="0 0 48 36" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-gray-700">
    <path d="M14 0C10.28 0 6.88 1.48 4.1 4.1C1.48 6.88 0 10.28 0 14C0 17.72 1.48 21.12 4.1 23.9L14 36V21H21C21 15.48 18.96 10.58 14.88 6.3C16.9274 4.54585 18.2567 2.34033 18.66 0H14Z" fill="currentColor"/>
    <path d="M48 0H42.66C43.0633 2.34033 44.3926 4.54585 46.44 6.3C42.36 10.58 40.32 15.48 40.32 21H47.32V36L37.42 23.9C34.8 21.12 33.32 17.72 33.32 14C33.32 10.28 34.8 6.88 37.42 4.1C40.04 1.48 43.44 0 47.16 0H48Z" fill="currentColor"/>
  </svg>
);

const LeftArrowIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
  </svg>
);

const RightArrowIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
  </svg>
);

const testimonialsData = [
  {
    quote: "I had the pleasure of working with them for my film-making and editing project, and I'm thoroughly impressed. Their creative vision, technical expertise, and meticulous attention to detail transformed our raw footage into a polished, high-quality film.",
    author: "Amjed Ijaz",
    company: "CEO of New York Pizza House"
  },
  {
    quote: "The team's professionalism and dedication were outstanding. They delivered results that exceeded our expectations and significantly boosted our brand's online presence. Highly recommended!",
    author: "Jane Doe",
    company: "Marketing Director, Tech Innovations"
  },
  {
    quote: "From start to finish, the experience was seamless. Their strategic approach to digital marketing brought us a tangible return on investment. A fantastic partner to work with.",
    author: "John Smith",
    company: "Founder, Creative Solutions"
  }
];

const TestimonialSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonialsData.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonialsData.length) % testimonialsData.length);
  };

  const { quote, author, company } = testimonialsData[currentIndex];

  return (
    <section className="bg-[#111113] text-white font-sans min-h-screen lg:h-screen">
      <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8 w-full h-full py-8 lg:py-0">
        <div className="flex flex-col lg:flex-row gap-4 lg:h-full items-stretch">
          
          {/* Left Column - Made responsive */}
          <div className="relative w-full lg:w-3/5 h-auto lg:h-full">
            <div 
              className="bg-[#1C1C1E] p-6 md:p-8 lg:p-12 flex flex-col h-full w-full"
              style={{
                clipPath: 'polygon(0% 15%, 0 0, 15% 0%, 85% 0%, 100% 0, 100% 15%, 100% 100%, 23% 100%, 23% 80%, 5% 80%, 5% 100%, 0 100%)',
                borderRadius: '1.5rem',
                minHeight: '400px'
              }}
            >
              <div>
                <div className="mb-6 md:mb-8">
                  <QuoteIcon />
                </div>
                <p className="text-lg md:text-xl lg:text-2xl font-light text-gray-300 leading-relaxed">
                  {quote}
                </p>
                <p className="mt-8 md:mt-12 text-base md:text-lg font-semibold text-white">
                  - {author}, <span className="text-gray-400 font-normal">{company}</span>
                </p>
              </div>
            </div>

            <div className="absolute bottom-4 md:bottom-6 lg:bottom-8 left-4 md:left-6 lg:left-10">
              <div className="flex items-center gap-2 bg-gray-900/50 rounded-full p-2">
                <button
                  onClick={prevTestimonial}
                  className="p-2 md:p-3 text-gray-400 hover:text-white bg-gray-800/60 hover:bg-gray-700 rounded-full transition-colors duration-300"
                  aria-label="Previous testimonial"
                >
                  <LeftArrowIcon />
                </button>
                <button
                  onClick={nextTestimonial}
                  className="p-2 md:p-3 text-gray-400 hover:text-white bg-gray-800/60 hover:bg-gray-700 rounded-full transition-colors duration-300"
                  aria-label="Next testimonial"
                >
                  <RightArrowIcon />
                </button>
              </div>
            </div>
          </div>

          {/* Right Column - Made responsive */}
          <div className="w-full lg:w-2/5 rounded-3xl p-6 md:p-8 lg:p-12 flex flex-col justify-between relative overflow-hidden bg-gray-900 h-auto lg:h-full mt-4 lg:mt-0">
            <div className="absolute inset-0 z-0">
              <img 
                src="/images/Services/Service1.jpg" 
                alt="Abstract background"
                className="w-full h-full object-cover opacity-20"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600/30 via-purple-600/40 to-black/30"></div>
            </div>

            <div className="relative z-10 flex flex-col justify-between h-full">
              <div>
                <p className="font-mono text-xs md:text-sm uppercase tracking-widest text-cyan-300">
                  [ testimonials ]
                </p>
                <h2 className="text-2xl md:text-3xl lg:text-5xl font-bold text-white mt-2 md:mt-4 leading-tight">
                  Discover what our clients have to say
                </h2>
              </div>
              
              <div className="text-right">
                <p className="text-6xl md:text-7xl lg:text-9xl font-thin text-white/90">
                  228+
                </p>
                <p className="text-base md:text-lg text-white/70 mt-1">
                  Happy clients
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;











