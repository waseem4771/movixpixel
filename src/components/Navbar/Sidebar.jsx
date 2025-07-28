












import { X, Search, User } from 'lucide-react';
import { cn } from '../../lib/utils';
import { Button } from '../ui/Button';
import { Link } from 'react-router-dom';

export const Sidebar = ({ isOpen, onClose }) => {
  const menuItems = [
    { label: 'HOME', href: '/' },
    { label: 'ABOUT US', href: '/aboutus' },
    { label: 'SERVICES', href: '/services' },
    { label: 'BLOGS', href: '/blogs' },
    { label: 'CONTACTS', href: '/contacts' }
  ];

  const handleClose = (e) => {
    e.stopPropagation();
    onClose();
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className={cn(
          'fixed inset-0 bg-black bg-opacity-50 transition-opacity duration-300 z-40',
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        )}
        onClick={onClose}
      />

      {/* Sidebar - Responsive width */}
      <div
        className={cn(
          'fixed top-0 right-0 h-full w-full sm:w-80 bg-black text-white transform transition-transform duration-300 ease-in-out z-50',
          isOpen ? 'translate-x-0' : 'translate-x-full'
        )}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-4 sm:p-6">
          {/* Header with icons - Adjusted spacing */}
          <div className="flex items-center justify-between mb-8 sm:mb-12">
            <div className="flex items-center space-x-2 sm:space-x-4">
              <button 
                className="p-1 sm:p-2 rounded-full hover:bg-gray-800 transition-colors"
                aria-label="Search"
              >
                <Search size={18} className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
              </button>
              <button 
                className="p-1 sm:p-2 rounded-full hover:bg-gray-800 transition-colors"
                aria-label="User"
              >
                <User size={18} className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
              </button>
            </div>
            <button
              onClick={handleClose}
              className="p-1 sm:p-2 rounded-full hover:bg-gray-800 transition-colors"
              aria-label="Close menu"
            >
              <X size={22} className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
            </button>
          </div>

          {/* Navigation Menu - Adjusted spacing and text size */}
          <nav className="space-y-4 sm:space-y-6">
            {menuItems.map((item, index) => (
              <Link
                key={index}
                to={item.href}
                className="block text-white hover:text-gray-300 transition-colors duration-200 text-base sm:text-lg font-medium tracking-wide"
                onClick={handleClose}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Get in Touch Button - Responsive sizing */}
          <div className="mt-8 sm:mt-12">
            <Button 
              variant="touch" 
              className="w-full px-4 py-2 sm:px-8 sm:py-3 bg-white text-black hover:bg-gray-200 text-sm sm:text-base"
              onClick={handleClose}
            >
              Get in Touch
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};