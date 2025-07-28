


// import React from 'react';

// // === ICONS MEIN BEHTAREEN TABDEELI (START) ===
// // In teeno icons ke URLs ko naye aur behtar (high-quality transparent PNGs) se badal diya gaya hai.
// // Ab yeh bilkul saaf nazar aayenge.
// const servicesData = [
//   {
//     name: 'Unreal Engine',
//     // Naya, saaf (transparent) PNG link
//     iconUrl: ' https://img.icons8.com/color/480/tensorflow.png',
//   },
//   {
//     name: 'Davinci',
//     // Naya, saaf (transparent) PNG link
//     iconUrl: 'https://img.icons8.com/color/480/davinci-resolve.png',
//   },
//   {
//     name: 'Blender',
//     iconUrl: 'https://cdn.worldvectorlogo.com/logos/blender-2.svg',
//   },
//   {
//     name: 'After Effects',
//     iconUrl: 'https://upload.wikimedia.org/wikipedia/commons/c/cb/Adobe_After_Effects_CC_icon.svg',
//   },
//   {
//     name: 'Premiere Pro',
//     // Naya, saaf (transparent) PNG link
//     iconUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/40/Adobe_Premiere_Pro_CC_icon.svg/512px-Adobe_Premiere_Pro_CC_icon.svg.png',
//   },
//   {
//     name: 'Illustator', // Image ke mutabik spelling
//     iconUrl: 'https://upload.wikimedia.org/wikipedia/commons/f/fb/Adobe_Illustrator_CC_icon.svg',
//   },
// ];
// // === ICONS MEIN BEHTAREEN TABDEELI (END) ===

// const ServicesIntegration = () => {
//   return (
//     // Poore section ka background
//     <div className="bg-[#121212] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
//       {/* Dark rounded container jo poori width leta hai */}
//       <div className="bg-[#1C1C1C] rounded-3xl p-8 md:p-12 w-full">
//         {/* Main grid layout */}
//         <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
//           {/* Left Column: Text */}
//           <div className="lg:col-span-4">
//             <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight">
//               We work and integrate with<br />this services
//             </h2>
//           </div>

//           {/* Right Column: Icons Grid */}
//           <div className="lg:col-span-8">
//             <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-x-4 gap-y-8">
//               {/* Yahan hum array se har service ka data le kar usay display kar rahe hain */}
//               {servicesData.map((service) => (
//                 <div key={service.name} className="flex flex-col items-center text-center group">
//                   <img
//                     src={service.iconUrl}
//                     alt={`${service.name} logo`}
//                     className="h-14 w-14 object-contain transition-transform duration-300 group-hover:scale-110"
//                   />
//                   <p className="text-gray-400 text-sm mt-3">{service.name}</p>
//                 </div>
//               ))}
//             </div>
//           </div>

//         </div>
//       </div>
//     </div>
//   );
// };

// export default ServicesIntegration;






import React from 'react';

// Icons ke URLs
const servicesData = [
  {
    name: 'Unreal Engine',
    iconUrl: ' https://img.icons8.com/color/480/tensorflow.png',
  },
  {
    name: 'Davinci',
    iconUrl: 'https://img.icons8.com/color/480/davinci-resolve.png',
  },
  {
    name: 'Blender',
    iconUrl: 'https://cdn.worldvectorlogo.com/logos/blender-2.svg',
  },
  {
    name: 'After Effects',
    iconUrl: 'https://upload.wikimedia.org/wikipedia/commons/c/cb/Adobe_After_Effects_CC_icon.svg',
  },
  {
    name: 'Premiere Pro',
    iconUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/40/Adobe_Premiere_Pro_CC_icon.svg/512px-Adobe_Premiere_Pro_CC_icon.svg.png',
  },
  {
    name: 'Illustator', // Image ke mutabik spelling
    iconUrl: 'https://upload.wikimedia.org/wikipedia/commons/f/fb/Adobe_Illustrator_CC_icon.svg',
  },
];

const ServicesIntegration = () => {
  return (
    // Poore section ka background
    <div className="bg-[#121212] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      {/* Dark rounded container */}
      <div className="relative bg-[#1C1C1C] rounded-3xl p-8 md:p-12 w-full overflow-hidden">
        
        {/* Main content grid */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Text */}
          <div className="lg:col-span-4">
            <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight">
              We work and integrate with<br />this services
            </h2>
          </div>

          {/* Right Column: Icons Grid */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-x-4 gap-y-8">
              {servicesData.map((service) => (
                <div key={service.name} className="flex flex-col items-center text-center group">
                  <img
                    src={service.iconUrl}
                    alt={`${service.name} logo`}
                    className="h-14 w-14 object-contain transition-transform duration-300 group-hover:scale-110"
                  />
                  <p className="text-gray-400 text-sm mt-3">{service.name}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* === SVG SHAPE WALE DIV MEIN FINAL TABDEELI === */}
        {/*
          - Height ko 'h-14' kar diya gaya hai.
          - Position ko 'left-[18%]' kar diya gaya hai.
        */}
        <div className="absolute bottom-0 left-0 w-full h-14 hidden lg:block">
            <svg 
              viewBox="0 0 100 100" 
              preserveAspectRatio="none" 
              className="absolute bottom-0 left-[18%] w-1/4 h-full"
            >
              <path d="M0,100 C50,0 50,0 100,100" fill="#121212"></path>
            </svg>
        </div>
        {/* === TABDEELI END === */}

      </div>
    </div>
  );
};

export default ServicesIntegration;