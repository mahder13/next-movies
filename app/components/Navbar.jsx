import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-gray-800 text-white p-4 flex justify-between">
      <h1 className="text-xl font-bold">Next Movie App</h1>
      <div className="space-x-4">
        <Link href="/">Home</Link>
        <Link href="/movies">All Movies</Link>
        <Link href="/favorite">Favorites</Link>
      </div>
    </nav>
  );
}
