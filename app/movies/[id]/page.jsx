import { getMovieDetails } from "@/app/lib/api";

export default async function MovieDetails({ params }) {
  const movie = await getMovieDetails(params.id);

  return (
    <div className="max-w-4xl mx-auto mt-10 p-6 bg-white rounded-lg shadow-md">
      <h1 className="text-3xl font-bold">{movie.title}</h1>
      <p className="text-gray-600 mt-2">Release Year: {movie.release_date}</p>
      <p className="mt-4">{movie.overview}</p>
      <img
        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        alt={movie.title}
        className="w-full h-96 object-cover rounded mt-4"
      />
    </div>
  );
}

