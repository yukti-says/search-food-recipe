import { useState, useEffect } from "react";
import {
  addFavorite,
  removeFavorite,
  getFavorites,
} from "../services/favorites";

export default function RecipeCard({ recipe, onSelect }) {
  const [isFav, setIsFav] = useState(false);

  useEffect(() => {
    const favs = getFavorites();
    setIsFav(favs.some((r) => r.idMeal === recipe.idMeal));
  }, [recipe]);

  const toggleFavorite = () => {
    if (isFav) removeFavorite(recipe.idMeal);
    else addFavorite(recipe);
    setIsFav(!isFav);
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:scale-105 transition cursor-pointer">
      <img
        src={recipe.strMealThumb}
        alt={recipe.strMeal}
        className="w-full h-48 object-cover"
        onClick={() => onSelect(recipe)} // ✅ open modal
      />
      <div className="p-4 flex justify-between items-center">
        <h3 className="font-bold text-lg">{recipe.strMeal}</h3>
        <button
          onClick={toggleFavorite}
          className={`text-xl ${isFav ? "text-red-500" : "text-gray-300"}`}
        >
          ❤️
        </button>
      </div>
    </div>
  );
}
