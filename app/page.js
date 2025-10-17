"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function HomePage() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    async function fetchMovies() {
      const res = await fetch(
        `https://api.themoviedb.org/3/movie/popular?api_key=${process.env.NEXT_PUBLIC_TMDB_API_KEY}&language=en-US&page=1`
      );
      const data = await res.json();
      setMovies(data.results);
    }
    fetchMovies();
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <header className="text-center mb-8">
        <h1 className="text-4xl font-bold">🎬 Next Movie App</h1>
        <p className="text-gray-400 mt-2">Check out trending movies</p>
      </header>

      <main className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
        {movies.map((movie) => (
          <Link key={movie.id} href={`/movies/${movie.id}`}>
            <div className="bg-gray-800 p-4 rounded-lg shadow-md hover:scale-105 transition cursor-pointer">
              <img
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                alt={movie.title}
                className="w-full h-64 object-cover rounded-md"
              />
              <h2 className="text-lg font-semibold mt-2">{movie.title}</h2>
              <p className="text-sm text-gray-400">{movie.release_date}</p>
            </div>
          </Link>
        ))}
      </main>
    </div>
  );
}
