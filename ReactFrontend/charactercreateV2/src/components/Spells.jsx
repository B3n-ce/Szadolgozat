import React, { useEffect, useState, Fragment } from "react";
import allSpells from "../spells/spells";
import ScrollButton from "./ScrollButton";

export default function Spells({ klass, level, spells, setSpells }) {
  const [availableSpells, setAvailableSpells] = useState([]);
  const [sortKey, setSortKey] = useState("lvl");
  const [openDesc, setOpenDesc] = useState(new Set());

  const toggleDesc = (name) => {
    setOpenDesc((prev) => {
      const n = new Set(prev);
      if (n.has(name)) n.delete(name);
      else n.add(name);
      return n;
    });
  };

  useEffect(() => {
    if (!klass || !level) {
      setAvailableSpells([]);
      return;
    }

    const filtered = allSpells
      .filter((s) => s.lvl <= level)
      .flatMap((s) =>
        s.spells
          .filter((spell) => spell.classes.includes(klass))
          .map((spell) => ({
            ...spell,
            lvl: s.lvl,
          }))
      );

    setAvailableSpells(filtered);
  }, [klass, level]);

  const sortedSpells = [...availableSpells].sort((a, b) => {
    if (sortKey === "lvl") return a.lvl - b.lvl;
    if (sortKey === "name") return a.name.localeCompare(b.name);
    if (sortKey === "school") return a.school.localeCompare(b.school);
    return 0;
  });

  const toggleSpell = (spell) => {
    const exists = spells.find((s) => s.spell_name === spell.name);

    if (exists) {
      setSpells(spells.filter((s) => s.spell_name !== spell.name));
    } else {
      setSpells([
        ...spells,
        {
          spell_name: spell.name,
          casting_action: spell.castingTime,
          range_area: spell.range,
          spell_school: spell.school,
          spell_level: spell.lvl,
          spell_duration: spell.duration,
          spell_description: spell.description || "",
        },
      ]);
    }
  };

  const COLS = 8;

  return (
    <div className="spells-section">
      <h2 className="spells-title">Choose Spells</h2>

      <div className="spells-sort">
        <label className="sort-label">Sort by: </label>
        <select
          className="sort-select"
          value={sortKey}
          onChange={(e) => setSortKey(e.target.value)}
        >
          <option value="lvl">Level</option>
          <option value="name">Name</option>
          <option value="school">School</option>
        </select>
      </div>

      <div className="spells-table-wrapper">
        <table className="spells-table w-full text-left border-collapse">
          <thead className="spells-table-head">
            <tr>
              <th>LvL</th>
              <th>Name</th>
              <th>School</th>
              <th>Casting Time</th>
              <th>Range</th>
              <th>Duration</th>
              <th>Details</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody className="spells-table-body">
            {sortedSpells.map((spell) => {
              const isChosen = spells.some((s) => s.spell_name === spell.name);
              const isOpen = openDesc.has(spell.name);

              return (
                <Fragment key={spell.name}>
                  <tr
                    className={`spell-row ${isChosen ? "bg-green-800" : "bg-red-900"} hover:bg-red-700`}
                  >
                    <td className="spell-cell">{spell.lvl}</td>
                    <td className="spell-cell">{spell.name}</td>
                    <td className="spell-cell">{spell.school}</td>
                    <td className="spell-cell">{spell.castingTime}</td>
                    <td className="spell-cell">{spell.range}</td>
                    <td className="spell-cell">{spell.duration}</td>
                    <td className="spell-cell">
                      <button
                        type="button"
                        className={`spell-details-btn ${isOpen ? "is-open" : ""}`}
                        onClick={() => toggleDesc(spell.name)}
                        title="Show description"
                      >
                        {isOpen ? "Hide" : "Details"}
                      </button>
                    </td>
                    <td className="spell-cell">
                      <button
                        type="button"
                        className={`spell-toggle-btn px-2 py-1 rounded ${isChosen ? "bg-yellow-600" : "bg-green-600"}`}
                        onClick={() => toggleSpell(spell)}
                      >
                        {isChosen ? "Remove" : "Add"}
                      </button>
                    </td>

                  </tr>

                  {isOpen && (
                    <tr className="desc-row">
                      <td className="desc-td" colSpan={COLS}>
                        <div className="desc-inner">
                          {spell.description || "No description."}
                        </div>
                      </td>
                    </tr>
                  )}
                </Fragment>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="selected-spells">
        <h3 className="selected-spells-title">Selected Spells:</h3>
        {spells.length === 0 ? (
          <p className="no-spells">No spells chosen yet.</p>
        ) : (
          <ul className="selected-spells-list">
            {spells.map((s) => (
              <li key={s.spell_name} className="selected-spell-item">
                {s.spell_name} (Lvl {s.spell_level})
              </li>
            ))}
          </ul>
        )}
      </div>

      <ScrollButton />
    </div>
  );
}