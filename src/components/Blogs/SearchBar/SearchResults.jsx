import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';

const SearchResults = () => {
  // === Naya Code: URL se search query hasil karna ===
  // Yeh hook aapko URL se query parameter (jaise ?q=deep-learning) parhne deta hai
  const [searchParams] = useSearchParams();
  
  // URL mein 'q' parameter ki value haasil karna
  // Agar koi query nahi hai, to ek default text dikhana
  const query = searchParams.get('q') || 'Search';

  // Wahi clip-path aur background image jo aapne di thi
  const clipPathValue = 'polygon(0 14%, 15% 13%, 15% 0%, 85% 0%, 100% 0, 100% 15%, 100% 73%, 93% 73%, 93% 100%, 35% 100%, 35% 85%, 0% 85%)';
  const backgroundImageUrl = '/images/AboutUs/about2.jpg'; // Path theek rakhein

  // === Naya Code: Search results ke liye dummy data ===
  // Asal mein yeh data API se aayega, lekin abhi ke liye misaal hai
  const mockResults = [
    { id: 1, title: `MovixPixel AI Engine`, description: 'Discover how our AI engine helps users personalize movie recommendations in real-time.' },
    { id: 2, title: `MovixPixel UI Components`, description: 'Reusable UI components built with React and Tailwind for fast development.' },
    { id: 3, title: `MovixPixel Analytics`, description: 'Advanced analytics dashboard to track user behavior and movie trends.' },
    { id: 4, title: `MovixPixel Dark Mode`, description: 'Support for elegant dark mode UI using Tailwind CSS classes.' },
  { id: 5, title: `MovixPixel Search System`, description: 'High-performance movie search system with instant suggestions.' },
  { id: 6, title: `MovixPixel API Docs`, description: 'Complete documentation for developers to integrate our REST APIs.' }

  ];
  

  return (
    <>
      <div className="bg-black p-4 md:p-8">
        {/* Relative container */}
        <div className="relative">

          {/* Hero Section */}
          <section 
            className="relative h-[60vh] sm:h-[80vh] bg-cover bg-center text-white"
            style={{
              clipPath: clipPathValue,
              backgroundImage: `url(${backgroundImageUrl})`,
              WebkitClipPath: clipPathValue, 
            }}
          >
            {/* Gradient Overlay */}
            <div 
              className="absolute inset-0"
              style={{ background: 'radial-gradient(ellipse at center, rgba(0,0,0,0.2), rgba(0,0,0,0.7))' }}
            />

            {/* Main centered content */}
            <div className="relative z-10 flex flex-col items-center justify-center h-full px-4">
              <div className="relative inline-block">
                {/* === Tabdeeli: Title ab dynamic hai === */}
                <h1 className="text-3xl sm:text-4xl md:text-6xl font-semibold tracking-wider capitalize">
                Search by / {query} /
                </h1>
                <div className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 bg-purple-400/70 blur-sm sm:blur-md" />
              </div>
            </div>

            {/* Vertical PIXEL text */}
            <div className="absolute bottom-4 right-4 sm:right-8 md:right-20 z-10 hidden sm:block">
              <p 
                className="text-5xl sm:text-6xl md:text-7xl font-light text-transparent transform rotate-180"
                style={{ writingMode: 'vertical-rl', WebkitTextStroke: '1px white' }}
              >
                PIXEL
              </p>
            </div>
          </section>

          {/* Breadcrumbs */}
          <div className="absolute bottom-2 sm:bottom-4 left-2 sm:left-8 z-20">
            <div className="bg-gray-900/80 backdrop-blur-sm p-2 sm:p-4 px-3 sm:px-6 rounded-tr-xl sm:rounded-tr-3xl">
              <p className="text-xs sm:text-sm text-white">
                <Link to="/" className="underline hover:text-gray-300">Home</Link>
                {/* === Tabdeeli: Breadcrumb ab dynamic hai === */}
                <span className="text-gray-400"> / Search</span>
              </p>
            </div>
          </div>
        </div>
      </div>
   
      {/* === Naya Code: Search Results Section === */}
      <section className="bg-black text-white p-4 md:p-8 -mt-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-semibold mb-6">
            Search Results for "{query}"
          </h2>
          <div className="space-y-6">
            {mockResults.map(result => (
              <div key={result.id} className="bg-gray-800 p-6 rounded-lg border border-gray-700 hover:border-purple-500 transition-all">
                <h3 className="text-xl font-bold text-purple-400 mb-2">{result.title}</h3>
                <p className="text-gray-300">{result.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default SearchResults;











