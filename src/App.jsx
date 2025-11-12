import React from "react";
import ActivityFeed from "./components/ActivityFeed";

const sampleActivities = [
  {
    id: 1,
    type: "post",
    timestamp: new Date().toISOString(),
    details: {
      author: "Alice",
      content: "Just finished building my first React app! 🚀",
    },
  },
  {
    id: 2,
    type: "comment",
    timestamp: new Date().toISOString(),
    details: {
      user: "Bob",
      postTitle: "Alice's React App",
      text: "That's awesome, congrats!",
    },
  },
  {
    id: 3,
    type: "like",
    timestamp: new Date(Date.now() - 26 * 60 * 60 * 1000).toISOString(), // 26 hours ago
    details: {
      user: "Charlie",
      postTitle: "Alice's React App",
    },
  },
  {
    id: 4,
    type: "follow",
    timestamp: new Date().toISOString(),
    details: {
      user: "Dana",
      followedUser: "Alice",
    },
  },
  {
    id: 5,
    type: "unknown",
    timestamp: new Date().toISOString(),
    details: {},
  },
];

function App() {
  return <ActivityFeed activities={sampleActivities} />;
}

export default App;
