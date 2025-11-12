import React from "react";

function CommentSnippet({ comment }) {
  return (
    <div>
      💬 <strong>{comment.user}</strong> commented on{" "}
      <em>{comment.postTitle}</em>: “{comment.text}”
    </div>
  );
}

export default CommentSnippet;
