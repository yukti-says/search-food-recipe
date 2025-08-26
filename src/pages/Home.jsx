import RecipeGrid from "../components/RecipeGrid";
import Loader from "../components/Loader";

export default function Home({ recipes, loading, error, onSelect }) {
  return (
    <div className="container py-6">
      {loading && <Loader />}
      {error && <p className="text-red-500">{error}</p>}
      {!loading && !error && (
        <RecipeGrid recipes={recipes} onSelect={onSelect} />
      )}
    </div>
  );
}
