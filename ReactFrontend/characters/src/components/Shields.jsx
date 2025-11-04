import React from "react";

export default function Shields({ shields }) {
  if (!shields || shields.length === 0) return null;

  return (
    <div className="shields-list">
      <h4 className="shields-title">Shields</h4>
      <table className="shields-table">
        <thead>
          <tr>
            <th>Shield Name</th>
            <th>AC</th>
            <th>Weight</th>
            <th>Properties</th>
          </tr>
        </thead>
        <tbody>
          {shields.map((s, idx) => (
            <tr key={idx}>
              <td>{s.shield_name}</td>
              <td>{s.ac}</td>
              <td>{s.weight}</td>
              <td>{s.properties}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}