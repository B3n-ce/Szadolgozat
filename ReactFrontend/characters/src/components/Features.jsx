import React from "react";

export default function Features({ feature }) {
  if (!feature) return null;

  const excludedFields = ["id", "name", "email"];

  const entries = Object.entries(feature).filter(
    ([key, value]) => !excludedFields.includes(key) && value && value.trim() !== ""
  );

  return (
    <div className="features-list">
      <h4 className="features-title">Features</h4>
      <ul className="features-items">
        {entries.map(([key, value], index) => (
          <li key={key} className="feature-item">
            <strong>Lvl {index + 1}:</strong> {value.replace(/\+/g, " & ")}
          </li>
        ))}
      </ul>
    </div>
  );
}