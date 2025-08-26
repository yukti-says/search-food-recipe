import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Favorites from "./pages/Favorites";
import RecipeDetails from "./components/RecipeDetails";

function App() {
  const [recipes, setRecipes] = useState([]);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchRecipes = async (query) => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`
      );
      const data = await res.json();
      if (!data.meals) setError("No recipes found!");
      setRecipes(data.meals || []);
    } catch (err) {
      setError("Failed to fetch recipes. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Router>
      <Navbar onSearch={fetchRecipes} />
      <Routes>
        <Route
          path="/"
          element={
            <Home
              recipes={recipes}
              loading={loading}
              error={error}
              onSelect={setSelectedRecipe} // pass function to set selected recipe
            />
          }
        />
        <Route path="/favorites" element={<Favorites />} />
      </Routes>

      {/* Modal for recipe details */}
      {selectedRecipe && (
        <RecipeDetails
          recipe={selectedRecipe}
          onClose={() => setSelectedRecipe(null)}
        />
      )}
    </Router>
  );
}

export default App;
