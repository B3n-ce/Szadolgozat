import React from "react";

function fmtMod(n) {
  return n >= 0 ? `+${n}` : `${n}`;
}

export default function CharacterInfo({
  name, setName,
  level, setLevel,
  hp, setHp,
  race, setRace,
  klass, setKlass,
  background, setBackground,
  alignment, setAlignment,
  stats, setStats,
  skillProficiencies,
  setSkillProficiencies,
  skillValues,
  proficiencyBonus,
  useManualHp,
  setUseManualHp,
  computedHp,
  existingNames = [],
}) {
  const normalize = (s) => String(s || "").trim().toLowerCase();
  const isNameValid = name.trim() !== "";
  const isLevelValid = Number(level) >= 1 && Number(level) <= 20;

  const isDuplicateName = existingNames.some((n) => normalize(n) === normalize(name));

  const changeStat = (stat, delta) => {
    setStats((prev) => {
      const newValue = (prev[stat] || 0) + delta;
      return { ...prev, [stat]: Math.max(-30, Math.min(30, newValue)) };
    });
  };

  const rollStat = (stat) => {
    const rolls = [
      Math.floor(Math.random() * 6) + 1,
      Math.floor(Math.random() * 6) + 1,
      Math.floor(Math.random() * 6) + 1,
      Math.floor(Math.random() * 6) + 1,
    ];
    rolls.sort((a, b) => a - b);
    const total = rolls[1] + rolls[2] + rolls[3];
    setStats((prev) => ({ ...prev, [stat]: total }));
  };

  const toggleProf = (key) => {
    setSkillProficiencies((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="character-info">
      <h2 className="character-info-title">Character Information</h2>

      <div className="form-row">
        <div className="form-group">
          <label className="form-label">Name</label>
          <input
            className="form-input"
            maxLength={40}
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          {!isNameValid && <p className="form-error">Name is required.</p>}
          {isNameValid && isDuplicateName && (
            <p id="name-error" className="form-error">Character with this name already exists. Please choose another.</p>
          )}
        </div>

        <div className="form-group">
          <label className="form-label">Level</label>
          <input
            className="form-input"
            type="number"
            min={1}
            max={20}
            value={level}
            onChange={(e) =>
              setLevel(Math.min(20, Math.max(1, Number(e.target.value))))
            }
          />
          {!isLevelValid && (
            <p className="form-error">Level must be between 1 and 20.</p>
          )}
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label className="form-label">Race</label>
          <select
            className="form-select"
            value={race}
            onChange={(e) => setRace(e.target.value)}
          >
            <option>Human</option>
            <option>Elf</option>
            <option>Half-Elf</option>
            <option>Halfling</option>
            <option>Tiefling</option>
            <option>Half-Orc</option>
            <option>Gnome</option>
            <option>Dwarf</option>
            <option>Dragonborn</option>
          </select>
        </div>

        <div className="form-group">
          <label className="form-label">Class</label>
          <select
            className="form-select"
            value={klass}
            onChange={(e) => setKlass(e.target.value)}
          >
            <option>Barbarian</option>
            <option>Bard</option>
            <option>Cleric</option>
            <option>Druid</option>
            <option>Fighter</option>
            <option>Monk</option>
            <option>Paladin</option>
            <option>Ranger</option>
            <option>Rogue</option>
            <option>Sorcerer</option>
            <option>Warlock</option>
            <option>Wizard</option>
          </select>
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label className="form-label">Background</label>
          <select
            className="form-select"
            value={background}
            onChange={(e) => setBackground(e.target.value)}
          >
            <option>Acolyte</option>
            <option>Artisan</option>
            <option>Charlatan</option>
            <option>Criminal</option>
            <option>Entertainer</option>
            <option>Farmer</option>
            <option>Guard</option>
            <option>Guide</option>
            <option>Hermit</option>
            <option>Merchant</option>
            <option>Noble</option>
            <option>Sage</option>
            <option>Scribe</option>
            <option>Soldier</option>
            <option>Wayfarer</option>
          </select>
        </div>

        <div className="form-group">
          <label className="form-label">Alignment</label>
          <select
            className="form-select"
            value={alignment}
            onChange={(e) => setAlignment(e.target.value)}
          >
            <option>Lawful Good</option>
            <option>Neutral Good</option>
            <option>Chaotic Good</option>
            <option>Lawful Neutral</option>
            <option>Neutral</option>
            <option>Chaotic Neutral</option>
            <option>Lawful Evil</option>
            <option>Neutral Evil</option>
            <option>Chaotic Evil</option>
          </select>
        </div>

        <div className="form-group">
          <label className="form-label">HP Mode</label>
          <select
            className="form-select"
            value={useManualHp ? "manual" : "auto"}
            onChange={(e) => setUseManualHp(e.target.value === "manual")}
          >
            <option value="manual">Manual (use the field)</option>
            <option value="auto">Auto (5e average per level)</option>
          </select>
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label className="form-label">
            {useManualHp ? "HP (manual)" : "HP (auto, read-only)"}
          </label>
          <input
            className="form-input"
            type="number"
            min={0}
            value={useManualHp ? hp : computedHp}
            onChange={(e) => setHp(Math.max(0, Number(e.target.value)))}
            disabled={!useManualHp}
          />
        </div>
      </div>

      <h3 className="stats-title">Base Stats</h3>
      <div className="stats-container">
        {Object.keys(stats).map((s) => (
          <div key={s} className="stat-control">
            <label className="stat-label">
              {s.charAt(0).toUpperCase() + s.slice(1)}: {stats[s]}
            </label>
            <div style={{ display: "flex", gap: "4px", alignItems: "center" }}>
              <button
                type="button"
                className="stat-button"
                onClick={() => changeStat(s, -1)}
                disabled={stats[s] <= -30}
              >
                -
              </button>
              <button
                type="button"
                className="stat-button"
                onClick={() => changeStat(s, 1)}
                disabled={stats[s] >= 30}
              >
                +
              </button>
              <button
                type="button"
                className="stat-button"
                onClick={() => rollStat(s)}
                title="Dobd újra 4d6, legalacsonyabb eldobva"
              >
                Random
              </button>
            </div>
          </div>
        ))}
      </div>

      <h3 className="stats-title" style={{ marginTop: "1rem" }}>
        Skills & Proficiencies
      </h3>
      <div className="skills-grid">
        {Object.entries(skillProficiencies).map(([key, isProf]) => {
          const meta = {
            acrobatics: ["Acrobatics", "DEX"],
            animal_handling: ["Animal Handling", "WIS"],
            arcane: ["Arcana", "INT"],
            athletics: ["Athletics", "STR"],
            deception: ["Deception", "CHA"],
            history: ["History", "INT"],
            insight: ["Insight", "WIS"],
            intimidation: ["Intimidation", "CHA"],
            investigation: ["Investigation", "INT"],
            medicine: ["Medicine", "WIS"],
            nature: ["Nature", "INT"],
            perception: ["Perception", "WIS"],
            performance: ["Performance", "CHA"],
            persuasion: ["Persuasion", "CHA"],
            religion: ["Religion", "INT"],
            sleight_of_hand: ["Sleight of Hand", "DEX"],
            stealth: ["Stealth", "DEX"],
            survival: ["Survival", "WIS"],
          }[key];

          const total = skillValues?.[key] ?? 0;

          return (
            <label key={key} className="skill-item">
              <input
                type="checkbox"
                checked={!!isProf}
                onChange={() => toggleProf(key)}
              />
              <span className="skill-name">
                {meta?.[0]} ({meta?.[1]})
              </span>
              <span className="skill-total">{fmtMod(total)}</span>
              {isProf && (
                <span className="skill-pb">PB {fmtMod(proficiencyBonus)}</span>
              )}
            </label>
          );
        })}
      </div>
    </div>
  );
}