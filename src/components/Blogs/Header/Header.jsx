// import React from 'react';

// // === Icon Components ===
// // Yeh saare chotay chotay icons hain jo design mein istemal hue hain.
// // Inko alag banana se code saaf rehta hai.

// const GridIcon = () => (
//   <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
//     <path strokeLinecap="round" strokeLinejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
//   </svg>
// );

// const SearchIcon = () => (
//   <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
//     <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
//   </svg>
// );

// const DropdownArrow = () => (
//     <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
//         <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
//     </svg>
// );

// // Social Icons
// const FacebookIcon = () => ( <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" /></svg> );
// const XIcon = () => ( <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616v.065c0 2.296 1.634 4.208 3.791 4.649-.69.188-1.452.23-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" /></svg> );
// const LinkedInIcon = () => ( <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M4.98 3.5c0 1.381-1.11 2.5-2.48 2.5s-2.48-1.119-2.48-2.5c0-1.38 1.11-2.5 2.48-2.5s2.48 1.12 2.48 2.5zm.02 4.5h-5v16h5v-16zm7.982 0h-4.968v16h4.969v-8.399c0-4.405 6.025-4.167 6.025 0v8.399h4.988v-10.131c0-7.88-8.922-7.594-11.018-3.714v-2.155z" /></svg> );
// const YouTubeIcon = () => ( <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z" /></svg> );


// // Main Header Component
// const Header = () => {
    
//     const navLinks = [
//         { name: 'HOME', href: '#', hasDropdown: true },
//         { name: 'PAGES', href: '#', hasDropdown: true },
//         { name: 'SERVICES', href: '#', hasDropdown: true },
//         { name: 'SHOP', href: '#', hasDropdown: true },
//         { name: 'BLOG', href: '#', hasDropdown: true },
//         { name: 'CONTACTS', href: '#', hasDropdown: false },
//     ];

//     return (
//         <div className="bg-[#101010] text-white font-sans antialiased p-4">
            
//             {/* Top Bar */}
//             <div className="max-w-7xl mx-auto px-4 py-2">
//                 <div className="flex justify-between items-center text-xs text-gray-400">
//                     {/* Left: Contact Info */}
//                     <div className="flex items-center gap-x-6">
//                         <p>Call us: <span className="font-semibold text-gray-200">+1 800 529 10 37</span></p>
//                         <p>Email: <span className="font-semibold text-gray-200">aiero@mail.co</span></p>
//                     </div>
//                     {/* Right: Social Links */}
//                     <div className="flex items-center gap-x-4">
//                         <p>Follow us:</p>
//                         <div className="flex items-center gap-x-3">
//                             <a href="#" className="hover:text-white transition-colors"><FacebookIcon /></a>
//                             <a href="#" className="hover:text-white transition-colors"><XIcon /></a>
//                             <a href="#" className="hover:text-white transition-colors"><LinkedInIcon /></a>
//                             <a href="#" className="hover:text-white transition-colors"><YouTubeIcon /></a>
//                         </div>
//                     </div>
//                 </div>
//             </div>

//             {/* Main Navigation Bar */}
//             <div className="max-w-7xl mx-auto mt-2">
//                 <div className="relative rounded-3xl p-4 bg-gray-900/50 backdrop-blur-sm border border-gray-700/50">
//                     <div 
//                         className="absolute inset-0 rounded-3xl -z-10"
//                         style={{ background: 'linear-gradient(90deg, rgba(20, 106, 115, 0.2), rgba(30, 26, 48, 0.6))' }}
//                     />
//                     <div className="flex justify-between items-center">
//                         {/* Left: Grid Icon & Logo */}
//                         <div className="flex items-center gap-x-4">
//                             <button className="p-2 hover:text-cyan-400 transition-colors">
//                                 <GridIcon />
//                             </button>
//                             <span className="text-3xl font-bold tracking-widest">AIERO</span>
//                         </div>

//                         {/* Middle: Navigation Links */}
//                         <nav>
//                             <ul className="flex items-center gap-x-8">
//                                 {navLinks.map((link) => (
//                                     <li key={link.name}>
//                                         <a href={link.href} className="flex items-center gap-x-1.5 text-sm font-semibold tracking-wider text-gray-300 hover:text-white transition-colors">
//                                             {link.name}
//                                             {link.hasDropdown && <DropdownArrow />}
//                                         </a>
//                                     </li>
//                                 ))}
//                             </ul>
//                         </nav>

//                         {/* Right: Search & Get in Touch Button */}
//                         <div className="flex items-center gap-x-6">
//                             <button className="hover:text-cyan-400 transition-colors">
//                                 <SearchIcon />
//                             </button>
//                             <a 
//                                 href="#"
//                                 className="px-6 py-2.5 border-2 border-cyan-400 rounded-full text-sm font-bold text-cyan-400 hover:bg-cyan-400 hover:text-black transition-all duration-300"
//                             >
//                                 Get in Touch
//                             </a>
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default Header;














import React, { useState } from 'react';

// === Icon Components ===
// Yeh saare chotay chotay icons hain jo design mein istemal hue hain.
// Inko alag banana se code saaf rehta hai.

const GridIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
  </svg>
);

const SearchIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
  </svg>
);

const MenuIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
  </svg>
);

const CloseIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  </svg>
);

const DropdownArrow = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    </svg>
);

// Social Icons
const FacebookIcon = () => ( <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" /></svg> );
const XIcon = () => ( <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616v.065c0 2.296 1.634 4.208 3.791 4.649-.69.188-1.452.23-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" /></svg> );
const LinkedInIcon = () => ( <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M4.98 3.5c0 1.381-1.11 2.5-2.48 2.5s-2.48-1.119-2.48-2.5c0-1.38 1.11-2.5 2.48-2.5s2.48 1.12 2.48 2.5zm.02 4.5h-5v16h5v-16zm7.982 0h-4.968v16h4.969v-8.399c0-4.405 6.025-4.167 6.025 0v8.399h4.988v-10.131c0-7.88-8.922-7.594-11.018-3.714v-2.155z" /></svg> );
const YouTubeIcon = () => ( <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z" /></svg> );


// Main Header Component
const Header = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    
    const navLinks = [
        { name: 'HOME', href: '#', hasDropdown: true },
        { name: 'PAGES', href: '#', hasDropdown: true },
        { name: 'SERVICES', href: '#', hasDropdown: true },
        { name: 'SHOP', href: '#', hasDropdown: true },
        { name: 'BLOG', href: '#', hasDropdown: true },
        { name: 'CONTACTS', href: '#', hasDropdown: false },
    ];

    return (
        <div className="bg-[#101010] text-white font-sans antialiased p-4">
            
            {/* Top Bar - Hidden on mobile */}
            <div className="max-w-7xl mx-auto px-4 py-2 hidden md:block">
                <div className="flex justify-between items-center text-xs text-gray-400">
                    {/* Left: Contact Info */}
                    <div className="flex items-center gap-x-6">
                        <p>Call us: <span className="font-semibold text-gray-200">+1 800 529 10 37</span></p>
                        <p>Email: <span className="font-semibold text-gray-200">aiero@mail.co</span></p>
                    </div>
                    {/* Right: Social Links */}
                    <div className="flex items-center gap-x-4">
                        <p>Follow us:</p>
                        <div className="flex items-center gap-x-3">
                            <a href="#" className="hover:text-white transition-colors"><FacebookIcon /></a>
                            <a href="#" className="hover:text-white transition-colors"><XIcon /></a>
                            <a href="#" className="hover:text-white transition-colors"><LinkedInIcon /></a>
                            <a href="#" className="hover:text-white transition-colors"><YouTubeIcon /></a>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Navigation Bar */}
            <div className="max-w-7xl mx-auto mt-2">
                <div className="relative rounded-3xl p-4 bg-gray-900/50 backdrop-blur-sm border border-gray-700/50">
                    <div 
                        className="absolute inset-0 rounded-3xl -z-10"
                        style={{ background: 'linear-gradient(90deg, rgba(20, 106, 115, 0.2), rgba(30, 26, 48, 0.6))' }}
                    />
                    <div className="flex justify-between items-center">
                        {/* Left: Grid Icon & Logo */}
                        <div className="flex items-center gap-x-4">
                            <button className="p-2 hover:text-cyan-400 transition-colors">
                                <GridIcon />
                            </button>
                            <span className="text-3xl font-bold tracking-widest">AIERO</span>
                        </div>

                        {/* Middle: Navigation Links - Hidden on mobile */}
                        <nav className="hidden md:block">
                            <ul className="flex items-center gap-x-8">
                                {navLinks.map((link) => (
                                    <li key={link.name}>
                                        <a href={link.href} className="flex items-center gap-x-1.5 text-sm font-semibold tracking-wider text-gray-300 hover:text-white transition-colors">
                                            {link.name}
                                            {link.hasDropdown && <DropdownArrow />}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </nav>

                        {/* Right: Search & Get in Touch Button - Search hidden on mobile */}
                        <div className="flex items-center gap-x-6">
                            <button className="hover:text-cyan-400 transition-colors hidden md:block">
                                <SearchIcon />
                            </button>
                            <a 
                                href="#"
                                className="px-6 py-2.5 border-2 border-cyan-400 rounded-full text-sm font-bold text-cyan-400 hover:bg-cyan-400 hover:text-black transition-all duration-300 hidden md:inline-flex"
                            >
                                Get in Touch
                            </a>
                            {/* Mobile menu button - visible only on mobile */}
                            <button 
                                className="md:hidden p-2 hover:text-cyan-400 transition-colors"
                                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            >
                                {isMobileMenuOpen ? <CloseIcon /> : <MenuIcon />}
                            </button>
                        </div>
                    </div>

                    {/* Mobile menu - shown when isMobileMenuOpen is true */}
                    {isMobileMenuOpen && (
                        <div className="md:hidden mt-4">
                            <ul className="space-y-3">
                                {navLinks.map((link) => (
                                    <li key={link.name}>
                                        <a 
                                            href={link.href} 
                                            className="flex items-center justify-between py-2 px-3 text-sm font-semibold tracking-wider text-gray-300 hover:text-white hover:bg-gray-800/50 rounded-lg transition-colors"
                                        >
                                            {link.name}
                                            {link.hasDropdown && <DropdownArrow />}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                            <div className="mt-4 flex items-center justify-between px-3">
                                <button className="p-2 hover:text-cyan-400 transition-colors">
                                    <SearchIcon />
                                </button>
                                <a 
                                    href="#"
                                    className="px-6 py-2.5 border-2 border-cyan-400 rounded-full text-sm font-bold text-cyan-400 hover:bg-cyan-400 hover:text-black transition-all duration-300"
                                >
                                    Get in Touch
                                </a>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Header;