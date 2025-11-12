import React from "react";
import PostSnippet from "./PostSnippet";
import CommentSnippet from "./CommentSnippet";

function ActivityItem({ activity }) {
  const { type } = activity;

  // Conditional rendering for each type
  if (type === "post") {
    return (
      <li style={styles.item}>
        <PostSnippet post={activity.details} />
      </li>
    );
  } else if (type === "comment") {
    return (
      <li style={styles.item}>
        <CommentSnippet comment={activity.details} />
      </li>
    );
  } else if (type === "like") {
    return (
      <li style={styles.item}>
        ❤️ <strong>{activity.details.user}</strong> liked{" "}
        <em>{activity.details.postTitle}</em>
      </li>
    );
  } else if (type === "follow") {
    return (
      <li style={styles.item}>
        👥 <strong>{activity.details.user}</strong> followed{" "}
        <strong>{activity.details.followedUser}</strong>
      </li>
    );
  } else {
    // Fallback for unknown activity types
    return <li style={styles.item}>⚠️ Unknown activity type.</li>;
  }
}

export default ActivityItem;

const styles = {
  item: {
    background: "#f9f9f9",
    border: "1px solid #ddd",
    borderRadius: "5px",
    padding: "10px",
    marginBottom: "10px",
  },
};
