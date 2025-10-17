"use client";

import { useState,useEffect } from "react";
import MovieCard from "../components/MovieCard";
import { fetchAllMovies } from "../lib/api";

export default function MoviesPage() {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchAllMovies().then(setMovies).catch(console.error);
  }, []);

  

  const filtered = movies.filter((m) =>
    m.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-6xl mx-auto mt-10">
      <h1 className="text-3xl font-bold text-center">All Movies</h1>
      <input
        type="text"
        placeholder="Search movies..."
        className="border p-2 mt-4 w-full"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-6">
        {filtered.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
}

