import API from "../api/api.jsx";

export const getComments = (
  postId
) =>
  API.get(
    `/comments/${postId}`
  );

export const addComment = (
  postId,
  data
) =>
  API.post(
    `/comments/${postId}`,
    data
  );

export const deleteComment = (
  id
) =>
  API.delete(
    `/comments/${id}`
  );