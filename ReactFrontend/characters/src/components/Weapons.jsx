import React from "react";

export default function Weapons({ weapons }) {
  if (!weapons || weapons.length === 0) return null;

  return (
    <div className="weapons-list">
      <h4 className="weapons-title">Weapons</h4>
      <table className="weapons-table">
        <thead>
          <tr>
            <th>Weapon Name</th>
            <th>Damage</th>
            <th>Weight</th>
            <th>Properties</th>
          </tr>
        </thead>
        <tbody>
          {weapons.map((w, idx) => (
            <tr key={idx}>
              <td>{w.weapon_name}</td>
              <td>{w.damage}</td>
              <td>{w.weight}</td>
              <td>{w.properties}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}