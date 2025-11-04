import React, { useState } from "react";

export default function Notes({ notes, characterId }) {
  const [story] = useState(notes?.story || "");
  const [inventory, setInventory] = useState(notes?.inventory || "");
  const [note, setNote] = useState(notes?.notes || "");

  return (
    <div className="notes-section">
      <h4 className="notes-title">Notes</h4>

      <div className="story-container">
        <p><strong>Story</strong></p>
        <textarea
          className="story-textarea"
          readOnly
          rows="20"
          value={story}
        ></textarea>
      </div>

      <div className="notes-inventory-wrapper">

        <div className="inventory-container">
          <p><strong>Custom Inventory</strong></p>
          <form action="/save_inventory" method="post" className="inventory-form">
            <input type="hidden" name="id" value={characterId} />
            <textarea
              className="inventory-textarea"
              name="inventory"
              rows="30"
              value={inventory}
              onChange={(e) => setInventory(e.target.value)}
            ></textarea>
            <button type="submit" className="inventory-save-btn">
              Save Inventory
            </button>
          </form>
        </div>

        <div className="notes-container">
          <p><strong>Custom Notes</strong></p>
          <form action="/save_notes" method="post" className="notes-form">
            <input type="hidden" name="id" value={characterId} />
            <textarea
              className="notes-textarea"
              name="note"
              rows="30"
              value={note}
              onChange={(e) => setNote(e.target.value)}
            ></textarea>
            <button type="submit" className="notes-save-btn">
              Save Notes
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}