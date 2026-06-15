import API from "../api/api.jsx";

export const getCategories = () =>
  API.get("/categories");

export const getPostsByCategory = (slug) =>
  API.get(`/posts/category/${slug}`);