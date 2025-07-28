


import { useState, useEffect } from 'react';
import { Menu, X, Film } from 'lucide-react';
import { cn } from '../../lib/utils';

const Navbar = ({ onMenuClick, isMenuOpen, currentBgImage }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setIsScrolled(scrollTop > 50);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Original Navbar - moves up when scrolled */}
      <nav
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out',
          isScrolled ? '-translate-y-full' : 'translate-y-0'
        )}
        style={{ 
          backgroundImage: `url(${currentBgImage})`, 
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="w-full px-4 sm:px-6 md:px-8 flex items-center justify-between bg-black/30 backdrop-blur-sm py-6 sm:py-6 h-20 sm:h-auto">
          <div className="flex items-center">
            <Film size={24} className="mr-2 w-6 h-6 sm:w-5 sm:h-5 text-white" />
            <h1 className="text-2xl sm:text-xl md:text-2xl font-bold tracking-wide text-white">
              movix
            </h1>
            <span className="ml-1 text-2xl sm:text-xl md:text-2xl font-bold tracking-wide text-white">
              pixcel
            </span>
          </div>

          <button
            onClick={onMenuClick}
            className="p-2 sm:p-1 md:p-2 rounded-full text-white hover:bg-white/20 transition-colors"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          >
            {isMenuOpen ? (
              <X size={24} className="w-6 h-6 sm:w-5 sm:h-5" />
            ) : (
              <Menu size={24} className="w-6 h-6 sm:w-5 sm:h-5" />
            )}
          </button>
        </div>
      </nav>

      {/* New Navbar - slides down when scrolled */}
      <nav
        className={cn(
          'fixed top-0 left-0 right-0 z-40 transition-all duration-300 ease-in-out',
          isScrolled ? 'translate-y-0' : '-translate-y-full'
        )}
        style={{ 
          backgroundImage: `url(${currentBgImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="w-full px-4 sm:px-6 md:px-8 flex items-center justify-between bg-black/80 backdrop-blur-sm py-4 h-16 sm:h-auto">
          <div className="flex items-center">
            <Film size={20} className="mr-2 w-5 h-5 sm:w-4 sm:h-4 text-white" />
            <h1 className="text-xl sm:text-xl md:text-2xl font-bold tracking-wide text-white">
              movix
            </h1>
            <span className="ml-1 text-xl sm:text-xl md:text-2xl font-bold tracking-wide text-white">
              pixcel
            </span>
          </div>

          <button
            onClick={onMenuClick}
            className="p-2 sm:p-1 md:p-2 rounded-full text-white hover:bg-white/20 transition-colors"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          >
            {isMenuOpen ? (
              <X size={20} className="w-5 h-5 sm:w-4 sm:h-4" />
            ) : (
              <Menu size={20} className="w-5 h-5 sm:w-4 sm:h-4" />
            )}
          </button>
        </div>
      </nav>
    </>
  );
};

export default Navbar;