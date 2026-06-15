import API from "../api/api.jsx";

// GET all posts
export const getPosts = () => API.get("/my-posts");

// CREATE post
export const createPost = (data) => API.post("/posts", data);

// UPDATE post
export const updatePost = (id, data) =>
  API.put(`/posts/${id}`, data);

// DELETE post
export const deletePost = (id) =>
  API.delete(`/posts/${id}`);

export const getFeaturedPosts = () =>
  API.get("/featured-posts");

export const getLatestPosts = () =>
  API.get("/latest-posts");

export const getPostDetails = (slug) =>
  API.get(`/post/${slug}`);

export const addFavorite = (id) =>
  API.post(`/favorites/${id}`);

export const removeFavorite = (id) =>
  API.delete(`/favorites/${id}`);

export const getFavorites = () =>
  API.get("/my-favorites");