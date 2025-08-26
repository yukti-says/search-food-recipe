import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 10000,
});

api.interceptors.response.use(
  (response) => response.data,
  (error) => Promise.reject(error)
);

export const searchRecipesByName = (name) => api.get(`/search.php?s=${name}`);
export const getRecipeDetails = (id) => api.get(`/lookup.php?i=${id}`);
export default api;
