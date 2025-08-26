const FAVORITES_KEY = "favorites_recipes";

export const getFavorites = () =>
  JSON.parse(localStorage.getItem(FAVORITES_KEY) || "[]");

export const addFavorite = (recipe) => {
  const favs = getFavorites();
  if (!favs.find((r) => r.idMeal === recipe.idMeal)) {
    favs.push({ ...recipe, note: "" });
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favs));
  }
};

export const removeFavorite = (id) => {
  const favs = getFavorites().filter((r) => r.idMeal !== id);
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(favs));
};

export const updateNote = (id, note) => {
  const favs = getFavorites().map((r) =>
    r.idMeal === id ? { ...r, note } : r
  );
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(favs));
};
