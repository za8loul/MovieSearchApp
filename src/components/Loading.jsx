const Loading = () => {
  return (
    <div className="flex flex-col justify-center items-center min-h-[200px]">
      <svg className="animate-spin h-14 w-14 text-movie-red mb-4" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"></path>
      </svg>
      <span className="text-movie-red font-semibold">Loading...</span>
    </div>
  );
};

export default Loading;