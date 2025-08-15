import React, { useState } from 'react';

// Search bar with black/red theme and improved UX
const SearchBar = ({ onSearch, isLoading }) => {
  const [searchTerm, setSearchTerm] = useState('');

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      onSearch(searchTerm.trim());
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex justify-center items-center mb-8 gap-2"
      autoComplete="off"
    >
      <input
        type="text"
        className="w-full max-w-md px-4 py-2 rounded-l-lg bg-movie-card text-white placeholder-movie-gray border-2 border-movie-red focus:outline-none focus:ring-2 focus:ring-movie-red transition"
        placeholder="Search for a movie..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        disabled={isLoading}
      />
      <button
        type="submit"
        className={`px-6 py-2 rounded-r-lg font-bold bg-movie-red text-white hover:bg-red-700 transition ${
          isLoading ? 'opacity-50 cursor-not-allowed' : ''
        }`}
        disabled={isLoading}
      >
        {isLoading ? (
          <svg className="animate-spin h-5 w-5 mx-auto" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"></path>
          </svg>
        ) : (
          <span>Search</span>
        )}
      </button>
    </form>
  );
};

export default SearchBar;