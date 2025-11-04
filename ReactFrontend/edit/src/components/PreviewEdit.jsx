import React, { useEffect } from "react";
import ScrollButton from "./ScrollButton";

const fmt = (n) => (Number(n) >= 0 ? `+${Number(n)}` : `${Number(n)}`);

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

export default function PreviewEdit({
  name, level, hp, race, klass, background, alignment,
  stats = {}, imageUrl, features = [], spells = [], weapons = [], armors = [], shields = [],
  story, armorClass, hitDice, initiative, proficiencyBonus, speed,
  skillValues = {}, skillProficiencies = {},
  saveValues = {}, saveProficiencies = {},
}) {
  useEffect(() => {
    const hidden = { armor_class: armorClass, hit_dice: hitDice, initiative, proficiency_bonus: proficiencyBonus, speed };
    Object.entries(hidden).forEach(([k, v]) => {
      const el = document.getElementById(k);
      if (el) el.value = v;
    });
  }, [armorClass, hitDice, initiative, proficiencyBonus, speed]);

  const handleSubmit = () => document.getElementById("hidden-submit")?.click();

  return (
    <div className="preview-container">
      <h2 className="preview-title">Character Preview (Edit)</h2>

      <div className="preview-basic">
        <p><b>Name:</b> {name}</p>
        <p><b>Level:</b> {level}</p>
        <p><b>HP:</b> {hp}</p>
        <p><b>Race:</b> {race}</p>
        <p><b>Class:</b> {klass}</p>
        <p><b>Background:</b> {background}</p>
        <p><b>Alignment:</b> {alignment}</p>
        <p><b>Proficiency Bonus:</b> {fmt(proficiencyBonus)}</p>
        <p><b>Initiative:</b> {fmt(initiative)}</p>
        <p><b>Armor Class:</b> {armorClass}</p>
        <p><b>Hit Dice:</b> 1d{hitDice}</p>
        <p><b>Speed:</b> {speed} ft</p>
      </div>

      <h3 className="preview-subtitle">Stats</h3>
      <ul className="preview-list">
        {Object.entries(stats || {}).map(([k, v]) => (
          <li key={k}>{k.toUpperCase()}: {v}</li>
        ))}
      </ul>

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
          const total = Number(saveValues?.[ab] ?? 0);
          const prof = !!saveProficiencies?.[ab];
          return (
            <li key={ab}>
              <b>{label}</b>: {fmt(total)} {prof && <span title="Proficient">★</span>}
            </li>
          );
        })}
      </ul>

      <h3 className="preview-subtitle">Skills</h3>
      <ul className="preview-list">
        {SKILL_ORDER.map(([key, label, abbr]) => {
          const total = Number(skillValues?.[key] ?? 0);
          const prof = !!skillProficiencies?.[key];
          return (
            <li key={key}>
              <b>{label}</b> ({abbr}): {fmt(total)} {prof && <span title="Proficient">★</span>}
            </li>
          );
        })}
      </ul>

      <h3 className="preview-subtitle">Features</h3>
      <ul className="preview-list">
        {(features || []).filter(Boolean).map((f, i) => <li key={i}>{f}</li>)}
      </ul>

      {imageUrl && (
        <>
          <h3 className="preview-subtitle">Image</h3>
          <img src={imageUrl} alt="Character" className="preview-character-img" />
        </>
      )}

      <h3 className="preview-subtitle">Spells</h3>
      <ul className="preview-list">
        {(spells || []).map((s, i) => (
          <li key={i}>
            <b>{s.spell_name}</b> (Lvl {s.spell_level}, {s.spell_school}) — {s.casting_action}, {s.range_area}, {s.spell_duration}
          </li>
        ))}
      </ul>

      <h3 className="preview-subtitle">Weapons</h3>
      <ul className="preview-list">
        {(weapons || []).map((w, i) => (
          <li key={i}>{w.name} — {w.damage} — {w.weight} — {w.properties}</li>
        ))}
      </ul>

      <h3 className="preview-subtitle">Armors</h3>
      <ul className="preview-list">
        {(armors || []).map((a, i) => (
          <li key={i}>{a.name} — AC {a.armor_class} — {a.weight} — {a.properties}</li>
        ))}
      </ul>

      <h3 className="preview-subtitle">Shields</h3>
      <ul className="preview-list">
        {(shields || []).map((s, i) => (
          <li key={i}>{s.name} — AC {s.armor_class} — {s.weight} — {s.properties}</li>
        ))}
      </ul>

      <h3 className="preview-subtitle">Story</h3>
      <p className="preview-text">{story}</p>

      <div className="preview-actions">
        <button type="button" className="preview-submit-btn" onClick={handleSubmit}>
          Update Character
        </button>
      </div>

      <ScrollButton />
    </div>
  );
}
