import React, { useState, useEffect } from "react";
import { searchMovies } from "../services/omdbApi";
import MovieCard from "../components/MovieCard";

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [type, setType] = useState("");
  const [movies, setMovies] = useState([]);

  // Load default movies on page load
  useEffect(() => {
    loadDefaultMovies();
  }, []);

  async function loadDefaultMovies() {
    const result = await searchMovies("Avengers");
    setMovies(result.Search || []);
  }

  const handleSearch = async (e) => {
    e.preventDefault();
    const result = await searchMovies(query, 1, type);
    setMovies(result.Search || []);
  };

  return (
    <div className="min-h-screen w-full p-6"
         style={{
           background: "linear-gradient(135deg, #1a1a6f, #471b74)",
         }}
    >
      {/* Heading */}
      <h1
  className="text-5xl font-extrabold text-yellow-300 mb-10 drop-shadow-lg text-center w-full flex justify-center"
>
  Movie Search
</h1>


      {/* Search Bar */}
      <form
        onSubmit={handleSearch}
        className="search-container flex justify-center gap-4 mb-10"
      >
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search movies..."
          className="search-box w-72 p-3 rounded-xl outline-none bg-white shadow-lg text-gray-700"
        />

        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="search-type p-3 rounded-xl bg-white shadow-lg"
        >
          <option value="">All</option>
          <option value="movie">Movie</option>
          <option value="series">Series</option>
          <option value="episode">Episode</option>
        </select>

        <button
          className="search-btn px-6 py-3 bg-yellow-300 rounded-xl font-bold shadow-lg hover:bg-yellow-400 transition"
        >
          Search
        </button>
      </form>

      {/* Movies Grid */}
      <div className="movie-list grid grid-cols-2 md:grid-cols-4 gap-6 justify-center">
        {movies.length > 0 &&
          movies.map((item) => <MovieCard key={item.imdbID} item={item} />)}
      </div>

      {movies.length === 0 && (
        <p className="text-white text-center mt-10 text-xl">No movies found...</p>
      )}
    </div>
  );
}
