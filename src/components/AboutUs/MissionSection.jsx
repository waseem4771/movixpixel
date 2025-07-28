// import React from 'react';

// // Chota sa Play Icon component (SVG)
// const PlayIcon = () => (
//   <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
//     <path d="M8 5V19L19 12L8 5Z" fill="currentColor"/>
//   </svg>
// );

// // Peeche wala halka sa logo (Placeholder SVG)
// const FaintLogo = () => (
//     <svg width="150" height="150" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className="absolute -bottom-8 -right-8 text-white/5">
//         <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" fill="currentColor"/>
//     </svg>
// );


// function MissionSection() {
    
//   // Right card ke dotted grid ke liye inline style
//   const dottedGridStyle = {
//     backgroundImage: 'radial-gradient(white 0.5px, transparent 0.5px)',
//     backgroundSize: '15px 15px',
//   };

//   return (
//     // Main container
//     <div className="w-full bg-[#111111] text-white py-12 px-4 sm:px-8 md:px-16">
//       <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
        
//         {/* === Left Card: Mission Text === */}
//         <div className="bg-[#1C1C1C] rounded-3xl p-8 md:p-12 flex flex-col justify-between relative overflow-hidden">
//           <div>
//             <h2 className="text-5xl md:text-6xl font-semibold mb-8">Mission</h2>
//             <div className="space-y-6 text-gray-300 leading-relaxed">
//               <p>
//                 Our mission is to help ambitious businesses and passionate individuals bring their ideas to life in the digital world. We craft websites that don't just look beautiful but work beautifully too. Through innovative design, smart development, and striking visual content, we aim to expand your reach, tell your unique story, and build strong connections with your audience.
//               </p>
//               <p>
//                 We believe every brand deserves to stand out and grow with confidence and we're here to make that happen with creativity, dedication, and solutions that make a real difference.
//               </p>
//             </div>
//           </div>
//           <FaintLogo />
//         </div>

//         {/* === Right Card: Visuals & Stats === */}
//         <div className="bg-black rounded-3xl relative overflow-hidden min-h-[550px] p-8 md:p-12 flex flex-col justify-between">
          
//           {/* Background Image */}
//           <img 
//             src="https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?q=80&w=1887&auto=format&fit=crop" 
//             alt="Abstract purple and blue background" 
//             className="absolute inset-0 w-full h-full object-cover opacity-40"
//           />
          
//           {/* Dotted Grid Overlay */}
//           <div style={dottedGridStyle} className="absolute inset-0 opacity-30"></div>

//           {/* Vertical Text "316+" */}
//           <div className="absolute top-12 right-6 md:right-10 flex items-start">
//             <div className="[writing-mode:vertical-rl] text-8xl md:text-9xl font-bold text-white/80 tracking-[-0.1em]">
//               316+
//             </div>
//             <p className="absolute -left-16 top-1/3 text-sm text-gray-400 -rotate-90 whitespace-nowrap">Created projects</p>
//           </div>

//           {/* Main Heading Text */}
//           <div className="relative z-10 mt-auto">
//             <h3 className="text-4xl md:text-5xl font-semibold leading-tight">
//               Unlock Your <br />
//               Business Potential <br />
//               with Expert Services
//             </h3>
//           </div>
          
//           {/* Watch Video Button */}
//           <div className="relative z-10 mt-6 self-start">
//              <button className="bg-zinc-800/50 backdrop-blur-sm border border-white/20 text-white py-3 px-5 rounded-full flex items-center gap-3 hover:bg-zinc-700/70 transition-colors">
//                 <PlayIcon />
//                 Watch video
//              </button>
//           </div>

//         </div>
//       </div>
//     </div>
//   );
// }

// export default MissionSection;











import React from 'react';

// Play Icon component (SVG)
const PlayIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-5 h-5">
        <circle cx="12" cy="12" r="11" stroke="currentColor" strokeOpacity="0.5" strokeWidth="1.5"/>
        <path d="M9.5 15.5V8.5L16.5 12L9.5 15.5Z" fill="currentColor"/>
    </svg>
);

// Background logo (Placeholder SVG)
const FaintLogo = () => (
    <svg width="150" height="150" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className="absolute -bottom-8 -right-8 text-white/5">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" fill="currentColor"/>
    </svg>
);

function MissionSection() {
    
  // Right card dotted grid style
  const dottedGridStyle = {
    backgroundImage: 'radial-gradient(white 0.5px, transparent 0.5px)',
    backgroundSize: '15px 15px',
  };

  // Bottom curved shape style
  const curvyShapeStyle = {
    backgroundImage: 'radial-gradient(ellipse at center bottom, #083344 0%, transparent 70%)'
  };

  return (
    // Main container
    <div className="w-full bg-[#111111] text-white pt-12 pb-24 px-4 sm:px-8 md:px-16 relative overflow-hidden">
      
      {/* Card Grid - now single column on mobile */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-6 md:gap-8 relative z-10">
        
        {/* Left Card: Mission Text */}
        <div className="bg-[#1C1C1C] rounded-3xl p-6 sm:p-8 md:p-12 flex flex-col justify-between relative overflow-hidden min-h-[400px] sm:min-h-[500px] md:min-h-[600px] lg:min-h-[650px] lg:col-span-2">
          <div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-semibold mb-6 sm:mb-8">Mission</h2>
            <div className="space-y-4 sm:space-y-6 text-gray-300 leading-relaxed text-sm sm:text-base">
              <p>
                Our mission is to help ambitious businesses and passionate individuals bring their ideas to life in the digital world. We craft websites that don't just look beautiful but work beautifully too. Through innovative design, smart development, and striking visual content, we aim to expand your reach, tell your unique story, and build strong connections with your audience.
              </p>
              <p>
                We believe every brand deserves to stand out and grow with confidence and we're here to make that happen with creativity, dedication, and solutions that make a real difference.
              </p>
            </div>
          </div>
          <FaintLogo />
        </div>

        {/* Wrapper for Right Card and Button */}
        <div className="relative min-h-[400px] sm:min-h-[500px] md:min-h-[600px] lg:min-h-[650px] lg:col-span-3">
          
          {/* Clipped Card - simplified clip-path for mobile */}
          <div className="bg-black relative h-full 
            rounded-3xl lg:rounded-none 
            lg:[clip-path:polygon(0%_15%,_0_0,_15%_0%,_85%_0%,_100%_0,_100%_15%,_100%_91%,_74%_91%,_74%_100%,_15%_100%,_0_100%,_0%_85%)]">
            <div className="p-6 sm:p-8 md:p-12 h-full flex flex-col justify-between">
              <img 
                src="/images/AboutUs/about3.jpg" 
                alt="Abstract purple and blue background" 
                className="absolute inset-0 w-full h-full object-cover rounded-3xl lg:rounded-none"
              />
              <div style={dottedGridStyle} className="absolute inset-0 opacity-30 rounded-3xl lg:rounded-none"></div>
              <div className="absolute top-8 sm:top-12 right-4 sm:right-6 md:right-10 flex items-start">
                <div className="[writing-mode:vertical-rl] text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold text-white/80 tracking-[-0.1em]">316+</div>
                <p className="absolute -left-12 sm:-left-16 top-1/3 text-xs sm:text-sm text-gray-400 -rotate-90 whitespace-nowrap">Created projects</p>
              </div>
              <div className="relative z-10 mt-auto">
                <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight">
                  Unlock Your <br />
                  Business Potential <br />
                  with Expert Services
                </h3>
              </div>
            </div>
          </div>

          {/* Watch Video Button - repositioned for mobile */}
          <div className="absolute z-20 bottom-4 right-4 sm:bottom-6 sm:right-6 lg:bottom-0 lg:right-0">
             <button className="bg-zinc-800/50 backdrop-blur-sm border border-white/20 text-white py-2 px-4 sm:py-3 sm:px-5 rounded-full flex items-center gap-2 sm:gap-3 hover:bg-zinc-700/70 transition-colors text-sm sm:text-base">
                <PlayIcon />
                Watch video
             </button>
          </div>
        </div>
      </div>

      {/* Bottom Curved Shape - adjusted for mobile */}
      <div 
        style={curvyShapeStyle}
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[200%] h-[150px] sm:h-[200px] md:h-[250px] lg:h-[300px] z-0"
      ></div>
    </div>
  );
}

export default MissionSection;