import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // React Router se navigation ke liye

// Search Icon Component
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


const SearchBar = () => {
  // State to hold the user's search query
  const [query, setQuery] = useState('');
  
  // Hook from react-router-dom to programmatically navigate
  const navigate = useNavigate();

  // Function to handle the Enter key press
  const handleSearch = (event) => {
    // Check if the pressed key is 'Enter' and the query is not just empty spaces
    if (event.key === 'Enter' && query.trim() !== '') {
      // Navigate to a new page, e.g., '/search' with the query as a URL parameter
      // encodeURIComponent makes sure special characters in the query are URL-safe
      navigate(`/search?q=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <div className="relative">
      <input
        type="text"
        placeholder="Search"
        className="w-full bg-gray-800 border border-gray-700 rounded-lg py-2 pl-4 pr-10 focus:outline-none focus:ring-2 focus:ring-purple-500 placeholder:text-gray-500 text-sm sm:text-base"
        value={query}
        onChange={(e) => setQuery(e.target.value)} // Update state on every key press
        onKeyDown={handleSearch} // Check for Enter key on key down
      />
      <div className="absolute top-1/2 right-3 -translate-y-1/2 text-gray-500">
        <SearchIcon />
      </div>
    </div>
  );
};

export default SearchBar;