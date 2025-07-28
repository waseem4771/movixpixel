

// import React from 'react';

// const partnersData = [
//   { name: 'Ezitech Institute', logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/1/19/Spotify_logo_without_text.svg'},
//   { name: 'Move It', logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg' },
//   { name: 'Al Hateem International', logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg' },
//   { name: 'SEF', logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg' },
//   { name: 'WePower Solar', logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/5/59/SAP_2011_logo.svg' },
//   { name: 'Amal Desserts', logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/5/50/Oracle_logo.svg' },
// ];

// const PartnersSection = () => {
//   return (
//     <div className="relative bg-[#121212] text-white py-12 px-4 sm:py-16 md:py-20 overflow-hidden">
//       {/* Glow Effect */}
//       <div className="absolute inset-0 pointer-events-none" 
//            style={{
//              backgroundImage: 'radial-gradient(circle at 50% 100%, rgba(45, 85, 255, 0.15) 0%, rgba(18,18,18,0) 50%)'
//            }}></div>

//       <div className="relative z-10 max-w-7xl mx-auto">
//         {/* Heading Section */}
//         <div className="text-left mb-10 md:mb-14">
//           <p className="text-xs sm:text-sm text-gray-400 tracking-widest mb-2 md:mb-3">[ partners ]</p>
//           <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-snug md:leading-tight">
//             Our trusted collaborators<br className="hidden sm:block"/>in progress and success
//           </h2>
//         </div>

//         {/* Logos Grid - Fully Responsive */}
//         <div className="w-full">
//           <div className="grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-3 md:grid-cols-6 gap-4 sm:gap-5 md:gap-6">
//             {partnersData.map((partner) => (
//               <div 
//                 key={partner.name}
//                 className="flex items-center justify-center p-2 sm:p-3"
//               >
//                 <div className="relative w-full h-auto aspect-[3/2]">
//                   <img
//                     src={partner.logoUrl}
//                     alt={partner.name}
//                     className="w-full h-full object-contain object-center opacity-70 hover:opacity-100 grayscale hover:grayscale-0 transition-all duration-300"
//                     loading="lazy"
//                     onError={(e) => {
//                       e.target.onerror = null;
//                       e.target.src = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTI0IDI0SDBWMGgyNHYyNHoiIGZpbGw9Im5vbmUiLz48L3N2Zz4=";
//                     }}
//                   />
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default PartnersSection;









// import React from 'react';

// const partnersData = [
//   { name: 'Ezitech Institute', logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/1/19/Spotify_logo_without_text.svg'},
//   { name: 'Move It', logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg' },
//   { name: 'Al Hateem International', logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg' },
//   { name: 'SEF', logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg' },
//   { name: 'WePower Solar', logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/5/59/SAP_2011_logo.svg' },
//   { name: 'Amal Desserts', logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/5/50/Oracle_logo.svg' },
// ];

// const PartnersSection = () => {
//   return (
//     <div className="relative bg-[#121212] text-white py-12 px-4 sm:py-16 md:py-20 overflow-hidden">
//       {/* Glow Effect */}
//       <div className="absolute inset-0 pointer-events-none" 
//            style={{
//              backgroundImage: 'radial-gradient(circle at 50% 100%, rgba(45, 85, 255, 0.15) 0%, rgba(18,18,18,0) 50%)'
//            }}></div>

//       <div className="relative z-10 max-w-7xl mx-auto">
//         {/* Heading Section - UPDATED with 4 lines */}
//         <div className="text-left mb-10 md:mb-14">
//           <p className="text-xs sm:text-sm text-gray-400 tracking-widest mb-2 md:mb-3">[ partners ]</p>
//           <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-snug md:leading-tight">
//             Discover <span className="text-cyan-400">Top-Tier Solutions</span> <br />
//             <span className="text-cyan-400">Here </span>with Solid Trust<br />
//               and Outstanding Results<br />
//             <span className="text-cyan-400">That Always </span> <span className="text-cyan-400"> Deliver.</span>
//           </h2>
//         </div>

//         {/* Logos Grid - Fully Responsive */}
//         <div className="w-full">
//           <div className="grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-3 md:grid-cols-6 gap-4 sm:gap-5 md:gap-6">
//             {partnersData.map((partner) => (
//               <div 
//                 key={partner.name}
//                 className="flex items-center justify-center p-2 sm:p-3"
//               >
//                 <div className="relative w-full h-auto aspect-[3/2]">
//                   <img
//                     src={partner.logoUrl}
//                     alt={partner.name}
//                     className="w-full h-full object-contain object-center opacity-70 hover:opacity-100 grayscale hover:grayscale-0 transition-all duration-300"
//                     loading="lazy"
//                     onError={(e) => {
//                       e.target.onerror = null;
//                       e.target.src = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTI0IDI0SDBWMGgyNHYyNHoiIGZpbGw9Im5vbmUiLz48L3N2Zz4=";
//                     }}
//                   />
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default PartnersSection;











import React from 'react';

const partnersData = [
  { name: 'Ezitech Institute', logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/1/19/Spotify_logo_without_text.svg'},
  { name: 'Move It', logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg' },
  { name: 'Al Hateem International', logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg' },
  { name: 'SEF', logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg' },
  { name: 'WePower Solar', logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/5/59/SAP_2011_logo.svg' },
  { name: 'Amal Desserts', logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/5/50/Oracle_logo.svg' },
];

const PartnersSection = () => {
  return (
    <div className="relative bg-[#121212] text-white py-12 px-4 sm:py-16 md:py-20 overflow-hidden">
      {/* Glow Effect */}
      <div className="absolute inset-0 pointer-events-none" 
           style={{
             backgroundImage: 'radial-gradient(circle at 50% 100%, rgba(45, 85, 255, 0.15) 0%, rgba(18,18,18,0) 50%)'
           }}></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Heading Section - Now fully responsive */}
        <div className="text-left mb-8 sm:mb-10 md:mb-14">
          <p className="text-xs sm:text-sm text-gray-400 tracking-widest mb-2 md:mb-3">[ partners ]</p>
          <h2 className="text-xl xs:text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight sm:leading-snug md:leading-tight">
            <span className="block">
              Discover <span className="text-cyan-400">Top-Tier Solutions</span>
            </span>
            <span className="block">
              <span className="text-cyan-400">Here</span> with Solid Trust
            </span>
            <span className="block">
              and Outstanding Results
            </span>
            <span className="block">
              <span className="text-cyan-400">That Always</span>{' '}
              <span className="text-cyan-400">Deliver.</span>
            </span>
          </h2>
        </div>

        {/* Logos Grid - Fully Responsive */}
        <div className="w-full">
          <div className="grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-3 md:grid-cols-6 gap-4 sm:gap-5 md:gap-6">
            {partnersData.map((partner) => (
              <div 
                key={partner.name}
                className="flex items-center justify-center p-2 sm:p-3"
              >
                <div className="relative w-full h-auto aspect-[3/2]">
                  <img
                    src={partner.logoUrl}
                    alt={partner.name}
                    className="w-full h-full object-contain object-center opacity-70 hover:opacity-100 grayscale hover:grayscale-0 transition-all duration-300"
                    loading="lazy"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTI0IDI0SDBWMGgyNHYyNHoiIGZpbGw9Im5vbmUiLz48L3N2Zz4=";
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PartnersSection;