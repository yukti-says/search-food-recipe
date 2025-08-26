export default function RecipeDetails({ recipe, onClose }) {
  if (!recipe) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center p-6 animate-fade-in z-50">
      <div className="bg-white rounded-2xl shadow-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-lg"
        >
          ✕
        </button>
        <h2 className="text-2xl font-bold mb-4">{recipe.strMeal}</h2>
        <img
          src={recipe.strMealThumb}
          alt={recipe.strMeal}
          className="w-full h-64 object-cover rounded-xl mb-4"
        />
        <p className="mb-2">
          <b>Category:</b> {recipe.strCategory}
        </p>
        <p className="mb-2">
          <b>Area:</b> {recipe.strArea}
        </p>
        <h3 className="text-lg font-semibold mt-4">Instructions:</h3>
        <p className="text-gray-700 text-sm leading-relaxed">
          {recipe.strInstructions}
        </p>
        {recipe.strYoutube && (
          <a
            href={recipe.strYoutube}
            target="_blank"
            rel="noreferrer"
            className="block mt-4 text-blue-500 underline"
          >
            ▶ Watch on YouTube
          </a>
        )}
      </div>
    </div>
  );
}
