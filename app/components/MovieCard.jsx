"use client";
import { useState,useEffect } from "react";

export default function MovieCard({ movie }) {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("favorites")) || [];
    setFavorites(saved);
  }, []);

  const isFavorite = favorites.some((f) => f.id === movie.id);

  const toggleFavorite = () => {
    let updated;
    if (isFavorite) {
      updated = favorites.filter((f) => f.id !== movie.id);
    } else {
      updated = [...favorites, movie];
    }
    localStorage.setItem("favorites", JSON.stringify(updated));
    setFavorites(updated);
  };

  return (
    <div className="bg-white p-4 rounded shadow">
      <img
        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        alt={movie.title}
        className="rounded mb-2"
      />
      <h2 className="font-bold">{movie.title}</h2>
      <p>{movie.release_date}</p>
      <button
        onClick={toggleFavorite}
        className={`mt-2 px-2 py-1 rounded ${
          isFavorite ? "bg-red-500 text-white" : "bg-gray-200"
        }`}
      >
        {isFavorite ? "Remove Favorite" : "Add Favorite"}
      </button>
    </div>
  );
}

