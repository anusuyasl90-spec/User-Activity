import React, { useState } from "react";
import ActivityItem from "./ActivityItem";

// Helper function to check if an activity is recent (< 24 hours old)
const isRecent = (timestamp) => {
  const now = new Date();
  const activityTime = new Date(timestamp);
  const diffHours = (now - activityTime) / (1000 * 60 * 60);
  return diffHours < 24;
};

function ActivityFeed({ activities }) {
  const [showRecentOnly, setShowRecentOnly] = useState(false);

  // Filter activities if "showRecentOnly" is true
  const visibleActivities = showRecentOnly
    ? activities.filter((activity) => isRecent(activity.timestamp))
    : activities;

  return (
    <div style={styles.container}>
      <h2>📊 User Activity Feed</h2>

      {/* Toggle Button for Filtering */}
      <button
        onClick={() => setShowRecentOnly(!showRecentOnly)}
        style={styles.toggleButton}
      >
        {showRecentOnly ? "Show All Activities" : "Show Recent Only"}
      </button>

      {/* Activity List */}
      <ul style={styles.list}>
        {visibleActivities.map((activity) => (
          <ActivityItem key={activity.id} activity={activity} />
        ))}
      </ul>
    </div>
  );
}

export default ActivityFeed;

// Simple inline styles
const styles = {
  container: {
    maxWidth: "600px",
    margin: "40px auto",
    fontFamily: "Arial, sans-serif",
  },
  list: {
    listStyle: "none",
    padding: 0,
  },
  toggleButton: {
    marginBottom: "16px",
    padding: "8px 12px",
    cursor: "pointer",
    border: "1px solid #ccc",
    borderRadius: "4px",
  },
};
