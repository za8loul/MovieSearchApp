import { Link, useLocation } from 'react-router-dom';

const Navigation = () => {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-black p-4 shadow-lg">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-movie-red text-2xl font-extrabold tracking-wide">
          🎬 Movie Search
        </Link>
        <div className="flex space-x-6">
          <Link
            to="/"
            className={`${
              isActive('/') ? 'text-movie-red border-b-2 border-movie-red' : 'text-movie-gray'
            } hover:text-movie-red transition-colors font-semibold pb-1`}
          >
            Home
          </Link>
          <Link
            to="/favorites"
            className={`${
              isActive('/favorites') ? 'text-movie-red border-b-2 border-movie-red' : 'text-movie-gray'
            } hover:text-movie-red transition-colors font-semibold pb-1`}
          >
            Favorites
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;