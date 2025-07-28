import React from 'react';

const Loader = () => {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black bg-opacity-90">
      {/* MovixPixel Logo/Icon Animation */}
      <div className="relative mb-8">
        {/* Pixel "M" Animation */}
        <div className="flex space-x-1 mb-1">
          {[1, 2, 3, 4].map((_, i) => (
            <div
              key={`m-top-${i}`}
              className="w-4 h-4 bg-purple-600 animate-pulse"
              style={{
                animationDelay: `${i * 0.1}s`,
                boxShadow: '0 0 8px rgba(168, 85, 247, 0.8)'
              }}
            />
          ))}
        </div>
        <div className="flex space-x-1">
          {[1, 2, 3].map((_, i) => (
            <div
              key={`m-bottom-${i}`}
              className="w-4 h-4 bg-purple-500 animate-pulse"
              style={{
                animationDelay: `${(i + 4) * 0.1}s`,
                boxShadow: '0 0 6px rgba(168, 85, 247, 0.6)'
              }}
            />
          ))}
        </div>
      </div>

      {/* Pixel Grid Loader */}
      <div className="grid grid-cols-4 gap-2 mb-8">
        {[...Array(16)].map((_, i) => (
          <div
            key={`pixel-${i}`}
            className="w-3 h-3 bg-purple-400 animate-pulse"
            style={{
              animationDuration: '1.2s',
              animationDelay: `${i * 0.07}s`,
              boxShadow: '0 0 4px rgba(192, 132, 252, 0.5)'
            }}
          />
        ))}
      </div>

      {/* Loading Text with Typing Animation */}
      <div className="relative">
        <p className="text-purple-300 font-mono text-sm tracking-widest">
          MOVIXPIXEL<span className="animate-pulse">_</span>
        </p>
        <div 
          className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-purple-500 to-transparent"
          style={{
            animation: 'loadingBar 2s ease-in-out infinite'
          }}
        />
      </div>

      {/* Inline CSS for animations */}
      <style jsx>{`
        @keyframes loadingBar {
          0% { transform: translateX(-100%); width: 0%; }
          50% { width: 100%; }
          100% { transform: translateX(100%); width: 0%; }
        }
        .animate-pulse {
          animation: pulse 1.5s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
        @keyframes pulse {
          0%, 100% { opacity: 0.8; transform: scale(0.95); }
          50% { opacity: 1; transform: scale(1.1); }
        }
      `}</style>
    </div>
  );
};

export default Loader;