// import React from 'react';

// const ScrollingBanner = () => {
//   const text = "Telling your brand story, expanding your reach with expertise.";

//   return (
//     <div className="relative flex w-full overflow-hidden bg-gradient-to-r from-[#2a3a3a] to-[#1c1c1c] py-12 -rotate-2">
//       {/* Humne div ko -rotate-2 class di hai taake poora banner tircha ho jaye */}
//       <div className="flex whitespace-nowrap animate-marquee">
//         {/* Text ko seamless banane ke liye 2 baar repeat kiya hai */}
//         <span className="mx-12 text-5xl font-semibold text-white md:text-7xl">
//           {text}
//         </span>
//         <span className="mx-12 text-5xl font-semibold text-white md:text-7xl">
//           {text}
//         </span>
//       </div>
//     </div>
//   );
// };

// export default ScrollingBanner;





import React from 'react';

const ScrollingBanner = () => {
  // Change 1: Text ko wapas aek baar likha hai, kyunki repetition code khud handle kar raha hai.
  const text = "Telling your brand story, expanding your reach with expertise.";

  const bannerContainerStyle = {
    position: 'relative',
    display: 'flex',
    width: '100%',
    overflow: 'hidden',
    background: 'linear-gradient(to right, #87CEEB, #3B82F6)',
    paddingTop: '1.5rem',
    paddingBottom: '1.5rem',
    transform: 'rotate(-2deg)',
    fontSize: '2.25rem',
    fontWeight: '600',
    color: 'white',
  };

  const marqueeContainerStyle = {
    display: 'flex',
    whiteSpace: 'nowrap',
  };
  
  // Change 2: Margin hata kar sirf paddingRight laga diya hai taake gap na aaye.
  // Is se har text ke baad thori si space aayegi aur animation seamless hoga.
  const textSpanStyle = {
      paddingRight: '3rem', // aap is value ko kam ya zyada kar sakte hain
  };

  return (
    <>
      <style>
        {`
          @keyframes marquee {
            0%   { transform: translateX(0%); }
            100% { transform: translateX(-100%); }
          }
          .animate-marquee-inline {
            /* Animation speed ko control karne ke liye aap yahan time (40s) change kar sakte hain */
            animation: marquee 40s linear infinite;
          }
        `}
      </style>

      <div style={bannerContainerStyle}>
        <div style={marqueeContainerStyle} className="animate-marquee-inline">
          {/* 
            Ab text ke beech mein koi extra gap nahi hoga.
            Seamless loop ke liye hum text ko 4 baar repeat kar rahe hain taake lambi screen par bhi gap na aaye.
          */}
          <span style={textSpanStyle}>{text}</span>
          <span style={textSpanStyle}>{text}</span>
          <span style={textSpanStyle}>{text}</span>
          <span style={textSpanStyle}>{text}</span>
        </div>
      </div>
    </>
  );
};

export default ScrollingBanner;