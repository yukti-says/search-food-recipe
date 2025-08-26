import { useState, useEffect } from "react";
import {
  getFavorites,
  updateNote,
  removeFavorite,
} from "../services/favorites";
import RecipeCard from "../components/RecipeCard";

export default function Favorites() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    setFavorites(getFavorites());
  }, []);

  const handleNoteChange = (id, note) => {
    updateNote(id, note);
    setFavorites(getFavorites());
  };

  const handleRemove = (id) => {
    removeFavorite(id);
    setFavorites(getFavorites());
  };

  return (
    <div className="container py-6">
      <h2 className="text-2xl font-bold mb-4">❤️ My Favorite Recipes</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {favorites.map((recipe) => (
          <div key={recipe.idMeal} className="bg-white rounded-2xl shadow p-4">
            <RecipeCard recipe={recipe} onSelect={() => {}} />
            <textarea
              placeholder="Add your note..."
              value={recipe.note}
              onChange={(e) => handleNoteChange(recipe.idMeal, e.target.value)}
              className="w-full mt-2 border border-gray-300 rounded p-2 text-sm"
            />
            <button
              onClick={() => handleRemove(recipe.idMeal)}
              className="mt-2 bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
            >
              Remove
            </button>
          </div>
        ))}
        {favorites.length === 0 && <p>No favorites yet! ❤️</p>}
      </div>
    </div>
  );
}
