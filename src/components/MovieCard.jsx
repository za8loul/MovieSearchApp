import React from 'react';
import { Link } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';

// Card component for displaying a single movie
const MovieCard = ({ movie }) => {
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();

  // Handle favorite/unfavorite button click
  const handleFavorite = (e) => {
    e.preventDefault(); // Prevent navigation when clicking the star
    isFavorite(movie.imdbID) ? removeFavorite(movie.imdbID) : addFavorite(movie);
  };

  return (
    <Link to={`/movie/${movie.imdbID}`}>
      <div className="bg-movie-card rounded-lg shadow-lg overflow-hidden hover:scale-105 hover:shadow-2xl transition-transform duration-200 relative border border-movie-red">
        <img
          src={movie.Poster !== 'N/A' ? movie.Poster : '/placeholder-movie.png'}
          alt={movie.Title}
          className="w-full h-64 object-cover"
        />
        <div className="p-4">
          <h2 className="text-xl font-bold mb-2 text-white">{movie.Title}</h2>
          <p className="text-movie-gray mb-2">{movie.Year}</p>
          <button
            onClick={handleFavorite}
            className={`absolute top-2 right-2 p-2 rounded-full shadow ${
              isFavorite(movie.imdbID) ? 'bg-movie-red' : 'bg-gray-700'
            }`}
            title={isFavorite(movie.imdbID) ? 'Remove from Favorites' : 'Add to Favorites'}
          >
            {isFavorite(movie.imdbID) ? (
              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.175c.969 0 1.371 1.24.588 1.81l-3.38 2.455a1 1 0 00-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.38-2.454a1 1 0 00-1.175 0l-3.38 2.454c-.784.57-1.838-.196-1.539-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.05 9.394c-.783-.57-.38-1.81.588-1.81h4.175a1 1 0 00.95-.69l1.286-3.967z" />
              </svg>
            ) : (
              <svg className="w-6 h-6 text-movie-red" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.175c.969 0 1.371 1.24.588 1.81l-3.38 2.455a1 1 0 00-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.38-2.454a1 1 0 00-1.175 0l-3.38 2.454c-.784.57-1.838-.196-1.539-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.05 9.394c-.783-.57-.38-1.81.588-1.81h4.175a1 1 0 00.95-.69l1.286-3.967z" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </Link>
  );
};

export default MovieCard;