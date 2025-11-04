import React, { useState } from "react";

export default function Spells({ spells }) {
  const [openIndex, setOpenIndex] = useState(null);

  if (!spells || spells.length === 0) return null;

  const toggleDescription = (idx) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <div className="spells-list">
      <h4 className="spells-title">Spells</h4>
      <table className="spells-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Casting Action</th>
            <th>Range/Area</th>
            <th>School</th>
            <th>Level</th>
            <th>Duration</th>
            <th>Description</th>
          </tr>
        </thead>
        <tbody>
          {spells.map((spell, idx) => (
            <React.Fragment key={idx}>
              <tr>
                <td>{spell.spell_name}</td>
                <td>{spell.casting_action}</td>
                <td>{spell.range_area}</td>
                <td>{spell.spell_school}</td>
                <td>{spell.spell_level}</td>
                <td>{spell.spell_duration}</td>
                <td className="text-center">
                  <button
                    type="button"
                    className={`spell-details-btn ${openIndex === idx ? "is-open" : ""
                      }`}
                    onClick={() => toggleDescription(idx)}
                  >
                    {openIndex === idx ? "Hide" : "Details"}
                  </button>
                </td>
              </tr>

              {openIndex === idx && (
                <tr className="spell-description-row">
                  <td colSpan="7">
                    <div className="spell-description-box">
                      {spell.spell_description || "No description available."}
                    </div>
                  </td>
                </tr>
              )}
            </React.Fragment>
          ))}
        </tbody>
      </table>
    </div>
  );
}