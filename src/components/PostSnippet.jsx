import React from "react";

function PostSnippet({ post }) {
  return (
    <div>
      <strong>{post.author}</strong> made a new post:
      <blockquote style={styles.quote}>{post.content}</blockquote>
    </div>
  );
}

export default PostSnippet;

const styles = {
  quote: {
    fontStyle: "italic",
    backgroundColor: "#fff",
    padding: "6px 10px",
    borderLeft: "4px solid #0077ff",
    margin: "6px 0",
  },
};
