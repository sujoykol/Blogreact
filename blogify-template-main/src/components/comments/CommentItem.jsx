import React from "react";
import { deleteComment } from "../../services/commentApi";
import toast from "react-hot-toast";
import { user } from "../common/Config";

const CommentItem = ({
  comment,
  onDelete,
}) => {
  const currentUser = user();

  const handleDelete =
    async () => {
      try {
        await deleteComment(
          comment._id
        );

        toast.success(
          "Comment deleted"
        );

        onDelete();

      } catch (error) {
        toast.error(
          error.response?.data
            ?.message ||
            "Delete failed"
        );
      }
    };

  return (
    <div className="flex space-x-4">

      <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center">
        {comment.user?.name
          ?.charAt(0)
          ?.toUpperCase()}
      </div>

      <div className="flex-1">

        <div className="flex items-center justify-between">

          <div>
            <h4 className="font-medium">
              {comment.user?.name}
            </h4>

            <span className="text-sm text-gray-500">
              {new Date(
                comment.createdAt
              ).toLocaleDateString()}
            </span>
          </div>

          {currentUser?._id ===
            comment.user?._id && (
            <button
              onClick={
                handleDelete
              }
              className="text-red-500 text-sm"
            >
              Delete
            </button>
          )}

        </div>

        <p className="text-gray-600 mt-2">
          {comment.comment}
        </p>

      </div>
    </div>
  );
};

export default CommentItem;