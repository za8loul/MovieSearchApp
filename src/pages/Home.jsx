import React, { useState, useEffect } from 'react';
import SearchBar from '../components/SearchBar';
import MovieCard from '../components/MovieCard';
import Loading from '../components/Loading';
import movieApi from '../services/movieApi';

// Home page for searching and displaying movies
const Home = () => {
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);

  // Handle search form submission
  const handleSearch = async (searchTerm) => {
    setIsLoading(true);
    setError(null);
    setHasSearched(true);

    try {
      const data = await movieApi.searchMovies(searchTerm);
      if (data.Response === 'True') {
        setMovies(data.Search);
      } else {
        setMovies([]);
        setError(data.Error || 'No movies found');
      }
    } catch (err) {
      setError('Failed to fetch movies. Please try again.');
      setMovies([]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-center mb-8 text-gray-800">
        Find Your Favorite Movies
      </h1>
      
      {/* Search bar */}
      <SearchBar onSearch={handleSearch} isLoading={isLoading} />
      
      {/* Loading spinner */}
      {isLoading && <Loading />}
      
      {/* Error message */}
      {error && !isLoading && (
        <div className="text-center text-red-600 mb-4">
          <p>{error}</p>
        </div>
      )}
      
      {/* Prompt to search */}
      {!hasSearched && !isLoading && (
        <div className="text-center text-gray-600">
          <p className="text-lg">Search for movies to get started!</p>
        </div>
      )}
      
      {/* Movie results */}
      {movies.length > 0 && !isLoading && (
        <>
          <div className="mb-4 text-gray-600">
            <p>Found {movies.length} results</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {movies.map((movie) => (
              <MovieCard key={movie.imdbID} movie={movie} />
            ))}
          </div>
        </>
      )}
      
      {/* No results message */}
      {hasSearched && movies.length === 0 && !error && !isLoading && (
        <div className="text-center text-gray-600">
          <p>No movies found. Try a different search term.</p>
        </div>
      )}
    </div>
  );
};

export default Home;