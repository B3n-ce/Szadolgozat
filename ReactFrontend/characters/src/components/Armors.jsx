import React from "react";

export default function Armors({ armors }) {
  if (!armors || armors.length === 0) return null;

  return (
    <div className="armors-list">
      <h4 className="armors-title">Armors</h4>
      <table className="armors-table">
        <thead>
          <tr>
            <th>Armor Name</th>
            <th>AC</th>
            <th>Weight</th>
            <th>Properties</th>
          </tr>
        </thead>
        <tbody>
          {armors.map((a, idx) => (
            <tr key={idx}>
              <td>{a.armor_name}</td>
              <td>{a.ac}</td>
              <td>{a.weight}</td>
              <td>{a.properties}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}