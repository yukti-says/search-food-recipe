import { useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar({ onSearch }) {
  const [query, setQuery] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    onSearch(query);
  };

  return (
    <nav className="flex items-center justify-between bg-green-400 px-6 py-4 shadow-md">
      <Link to="/" className="text-white text-2xl font-edu-cursive font-bold">
        🍲 Recipe Explorer
      </Link>
      <form onSubmit={handleSearch} className="flex">
        <input
          type="text"
          placeholder="Search recipes..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="rounded-l-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400 font-edu-cursive"
        />
        <button
          type="submit"
          className="bg-white text-orange-500 px-4 rounded-r-lg font-semibold hover:bg-gray-100 font-edu-cursive"
        >
          Search
        </button>
      </form>
      <Link
        to="/favorites"
        className="text-white font-edu-cursive font-semibold hover:underline"
      >
        ❤️ Favorites
      </Link>
    </nav>
  );
}
