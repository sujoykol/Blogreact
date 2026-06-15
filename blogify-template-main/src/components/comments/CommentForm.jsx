import React, { useState } from "react";
import toast from "react-hot-toast";
import { addComment } from "../../services/commentApi";

const CommentForm = ({
  postId,
  onCommentAdded,
}) => {
  const [comment, setComment] =
    useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!comment.trim()) {
      return toast.error(
        "Comment is required"
      );
    }

    try {
      await addComment(postId, {
        comment,
      });

      toast.success(
        "Comment added"
      );

      setComment("");

      onCommentAdded();

    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Something went wrong"
      );
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mb-12"
    >
      <textarea
        value={comment}
        onChange={(e) =>
          setComment(e.target.value)
        }
        placeholder="Add a comment..."
        className="w-full p-4 border border-gray-200 rounded-lg resize-none h-32"
      />

      <div className="mt-4 flex justify-end">
        <button
          type="submit"
          className="px-6 py-2 bg-primary-color text-white rounded-md"
        >
          Post Comment
        </button>
      </div>
    </form>
  );
};

export default CommentForm;