import React from "react";

export default function Story({ story, setStory, inventory, setInventory }) {
  return (
    <div className="story-section">
      <div className="story-box">
        <h3 className="story-title">Your Story</h3>
        <textarea
          className="story-textarea"
          value={story}
          onChange={(e) => setStory(e.target.value)}
          rows="25"
          cols="50"
          placeholder="Type your own story..."
        />
      </div>

      <div className="story-box">
        <h3 className="story-title">Your Inventory</h3>
        <textarea
          className="inventory-textarea"
          value={inventory}
          onChange={(e) => setInventory(e.target.value)}
          rows="25"
          cols="50"
          placeholder="List your own items..."
        />
      </div>
    </div>

  );
}
