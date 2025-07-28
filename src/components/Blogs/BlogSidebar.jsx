


// import React from 'react';
// import SearchBar from './SearchBar/SearchBar';

// // Reusable Arrow Icon (North-East) for titles and buttons
// const ArrowIcon = () => (
//   <svg
//     width="16"
//     height="16"
//     viewBox="0 0 16 16"
//     fill="none"
//     xmlns="http://www.w3.org/2000/svg"
//     className="inline-block"
//   >
//     <path
//       d="M4.66602 11.3333L11.3327 4.66663M11.3327 4.66663H5.99935M11.3327 4.66663V10"
//       stroke="currentColor"
//       strokeWidth="1.5"
//       strokeLinecap="round"
//       strokeLinejoin="round"
//     />
//   </svg>
// );

// // New Arrow Icon (Right) for hover effect
// const RightArrowIcon = () => (
//   <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
//     <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
//   </svg>
// );

// // Reusable Search Icon
// const SearchIcon = () => (
//   <svg 
//     xmlns="http://www.w3.org/2000/svg" 
//     className="h-5 w-5" 
//     fill="none" 
//     viewBox="0 0 24 24" 
//     stroke="currentColor" 
//     strokeWidth={2}
//   >
//     <path 
//       strokeLinecap="round" 
//       strokeLinejoin="round" 
//       d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" 
//     />
//   </svg>
// );

// // Reusable Section Title with Gradient Underline
// const SectionTitle = ({ title }) => (
//   <div>
//     <div className="flex justify-between items-center">
//       <h3 className="text-lg sm:text-xl font-semibold text-gray-100">{title}</h3>
//       <ArrowIcon />
//     </div>
//     <div className="mt-2 h-[2px] w-full bg-gradient-to-r from-purple-500 to-blue-500"></div>
//   </div>
// );

// // Main Sidebar Component
// const BlogSidebar = () => {
//   const categories = [
//     'Network Integration',
//     'Deep learning solutions',
//     'Transfer learning',
//     'Model evaluation',
//     'Real-time prediction',
//   ];

//   return (
//     <div className="bg-gray-900 min-h-screen flex justify-center sm:justify-end p-4 sm:p-8">
//       <aside className="w-full sm:max-w-sm text-gray-300 flex flex-col space-y-6 sm:space-y-10">
        
//         {/* 1. Search Bar */}
//         <SearchBar/>

//         {/* 2. Categories Card */}
//         <div className="bg-gray-800 p-4 sm:p-6 rounded-2xl">
//           <ul className="space-y-3 sm:space-y-4">
//             {categories.map((category) => (
//               <li key={category}>
//                 <a 
//                   href="/networkintegration"
//                   className="group flex justify-between items-center hover:text-white transition-colors cursor-pointer text-sm sm:text-base"
//                 >
//                   <span>{category}</span>
//                   <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
//                     <RightArrowIcon />
//                   </span>
//                 </a>
//               </li>
//             ))}
//           </ul>
//         </div>

//         {/* 3. Recent Posts, Archive, Tags Section */}
//         <div className="space-y-6 sm:space-y-8">
//           <SectionTitle title="Recent Posts" />
//           <div>
//             <SectionTitle title="Archive" />
//             <p className="mt-2 sm:mt-4 text-gray-500 text-sm sm:text-base">No archives to show.</p>
//           </div>
//           <SectionTitle title="Tags" />
//         </div>

//         {/* 4. AI Strategy Card */}   
//         <div className="relative rounded-2xl overflow-hidden h-64 sm:h-80">
//           <img 
//             src="/images/Hero/mhero6.jpg"
//             alt="AI Strategy"
//             className="absolute inset-0 w-full h-full object-cover"
//           />
//           <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-purple-900/40 to-blue-500/20"></div>
//           <div className="relative z-10 p-4 sm:p-6 flex flex-col justify-end h-full text-white">
//             <h3 className="text-xl sm:text-2xl font-bold">AI Strategy and Consulting</h3>
//             <p className="mt-1 text-gray-200 text-sm sm:text-base">Provide expert guidance on developing an AI strategy</p>
//           </div>
//         </div>

//         {/* 5. Get a Quote Button */}
//         <div>
//           <div className="p-[2px] rounded-xl bg-gradient-to-r from-purple-500 to-blue-500">
//             <button className="w-full bg-gray-800 hover:bg-gray-700 text-white font-semibold py-2 sm:py-3 px-4 sm:px-6 rounded-lg transition-colors duration-200 text-sm sm:text-base">
//               Get a Quote <ArrowIcon />
//             </button>
//           </div>
//         </div>
        
//         {/* 6. Final Divider */}
//         <hr className="border-gray-700" />

//       </aside>
//     </div>
//   );
// };

// export default BlogSidebar;
















import React from 'react';
import { Link } from 'react-router-dom';
import SearchBar from './SearchBar/SearchBar';

// Reusable Arrow Icon (North-East) for titles and buttons
const ArrowIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="inline-block"
  >
    <path
      d="M4.66602 11.3333L11.3327 4.66663M11.3327 4.66663H5.99935M11.3327 4.66663V10"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// New Arrow Icon (Right) for hover effect
const RightArrowIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
  </svg>
);

// Reusable Search Icon
const SearchIcon = () => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    className="h-5 w-5" 
    fill="none" 
    viewBox="0 0 24 24" 
    stroke="currentColor" 
    strokeWidth={2}
  >
    <path 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" 
    />
  </svg>
);

// Reusable Section Title with Gradient Underline
const SectionTitle = ({ title }) => (
  <div>
    <div className="flex justify-between items-center">
      <h3 className="text-lg sm:text-xl font-semibold text-gray-100">{title}</h3>
      <ArrowIcon />
    </div>
    <div className="mt-2 h-[2px] w-full bg-gradient-to-r from-purple-500 to-blue-500"></div>
  </div>
);

// Main Sidebar Component
const BlogSidebar = () => {
  const categories = [
    'Network Integration',
    'Deep learning solutions',
    'Transfer learning',
    'Model evaluation',
    'Real-time prediction',
  ];

  return (
    <div className="bg-gray-900 min-h-screen flex justify-center sm:justify-end p-4 sm:p-8">
      <aside className="w-full sm:max-w-sm text-gray-300 flex flex-col space-y-6 sm:space-y-10">
        
        {/* 1. Search Bar */}
        <SearchBar/>

        {/* 2. Categories Card - Updated with dynamic links */}
        <div className="bg-gray-800 p-4 sm:p-6 rounded-2xl">
          <ul className="space-y-3 sm:space-y-4">
            {categories.map((category) => (
              <li key={category}>
                <Link 
                  to={`/networkintegration?service=${encodeURIComponent(category)}`}
                  className="group flex justify-between items-center hover:text-white transition-colors cursor-pointer text-sm sm:text-base"
                >
                  <span>{category}</span>
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <RightArrowIcon />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* 3. Recent Posts, Archive, Tags Section */}
        <div className="space-y-6 sm:space-y-8">
          <SectionTitle title="Recent Posts" />
          <div>
            <SectionTitle title="Archive" />
            <p className="mt-2 sm:mt-4 text-gray-500 text-sm sm:text-base">No archives to show.</p>
          </div>
          <SectionTitle title="Tags" />
        </div>

        {/* 4. AI Strategy Card */}   
        <div className="relative rounded-2xl overflow-hidden h-64 sm:h-80">
          <img 
            src="/images/Hero/mhero6.jpg"
            alt="AI Strategy"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-purple-900/40 to-blue-500/20"></div>
          <div className="relative z-10 p-4 sm:p-6 flex flex-col justify-end h-full text-white">
            <h3 className="text-xl sm:text-2xl font-bold">AI Strategy and Consulting</h3>
            <p className="mt-1 text-gray-200 text-sm sm:text-base">Provide expert guidance on developing an AI strategy</p>
          </div>
        </div>

        {/* 5. Get a Quote Button */}
        <div>
          <div className="p-[2px] rounded-xl bg-gradient-to-r from-purple-500 to-blue-500">
            <button className="w-full bg-gray-800 hover:bg-gray-700 text-white font-semibold py-2 sm:py-3 px-4 sm:px-6 rounded-lg transition-colors duration-200 text-sm sm:text-base">
              Get a Quote <ArrowIcon />
            </button>
          </div>
        </div>
        
        {/* 6. Final Divider */}
        <hr className="border-gray-700" />

      </aside>
    </div>
  );
};

export default BlogSidebar;









