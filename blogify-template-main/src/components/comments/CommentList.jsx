import React from "react";
import CommentItem from "./CommentItem";

const CommentList = ({
  comments,
  onDelete,
}) => {
  if (!comments.length) {
    return (
      <div className="text-gray-500">
        No comments yet.
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {comments.map((comment) => (
        <CommentItem
          key={comment._id}
          comment={comment}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default CommentList;