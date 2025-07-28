import React from 'react';

function ScrollingText() {

  // Text jo scroll hoga. Aap isse badal sakte hain.
  const marqueeText = "Build Brands That Inspire • Create Experiences That Matter • Design Futures That Excite • ";

  // Animation ke liye CSS code.
  const animationStyles = `
    @keyframes scroll {
      0% { transform: translateX(0); }
      100% { transform: translateX(-100%); }
    }

    .animate-marquee {
      /* Animation speed ko 10s se 8s kar diya hai (mazeed tez) */
      animation: scroll 8s linear infinite;
    }
  `;

  return (
    // Mobile par choti padding (py-8), badi screens par zyada (md:py-12)
    <div className="w-full bg-[#212121] py-8 md:py-12 overflow-hidden">
      
      {/* Yeh style tag hamare custom animation ko inject karta hai */}
      <style>{animationStyles}</style>

      {/* Is div par humne custom class 'animate-marquee' lagayi hai */}
      <div className="flex whitespace-nowrap animate-marquee">
        
        {/* Text ko do baar render kiya hai taaki loop smooth lage */}
        {/* Text size mobile (15vw) aur desktop (md:10vw) ke liye responsive hai */}
        <h1 className="text-[15vw] md:text-[10vw] leading-none font-bold uppercase text-white pr-16">
          {marqueeText}
        </h1>
        <h1 className="text-[15vw] md:text-[10vw] leading-none font-bold uppercase text-white pr-16">
          {marqueeText}
        </h1>

      </div>
    </div>
  );
}

export default ScrollingText;