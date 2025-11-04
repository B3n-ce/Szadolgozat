import React, { useEffect } from "react";
import ScrollButton from "./ScrollButton";

const SKILL_ORDER = [
  ["acrobatics", "Acrobatics", "DEX"],
  ["animal_handling", "Animal Handling", "WIS"],
  ["arcane", "Arcana", "INT"],
  ["athletics", "Athletics", "STR"],
  ["deception", "Deception", "CHA"],
  ["history", "History", "INT"],
  ["insight", "Insight", "WIS"],
  ["intimidation", "Intimidation", "CHA"],
  ["investigation", "Investigation", "INT"],
  ["medicine", "Medicine", "WIS"],
  ["nature", "Nature", "INT"],
  ["perception", "Perception", "WIS"],
  ["performance", "Performance", "CHA"],
  ["persuasion", "Persuasion", "CHA"],
  ["religion", "Religion", "INT"],
  ["sleight_of_hand", "Sleight of Hand", "DEX"],
  ["stealth", "Stealth", "DEX"],
  ["survival", "Survival", "WIS"],
];

function fmtMod(n) {
  const v = Number(n) || 0;
  return v >= 0 ? `+${v}` : `${v}`;
}

export default function Preview({
  name, level, hp, race, klass, background, alignment,
  stats, imageUrl, features, spells, weapons, armors, shields,
  currency, story, inventory,
  armorClass, hitDice, initiative, proficiencyBonus, speed,
  skillValues = {},
  skillProficiencies = {},
  saveValues = {},
  saveProficiencies = {},
}) {

  useEffect(() => {
    const hiddenFields = {
      armor_class: armorClass,
      hit_dice: hitDice,
      initiative,
      proficiency_bonus: proficiencyBonus,
      speed
    };
    Object.entries(hiddenFields).forEach(([key, val]) => {
      const input = document.getElementById(key);
      if (input) input.value = val;
    });
  }, [armorClass, hitDice, initiative, proficiencyBonus, speed]);

  return (
    <div className="preview-container">
      <h2 className="preview-title">Character Preview</h2>

      <div className="preview-basic">
        <p><b>Name:</b> {name}</p>
        <p><b>Level:</b> {level}</p>
        <p><b>HP:</b> {hp}</p>
        <p><b>Race:</b> {race}</p>
        <p><b>Class:</b> {klass}</p>
        <p><b>Background:</b> {background}</p>
        <p><b>Alignment:</b> {alignment}</p>
        <p><b>Proficiency Bonus:</b> {fmtMod(proficiencyBonus)}</p>
        <p><b>Initiative:</b> {fmtMod(initiative)}</p>
        <p><b>Armor Class:</b> {armorClass}</p>
        <p><b>Hit Dice:</b> 1d{hitDice}</p>
        <p><b>Speed:</b> {speed} ft</p>
      </div>

      {/* Stats */}
      <h3 className="preview-subtitle">Stats</h3>
      <ul className="preview-list">
        {Object.entries(stats).map(([k, v]) => (
          <li key={k}>{k.toUpperCase()}: {v}</li>
        ))}
      </ul>

      {/* Saving Throws */}
      <h3 className="preview-subtitle">Saving Throws</h3>
      <ul className="preview-list">
        {[
          ["strength", "Strength"],
          ["dexterity", "Dexterity"],
          ["constitution", "Constitution"],
          ["intelligence", "Intelligence"],
          ["wisdom", "Wisdom"],
          ["charisma", "Charisma"],
        ].map(([ab, label]) => {
          const total = saveValues?.[ab] ?? 0;
          const prof = !!saveProficiencies?.[ab];
          return (
            <li key={ab}>
              <b>{label}</b>: {fmtMod(total)} {prof && <span title="Proficient">★</span>}
            </li>
          );
        })}
      </ul>

      {/* Skills */}
      <h3 className="preview-subtitle">Skills</h3>
      <p className="preview-hint" style={{ marginTop: "-6px", fontStyle: "italic" }}>
      </p>
      <ul className="preview-list">
        {SKILL_ORDER.map(([key, label, abbr]) => {
          const total = skillValues?.[key] ?? 0;
          const prof = !!skillProficiencies?.[key];
          return (
            <li key={key}>
              <b>{label}</b> ({abbr}): {fmtMod(total)} {prof && <span title="Proficient">★</span>}
            </li>
          );
        })}
      </ul>

      {/* Features */}
      <h3 className="preview-subtitle">Features</h3>
      <ul className="preview-list">
        {features.filter(f => f).map((f, i) => <li key={i}>{f}</li>)}
      </ul>

      {/* Image */}
      {imageUrl && (
        <div className="preview-image">
          <h3 className="preview-subtitle">Image</h3>
          <img src={imageUrl} alt="Character" className="preview-character-img" />
        </div>
      )}

      {/* Spells */}
      <h3 className="preview-subtitle">Spells</h3>
      <ul className="preview-list">
        {spells.map((s, i) => (
          <li key={i}>
            <b>{s.spell_name}</b> (Lvl {s.spell_level}, {s.spell_school})<br />
            <i>Casting:</i> {s.casting_action}, <i>Range:</i> {s.range_area}, <i>Duration:</i> {s.spell_duration}
          </li>
        ))}
      </ul>

      {/* Equipment */}
      <h3 className="preview-subtitle">Weapons</h3>
      <ul className="preview-list">
        {weapons.map((w, i) => <li key={i}>{w.name} (Damage: {w.damage}, Weight: {w.weight}, Properties: {w.properties})</li>)}
      </ul>

      <h3 className="preview-subtitle">Armors</h3>
      <ul className="preview-list">
        {armors.map((a, i) => <li key={i}>{a.name} (AC: {a.armor_class}, Weight: {a.weight}, Properties: {a.properties})</li>)}
      </ul>

      <h3 className="preview-subtitle">Shields</h3>
      <ul className="preview-list">
        {shields.map((s, i) => <li key={i}>{s.name} (AC: {s.armor_class}, Weight: {s.weight}, Properties: {s.properties})</li>)}
      </ul>

      {/* Currency */}
      <h3 className="preview-subtitle">Currency</h3>
      <ul className="preview-list">
        {Object.entries(currency).map(([k, v]) => <li key={k}>{k.toUpperCase()}: {v}</li>)}
      </ul>

      {/* Story */}
      <h3 className="preview-subtitle">Story</h3>
      <p className="preview-text">{story}</p>

      {/* Inventory */}
      <h3 className="preview-subtitle">Inventory</h3>
      <p className="preview-text">{inventory}</p>

      <div className="preview-actions">
        <button
          type="button"
          className="preview-submit-btn"
          onClick={() => document.getElementById("hidden-submit").click()}>
          Create Character
        </button>
      </div>

      <ScrollButton />
    </div>
  );
}