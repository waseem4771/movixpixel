



import React from 'react';

const AboutIntro = () => {
  return (
    <div className="bg-gray-900 text-white py-12 sm:py-20 md:py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* SECTION 1: Top Heading - Mobile Optimized */}
        <div className="mb-12 sm:mb-16 md:mb-24 text-left">
          <p className="text-xs sm:text-sm text-gray-400 mb-3 sm:mb-4">[ about ]</p>
          <h1 className="text-3xl xs:text-4xl sm:text-5xl lg:text-6xl font-bold leading-snug sm:leading-tight">
            Where creativity meets <br className="hidden xs:inline md:block" />
            strategy to build your <br className="hidden xs:inline md:block" />
            brand's future.
          </h1>
        </div>

        {/* SECTION 2: MOVIX text and paragraphs - Responsive Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-14 md:gap-16 items-center">
          
          {/* Left Column: Stylized MOVIX Text */}
          <div className="flex justify-center lg:justify-start -mt-4 sm:mt-0">
            <h2 className="text-7xl xs:text-8xl sm:text-9xl font-thin bg-gradient-to-r from-blue-400 via-purple-500 to-cyan-400 bg-clip-text text-transparent tracking-widest">
              MOVIX
            </h2>
          </div>

          {/* Right Column: Paragraphs */}
          <div className="flex flex-col space-y-5 sm:space-y-6 md:space-y-8 text-gray-300 text-sm sm:text-base md:text-lg">
            <p>
              A Group of Passionate Individuals with unique expertise and unmatched talent to bring your brand to the hype that it deserves.
            </p>
            <p>
              With a unique combination of creativity, analytics, aesthetics and strategy, we aim to set you apart from the rest of the crowd.
            </p>
            <p>
              Our story includes following big names whom we made reach the sky in no time. Our Results Speak For Itself
            </p>
          </div>

        </div>

      </div>
    </div>
  );
};

export default AboutIntro;