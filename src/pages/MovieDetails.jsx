import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import movieApi from '../services/movieApi';
import Loading from '../components/Loading';
import { useFavorites } from '../context/FavoritesContext';

const MovieDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const { isFavorite, addFavorite, removeFavorite } = useFavorites();

  useEffect(() => {
    const fetchMovieDetails = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const data = await movieApi.getMovieDetails(id);
        if (data.Response === 'True') {
          setMovie(data);
        } else {
          setError(data.Error || 'Movie not found');
        }
      } catch (err) {
        setError('Failed to fetch movie details');
      } finally {
        setIsLoading(false);
      }
    };

    fetchMovieDetails();
  }, [id]);

  if (isLoading) return <Loading />;

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <p className="text-movie-red mb-4">{error}</p>
          <button
            onClick={() => navigate('/')}
            className="px-4 py-2 bg-movie-red text-white rounded-lg hover:bg-red-700 transition"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  if (!movie) return null;

  const handleFavorite = () => {
    isFavorite(movie.imdbID) ? removeFavorite(movie.imdbID) : addFavorite(movie);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="mb-6 flex items-center text-movie-red hover:text-white transition"
      >
        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Back
      </button>

      {/* Movie Details */}
      <div className="bg-movie-card rounded-lg shadow-lg overflow-hidden border border-movie-red">
        <div className="md:flex">
          {/* Poster */}
          <div className="md:w-1/3 bg-black flex items-center justify-center">
            <img
              src={movie.Poster !== 'N/A' ? movie.Poster : '/placeholder-movie.png'}
              alt={movie.Title}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.src = '/placeholder-movie.png';
              }}
            />
          </div>

          {/* Details */}
          <div className="md:w-2/3 p-8 text-white">
            <div className="flex justify-between items-start mb-4">
              <h1 className="text-3xl font-extrabold text-movie-red">{movie.Title}</h1>
              {/* Favorite button */}
              <button
                onClick={handleFavorite}
                className={`ml-4 p-2 rounded-full shadow transition ${
                  isFavorite(movie.imdbID)
                    ? 'bg-movie-red text-white hover:bg-red-700'
                    : 'bg-gray-700 text-movie-red hover:bg-movie-red hover:text-white'
                }`}
                title={isFavorite(movie.imdbID) ? 'Remove from Favorites' : 'Add to Favorites'}
              >
                {isFavorite(movie.imdbID) ? (
                  <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.175c.969 0 1.371 1.24.588 1.81l-3.38 2.455a1 1 0 00-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.38-2.454a1 1 0 00-1.175 0l-3.38 2.454c-.784.57-1.838-.196-1.539-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.05 9.394c-.783-.57-.38-1.81.588-1.81h4.175a1 1 0 00.95-.69l1.286-3.967z" />
                  </svg>
                ) : (
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.175c.969 0 1.371 1.24.588 1.81l-3.38 2.455a1 1 0 00-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.38-2.454a1 1 0 00-1.175 0l-3.38 2.454c-.784.57-1.838-.196-1.539-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.05 9.394c-.783-.57-.38-1.81.588-1.81h4.175a1 1 0 00.95-.69l1.286-3.967z" />
                  </svg>
                )}
              </button>
            </div>
            <div className="flex flex-wrap gap-4 mb-6">
              <span className="px-3 py-1 bg-movie-red text-white rounded-full text-sm">{movie.Year}</span>
              <span className="px-3 py-1 bg-gray-800 text-movie-gray rounded-full text-sm">{movie.Rated}</span>
              <span className="px-3 py-1 bg-gray-800 text-movie-gray rounded-full text-sm">{movie.Runtime}</span>
              <span className="px-3 py-1 bg-gray-800 text-movie-gray rounded-full text-sm">{movie.Genre}</span>
            </div>
            <div className="mb-4">
              <strong className="text-movie-red">Director:</strong> {movie.Director}
            </div>
            <div className="mb-4">
              <strong className="text-movie-red">Actors:</strong> {movie.Actors}
            </div>
            <div className="mb-4">
              <strong className="text-movie-red">Plot:</strong> {movie.Plot}
            </div>
            {movie.imdbRating && movie.imdbRating !== 'N/A' && (
              <div className="flex items-center mb-2">
                <svg className="w-5 h-5 text-movie-red mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.175c.969 0 1.371 1.24.588 1.81l-3.38 2.455a1 1 0 00-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.38-2.454a1 1 0 00-1.175 0l-3.38 2.454c-.784.57-1.838-.196-1.539-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.05 9.394c-.783-.57-.38-1.81.588-1.81h4.175a1 1 0 00.95-.69l1.286-3.967z" />
                </svg>
                <span className="text-lg font-semibold">{movie.imdbRating}/10 IMDb</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;