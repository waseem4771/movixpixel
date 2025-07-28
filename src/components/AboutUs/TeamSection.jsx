


// import React from 'react';

// // === Social Icons (SVG Components) ===
// const ShareIcon = () => ( <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"> <circle cx="18" cy="5" r="3"></circle> <circle cx="6" cy="12" r="3"></circle> <circle cx="18" cy="19" r="3"></circle> <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line> <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line> </svg> );
// const YouTubeIcon = () => ( <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current"> <path d="M10,15L15.19,12L10,9V15M21.56,7.17C21.69,7.64 21.78,8.27 21.84,9.07C21.91,9.87 21.94,10.56 21.94,11.16L22,12C22,14.19 21.84,15.8 21.56,16.83C21.31,17.73 20.73,18.31 19.83,18.56C19.36,18.69 18.73,18.78 17.93,18.84C17.13,18.91 16.44,18.94 15.84,18.94L15,19C12.81,19 11.2,18.84 10.17,18.56C9.27,18.31 8.69,17.73 8.44,16.83C8.31,16.36 8.22,15.73 8.16,14.93C8.09,14.13 8.06,13.44 8.06,12.84L8,12C8,9.81 8.16,8.2 8.44,7.17C8.69,6.27 9.27,5.69 10.17,5.44C11.13,5.19 12.5,5.06 15,5H15.84C16.44,5.06 17.13,5.09 17.93,5.16C18.73,5.22 19.36,5.31 19.83,5.44C20.73,5.69 21.31,6.27 21.56,7.17Z"></path> </svg> );
// const LinkedInIcon = () => ( <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current"> <path d="M19,3A2,2 0 0,1 21,5V19A2,2 0 0,1 19,21H5A2,2 0 0,1 3,19V5A2,2 0 0,1 5,3H19M18.5,18.5V13.2A3.26,3.26 0 0,0 15.24,9.94C14.39,9.94 13.4,10.43 13,11.1V10.13H10.13V18.5H13V13.57C13,12.8 13.47,12.24 14.17,12.24C14.87,12.24 15.43,12.8 15.43,13.57V18.5H18.5M6.88,8.56A1.68,1.68 0 0,0 8.56,6.88C8.56,6 8,5.43 7.21,5.43C6.42,5.43 5.85,6 5.85,6.88A1.68,1.68 0 0,0 6.88,8.56M8.27,18.5V10.13H5.5V18.5H8.27Z"></path> </svg> );
// const TwitterIcon = () => ( <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current"> <path d="M22.46,6C21.69,6.35 20.86,6.58 20,6.69C20.88,6.16 21.56,5.32 21.88,4.31C21.05,4.81 20.13,5.16 19.16,5.36C18.37,4.5 17.26,4 16,4C13.65,4 11.73,5.92 11.73,8.29C11.73,8.63 11.77,8.96 11.84,9.27C8.28,9.09 5.11,7.38 3,4.79C2.63,5.42 2.42,6.16 2.42,6.94C2.42,8.43 3.17,9.75 4.33,10.5C3.62,10.5 2.96,10.3 2.38,10C2.38,10 2.38,10 2.38,10.03C2.38,12.11 3.86,13.85 5.82,14.24C5.46,14.34 5.08,14.39 4.69,14.39C4.42,14.39 4.15,14.36 3.89,14.31C4.43,16 6,17.26 7.89,17.29C6.43,18.45 4.58,19.13 2.56,19.13C2.22,19.13 1.88,19.11 1.54,19.07C3.44,20.29 5.7,21 8.12,21C16,21 20.33,14.46 20.33,8.79C20.33,8.6 20.33,8.42 20.32,8.23C21.16,7.63 21.88,6.87 22.46,6Z"></path> </svg> );
// const FacebookIcon = () => ( <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current"> <path d="M12 2.04C6.5 2.04 2 6.53 2 12.06C2 17.06 5.66 21.21 10.44 21.96V14.96H7.9V12.06H10.44V9.85C10.44 7.32 11.93 5.96 14.22 5.96C15.31 5.96 16.45 6.15 16.45 6.15V8.62H15.19C13.95 8.62 13.56 9.39 13.56 10.18V12.06H16.34L15.89 14.96H13.56V21.96C18.34 21.21 22 17.06 22 12.06C22 6.53 17.5 2.04 12 2.04Z"></path> </svg> );

// // Team Member Card Component
// const TeamMemberCard = ({ member, className }) => {
//     // Custom clip-path value
//     const clipPathStyle = {
//       clipPath: 'polygon(0% 15%, 0 0, 15% 0%, 85% 0%, 100% 0, 100% 15%, 100% 100%, 31% 100%, 31% 91%, 13% 91%, 13% 100%, 0 100%)'
//     };

//     return (
//       <div className={`w-full max-w-[16rem] sm:max-w-[18rem] ${className}`}>
//         {/* Main card body with normal rounded corners */}
//         <div className="bg-[#1C1C1C] p-4 rounded-3xl">
//             <div className="relative mb-4">
              
//               {/* CHANGE 1: Image ko <a> tag se wrap kiya gaya hai taake click ho sake */}
//               <a href="#"> 
//                 <div style={clipPathStyle} className="rounded-2xl overflow-hidden">
//                   <img
//                       src={member.imageUrl}
//                       alt={member.name}
//                       className="w-full h-auto object-cover"
//                   />
//                 </div>
//               </a>

//               {/* Share Button with Hover Logic (Position thodi right kar di gayi hai) */}
//               <div className="absolute -bottom-2 left-9 group">
//                   <button className="w-10 h-10 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center text-white transition-colors z-10">
//                       <ShareIcon />
//                   </button>
//                   <div className="absolute bottom-full mb-3 left-1/2 -translate-x-1/2 w-14 p-3 flex flex-col items-center justify-center gap-4 bg-[#2a2a2a] rounded-full opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300 origin-bottom">
//                       <a href="#" className="hover:text-cyan-400"><YouTubeIcon /></a>
//                       <a href="#" className="hover:text-cyan-400"><LinkedInIcon /></a>
//                       <a href="#" className="hover:text-cyan-400"><TwitterIcon /></a>
//                       <a href="#" className="hover:text-cyan-400"><FacebookIcon /></a>
//                   </div>
//               </div>
//             </div>
//             <h3 className="text-xl font-bold text-white">{member.name}</h3>
//             {/* CHANGE 2: Yahan `mt-1` class add ki hai text ko thora neechay karne ke liye */}
//             <p className="text-gray-400 text-sm mt-1">{member.title}</p>
//         </div>
//       </div>
//     );
// };

// // Data for team members
// const teamData = [
//   {
//     name: 'Hashim Chaudhary',
//     title: '/ CEO Movix Pixel /',  
//     imageUrl: ' https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=800&h=1200&auto=format&fit=crop'
//   },
//   {
//     name: 'Ibrahim Shah',
//     title: '/ Co-Founder Movix Pixel /',
//     imageUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=1887&auto=format&fit=crop'
//   },
// ];


// function TeamSection() {
//   return (
//     <div className="relative w-full bg-[#111111] text-white overflow-hidden py-28 px-4 sm:px-8 md:px-16">
//       <div className="absolute bottom-0 left-0 right-0 h-2/3 bg-gradient-to-t from-teal-900/30 via-transparent to-transparent pointer-events-none"></div>
//       <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-12">
//         <div className="lg:col-span-2 flex flex-col justify-between">
//           <div>
//             <p className="text-gray-400 tracking-widest mb-4">[ team ]</p>
//             <h2 className="text-4xl md:text-5xl font-bold leading-tight">
//               Meet Our Team <br />
//               Behind Top-Tier <br />
//               Solutions with Solid <br />
//               Trust and <br />
//               Outstanding <br />
//               Results Always
//             </h2>
//           </div>
//           <div className="mt-16">
//             <h3 className="text-8xl font-light">
//               <span className="bg-gradient-to-r from-purple-500 to-blue-500 text-transparent bg-clip-text">
//                 +60
//               </span>
//             </h3>
//             <p className="font-semibold mt-2">Awesome team members</p>
//           </div>
//         </div>
//         <div className="lg:col-span-3 relative min-h-[600px] mt-10 lg:mt-0">
//           <TeamMemberCard 
//             member={teamData[0]} 
//             className="lg:absolute lg:top-0 lg:left-0 z-10"
//           />
//           <TeamMemberCard 
//             member={teamData[1]} 
//             className="mt-8 lg:mt-0 lg:absolute lg:top-24 lg:right-0"
//           />
//         </div>
//       </div>
//     </div>
//   );
// }

// export default TeamSection;











import React from 'react';

// === Social Icons (SVG Components) ===
const ShareIcon = () => ( <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"> <circle cx="18" cy="5" r="3"></circle> <circle cx="6" cy="12" r="3"></circle> <circle cx="18" cy="19" r="3"></circle> <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line> <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line> </svg> );
const YouTubeIcon = () => ( <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current"> <path d="M10,15L15.19,12L10,9V15M21.56,7.17C21.69,7.64 21.78,8.27 21.84,9.07C21.91,9.87 21.94,10.56 21.94,11.16L22,12C22,14.19 21.84,15.8 21.56,16.83C21.31,17.73 20.73,18.31 19.83,18.56C19.36,18.69 18.73,18.78 17.93,18.84C17.13,18.91 16.44,18.94 15.84,18.94L15,19C12.81,19 11.2,18.84 10.17,18.56C9.27,18.31 8.69,17.73 8.44,16.83C8.31,16.36 8.22,15.73 8.16,14.93C8.09,14.13 8.06,13.44 8.06,12.84L8,12C8,9.81 8.16,8.2 8.44,7.17C8.69,6.27 9.27,5.69 10.17,5.44C11.13,5.19 12.5,5.06 15,5H15.84C16.44,5.06 17.13,5.09 17.93,5.16C18.73,5.22 19.36,5.31 19.83,5.44C20.73,5.69 21.31,6.27 21.56,7.17Z"></path> </svg> );
const LinkedInIcon = () => ( <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current"> <path d="M19,3A2,2 0 0,1 21,5V19A2,2 0 0,1 19,21H5A2,2 0 0,1 3,19V5A2,2 0 0,1 5,3H19M18.5,18.5V13.2A3.26,3.26 0 0,0 15.24,9.94C14.39,9.94 13.4,10.43 13,11.1V10.13H10.13V18.5H13V13.57C13,12.8 13.47,12.24 14.17,12.24C14.87,12.24 15.43,12.8 15.43,13.57V18.5H18.5M6.88,8.56A1.68,1.68 0 0,0 8.56,6.88C8.56,6 8,5.43 7.21,5.43C6.42,5.43 5.85,6 5.85,6.88A1.68,1.68 0 0,0 6.88,8.56M8.27,18.5V10.13H5.5V18.5H8.27Z"></path> </svg> );
const TwitterIcon = () => ( <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current"> <path d="M22.46,6C21.69,6.35 20.86,6.58 20,6.69C20.88,6.16 21.56,5.32 21.88,4.31C21.05,4.81 20.13,5.16 19.16,5.36C18.37,4.5 17.26,4 16,4C13.65,4 11.73,5.92 11.73,8.29C11.73,8.63 11.77,8.96 11.84,9.27C8.28,9.09 5.11,7.38 3,4.79C2.63,5.42 2.42,6.16 2.42,6.94C2.42,8.43 3.17,9.75 4.33,10.5C3.62,10.5 2.96,10.3 2.38,10C2.38,10 2.38,10 2.38,10.03C2.38,12.11 3.86,13.85 5.82,14.24C5.46,14.34 5.08,14.39 4.69,14.39C4.42,14.39 4.15,14.36 3.89,14.31C4.43,16 6,17.26 7.89,17.29C6.43,18.45 4.58,19.13 2.56,19.13C2.22,19.13 1.88,19.11 1.54,19.07C3.44,20.29 5.7,21 8.12,21C16,21 20.33,14.46 20.33,8.79C20.33,8.6 20.33,8.42 20.32,8.23C21.16,7.63 21.88,6.87 22.46,6Z"></path> </svg> );
const FacebookIcon = () => ( <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current"> <path d="M12 2.04C6.5 2.04 2 6.53 2 12.06C2 17.06 5.66 21.21 10.44 21.96V14.96H7.9V12.06H10.44V9.85C10.44 7.32 11.93 5.96 14.22 5.96C15.31 5.96 16.45 6.15 16.45 6.15V8.62H15.19C13.95 8.62 13.56 9.39 13.56 10.18V12.06H16.34L15.89 14.96H13.56V21.96C18.34 21.21 22 17.06 22 12.06C22 6.53 17.5 2.04 12 2.04Z"></path> </svg> );

// Team Member Card Component
const TeamMemberCard = ({ member, className }) => {
    const clipPathStyle = {
      clipPath: 'polygon(0% 15%, 0 0, 15% 0%, 85% 0%, 100% 0, 100% 15%, 100% 100%, 31% 100%, 31% 91%, 13% 91%, 13% 100%, 0 100%)'
    };

    return (
      <div className={`w-full max-w-[16rem] sm:max-w-[18rem] ${className}`}>
        <div className="bg-[#1C1C1C] p-4 rounded-3xl">
            <div className="relative mb-4">
              <a href="#"> 
                <div style={clipPathStyle} className="rounded-2xl overflow-hidden">
                  <img
                      src={member.imageUrl}
                      alt={member.name}
                      className="w-full h-auto object-cover"
                  />
                </div>
              </a>
              <div className="absolute -bottom-2 left-9 group">
                  <button className="w-10 h-10 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center text-white transition-colors z-10">
                      <ShareIcon />
                  </button>
                  <div className="absolute bottom-full mb-3 left-1/2 -translate-x-1/2 w-14 p-3 flex flex-col items-center justify-center gap-4 bg-[#2a2a2a] rounded-full opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300 origin-bottom">
                      <a href="#" className="hover:text-cyan-400"><YouTubeIcon /></a>
                      <a href="#" className="hover:text-cyan-400"><LinkedInIcon /></a>
                      <a href="#" className="hover:text-cyan-400"><TwitterIcon /></a>
                      <a href="#" className="hover:text-cyan-400"><FacebookIcon /></a>
                  </div>
              </div>
            </div>
            <h3 className="text-xl font-bold text-white">{member.name}</h3>
            <p className="text-gray-400 text-sm mt-1">{member.title}</p>
        </div>
      </div>
    );
};

// Data for team members
const teamData = [
  {
    name: 'Hashim Chaudhary',
    title: '/ CEO Movix Pixel /',  
    imageUrl: ' https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=800&h=1200&auto=format&fit=crop'
  },
  {
    name: 'Ibrahim Shah',
    title: '/ Co-Founder Movix Pixel /',
    imageUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=1887&auto=format&fit=crop'
  },
];


function TeamSection() {
  return (
    <div className="relative w-full bg-[#111111] text-white overflow-hidden py-28 px-4 sm:px-8 md:px-16">
      <div className="absolute bottom-0 left-0 right-0 h-2/3 bg-gradient-to-t from-teal-900/30 via-transparent to-transparent pointer-events-none"></div>
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-12">
        
        {/* === Left Text Column === */}
        <div className="lg:col-span-2 flex flex-col justify-between text-center lg:text-left">
          <div>
            <p className="text-gray-400 tracking-widest mb-4">[ team ]</p>
            {/* CHANGE 2: Removed <br /> tags for natural text flow on all screens */}
            <h2 className="text-4xl md:text-5xl font-bold leading-tight">
              Meet Our Team Behind Top-Tier Solutions with Solid Trust and Outstanding Results Always
            </h2>
          </div>
          <div className="mt-16">
            <h3 className="text-8xl font-light">
              <span className="bg-gradient-to-r from-purple-500 to-blue-500 text-transparent bg-clip-text">
                +60
              </span>
            </h3>
            <p className="font-semibold mt-2">Awesome team members</p>
          </div>
        </div>
        
        {/* === Right Image Cards Column (RESPONSIVE CHANGES HERE) === */}
        {/* CHANGE 1: Added flex classes to center cards on mobile, and responsive classes for height and alignment */}
        <div className="lg:col-span-3 relative flex flex-col items-center lg:items-start lg:min-h-[600px] mt-10 lg:mt-0">
          <TeamMemberCard 
            member={teamData[0]} 
            className="lg:absolute lg:top-0 lg:left-0 z-10"
          />
          <TeamMemberCard 
            member={teamData[1]} 
            className="mt-8 lg:mt-0 lg:absolute lg:top-24 lg:right-0"
          />
        </div>
      </div>
    </div>
  );
}

export default TeamSection;















