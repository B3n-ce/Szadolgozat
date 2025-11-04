import React, { useState, useEffect } from "react";
import CharacterInfo from "./CharacterInfo";
import CharacterImage from "./CharacterImage";
import Features from "./Features";
import Spells from "./Spells";
import Equipment from "./Equipment";
import Story from "./Story";
import Preview from "./Preview";
import CharacterHeader from "./CharacterHeader";

const SKILLS = [
  { key: "acrobatics", label: "Acrobatics", ability: "dexterity" },
  { key: "animal_handling", label: "Animal Handling", ability: "wisdom" },
  { key: "arcane", label: "Arcana", ability: "intelligence" },
  { key: "athletics", label: "Athletics", ability: "strength" },
  { key: "deception", label: "Deception", ability: "charisma" },
  { key: "history", label: "History", ability: "intelligence" },
  { key: "insight", label: "Insight", ability: "wisdom" },
  { key: "intimidation", label: "Intimidation", ability: "charisma" },
  { key: "investigation", label: "Investigation", ability: "intelligence" },
  { key: "medicine", label: "Medicine", ability: "wisdom" },
  { key: "nature", label: "Nature", ability: "intelligence" },
  { key: "perception", label: "Perception", ability: "wisdom" },
  { key: "performance", label: "Performance", ability: "charisma" },
  { key: "persuasion", label: "Persuasion", ability: "charisma" },
  { key: "religion", label: "Religion", ability: "intelligence" },
  { key: "sleight_of_hand", label: "Sleight of Hand", ability: "dexterity" },
  { key: "stealth", label: "Stealth", ability: "dexterity" },
  { key: "survival", label: "Survival", ability: "wisdom" },
];

const CLASS_SAVES = {
  barbarian: ["strength", "constitution"],
  bard: ["dexterity", "charisma"],
  cleric: ["wisdom", "charisma"],
  druid: ["intelligence", "wisdom"],
  fighter: ["strength", "constitution"],
  monk: ["strength", "dexterity"],
  paladin: ["wisdom", "charisma"],
  ranger: ["strength", "dexterity"],
  rogue: ["dexterity", "intelligence"],
  sorcerer: ["constitution", "charisma"],
  warlock: ["wisdom", "charisma"],
  wizard: ["intelligence", "wisdom"],
};

function abilityMod(score) {
  const s = Number.isFinite(score) ? score : 10;
  return Math.floor((s - 10) / 2);
}

function isFeaturesComplete(features, level) {
  const upto = Math.max(0, Math.min(level, features.length));
  for (let i = 0; i < upto; i++) {
    const row = features[i] || "";
    if (!row) continue;
    const segments = row.split("+");
    for (const seg of segments) {
      if (seg.includes(":")) {
        const parts = seg.split(":");
        const value = (parts[1] || "").trim();
        if (!value) return false;
      }
    }
  }
  return true;
}

// --- MAIN ---
export default function Main() {
  const [step, setStep] = useState(0);

  const existingNamesRaw = (window.__CREATE_DATA__?.existingNames) || [];
  const normalize = (s) => String(s || "").trim().toLowerCase();
  const existingNamesSet = new Set(existingNamesRaw.map(normalize));

  const [name, setName] = useState("");
  const [level, setLevel] = useState(1);
  const [race, setRace] = useState("Human");
  const [klass, setKlass] = useState("Barbarian");
  const [background, setBackground] = useState("Acolyte");
  const [alignment, setAlignment] = useState("Neutral");
  const [hp, setHp] = useState(10);

  const [useManualHp, setUseManualHp] = useState(true);
  const [computedHp, setComputedHp] = useState(hp);

  const [stats, setStats] = useState({
    strength: 10,
    dexterity: 10,
    constitution: 10,
    intelligence: 10,
    wisdom: 10,
    charisma: 10,
  });

  const [proficiencyBonus, setProficiencyBonus] = useState(0);
  const [initiative, setInitiative] = useState(0);
  const [armorClass, setArmorClass] = useState(0);
  const [hitDice, setHitDice] = useState(0);
  const [speed, setSpeed] = useState(0);
  const [totalHp, setTotalHp] = useState(hp);

  const [skillProficiencies, setSkillProficiencies] = useState(
    SKILLS.reduce((a, s) => ({ ...a, [s.key]: false }), {})
  );
  const [skillValues, setSkillValues] = useState(
    SKILLS.reduce((a, s) => ({ ...a, [s.key]: 0 }), {})
  );
  const [saveProficiencies, setSaveProficiencies] = useState({
    strength: false, dexterity: false, constitution: false,
    intelligence: false, wisdom: false, charisma: false,
  });
  const [saveValues, setSaveValues] = useState({
    strength: 0, dexterity: 0, constitution: 0,
    intelligence: 0, wisdom: 0, charisma: 0,
  });

  const [features, setFeatures] = useState(Array(20).fill(""));
  const [imageUrl, setImageUrl] = useState("");
  const [story, setStory] = useState("");
  const [inventory, setInventory] = useState("");
  const [weapons, setWeapons] = useState([]);
  const [armors, setArmors] = useState([]);
  const [shields, setShields] = useState([]);
  const [spells, setSpells] = useState([]);
  const [currency, setCurrency] = useState({ copper: 0, silver: 0, gold: 0, platinum: 0 });

  useEffect(() => {
    // Proficiency
    const pb = 2 + Math.floor((level - 1) / 4);
    setProficiencyBonus(pb);

    // Initiative
    const dexMod = abilityMod(stats.dexterity);
    setInitiative(dexMod);

    // Hit Dice
    const classHitDiceMap = {
      barbarian: 12, bard: 8, cleric: 8, druid: 8, fighter: 10,
      monk: 8, paladin: 10, ranger: 10, rogue: 8,
      sorcerer: 6, warlock: 8, wizard: 6,
    };
    const hd = classHitDiceMap[(klass || "").toLowerCase()] || 6;
    setHitDice(hd);

    // Speed
    const raceSpeedMap = {
      human: 30, dwarf: 25, elf: 30, halfling: 25, gnome: 25,
      halfelf: 30, halforc: 30, tiefling: 30, dragonborn: 30,
    };
    const spd = raceSpeedMap[(race || "").toLowerCase()] || 30;
    setSpeed(spd);

    // Armorclass
    let ac = 10 + dexMod;
    if (armors.length > 0) {
      const armor = armors[0];
      if (armor.armor_class) {
        const dexCapMatch = String(armor.armor_class).match(/max (\d+)/i);
        const dexCap = dexCapMatch ? parseInt(dexCapMatch[1]) : Infinity;
        const baseAC = parseInt(armor.armor_class);
        ac = baseAC + Math.min(dexMod, dexCap);
      }
    }
    if (shields.length > 0) ac += parseInt(shields[0].armor_class || 0);
    setArmorClass(ac);

    //hp
    const conMod = abilityMod(stats.constitution);
    const avgGain = { 6: 4, 8: 5, 10: 6, 12: 7 }[hd] ?? Math.floor(hd / 2) + 1;
    const firstLevelHp = Math.max(hd + conMod, 1);
    const perLevelGain = Math.max(avgGain + conMod, 1);
    const autoHp = firstLevelHp + Math.max(0, level - 1) * perLevelGain;

    setComputedHp(autoHp);
    setTotalHp(useManualHp ? Math.max(0, Number(hp) || 0) : autoHp);
  }, [level, stats, armors, shields, klass, race, hp, useManualHp]);

  useEffect(() => {
    const defaults = CLASS_SAVES[(klass || "").toLowerCase()] || [];
    setSaveProficiencies(prev => {
      const pristine = Object.values(prev).every(v => !v);
      if (!pristine) return prev;
      const next = { ...prev };
      Object.keys(next).forEach(ab => { next[ab] = defaults.includes(ab); });
      return next;
    });
  }, [klass]);

  useEffect(() => {
    const newSkills = {};
    SKILLS.forEach(({ key, ability }) => {
      const mod = abilityMod(stats[ability]);
      newSkills[key] = mod + (skillProficiencies[key] ? proficiencyBonus : 0);
    });
    setSkillValues(newSkills);
  }, [stats, proficiencyBonus, skillProficiencies]);

  useEffect(() => {
    const newSaves = {};
    ["strength", "dexterity", "constitution", "intelligence", "wisdom", "charisma"].forEach(ab => {
      const mod = abilityMod(stats[ab]);
      newSaves[ab] = mod + (saveProficiencies[ab] ? proficiencyBonus : 0);
    });
    setSaveValues(newSaves);
  }, [stats, proficiencyBonus, saveProficiencies]);

  useEffect(() => {
    const hidden = {
      name, level, race, klass, background, alignment, hp: totalHp,
      armor_class: armorClass, hit_dice: hitDice, initiative, proficiency_bonus: proficiencyBonus, speed,
      image_URL: imageUrl, story_string: story, inventory_string: inventory,
      ...skillValues,
      ...Object.fromEntries(Object.entries(skillProficiencies).map(([k, v]) => [`${k}_p`, v])),
    };
    Object.entries(hidden).forEach(([k, v]) => {
      const el = document.getElementById(k);
      if (el) el.value = typeof v === "boolean" ? String(v) : v;
    });
  }, [name, level, race, klass, background, alignment, totalHp, armorClass, hitDice, initiative, proficiencyBonus, speed, imageUrl, story, inventory, skillValues, skillProficiencies]);

  useEffect(() => {
    const fields = {
      st_str: saveValues.strength, st_str_p: saveProficiencies.strength,
      st_dex: saveValues.dexterity, st_dex_p: saveProficiencies.dexterity,
      st_con: saveValues.constitution, st_con_p: saveProficiencies.constitution,
      st_int_save: saveValues.intelligence, st_int_save_p: saveProficiencies.intelligence,
      st_wis: saveValues.wisdom, st_wis_p: saveProficiencies.wisdom,
      st_cha: saveValues.charisma, st_cha_p: saveProficiencies.charisma,
    };
    Object.entries(fields).forEach(([id, val]) => {
      const el = document.getElementById(id);
      if (el) el.value = typeof val === "boolean" ? String(val) : val;
    });
  }, [saveValues, saveProficiencies]);

  useEffect(() => {
    Object.entries(stats).forEach(([k, v]) => {
      const el = document.getElementById(k);
      if (el) el.value = v;
    });
  }, [stats]);

  useEffect(() => {
    features.forEach((val, idx) => {
      const el = document.getElementById(`feature${idx + 1}`);
      if (el) el.value = val;
    });
  }, [features]);

  useEffect(() => {
    const el = document.getElementById("equipment");
    if (el) el.value = JSON.stringify({ weapons, armors, shields });
  }, [weapons, armors, shields]);

  useEffect(() => {
    const el = document.getElementById("spells");
    if (el) el.value = JSON.stringify(spells);
  }, [spells]);

  useEffect(() => {
    ["copper", "silver", "gold", "platinum"].forEach(c => {
      const el = document.getElementById(c);
      if (el) el.value = currency[c];
    });
  }, [currency]);

  const isNameDuplicate = existingNamesSet.has(normalize(name));
  const isCharacterInfoValid = name.trim() !== "" && !isNameDuplicate && Number(level) > 0;
  const isImageSelected = !!imageUrl;
  const isFeaturesValid = isFeaturesComplete(features, level);

  const isNextDisabled =
    (step === 0 && !isCharacterInfoValid) ||
    (step === 1 && !isImageSelected) ||
    (step === 2 && !isFeaturesValid) ||
    step === 6;

  const steps = [
    () => (
      <CharacterInfo
        name={name} setName={setName}
        level={level} setLevel={setLevel}
        hp={hp} setHp={setHp}
        race={race} setRace={setRace}
        klass={klass} setKlass={setKlass}
        background={background} setBackground={setBackground}
        alignment={alignment} setAlignment={setAlignment}
        stats={stats} setStats={setStats}
        useManualHp={useManualHp} setUseManualHp={setUseManualHp}
        computedHp={computedHp}
        skillProficiencies={skillProficiencies}
        setSkillProficiencies={setSkillProficiencies}
        skillValues={skillValues}
        proficiencyBonus={proficiencyBonus}
        saveProficiencies={saveProficiencies}
        setSaveProficiencies={setSaveProficiencies}
        saveValues={saveValues}
        existingNames={existingNamesRaw}
      />
    ),
    () => <CharacterImage imageUrl={imageUrl} setImageUrl={setImageUrl} />,
    () => <Features klass={klass} level={level} features={features} setFeatures={setFeatures} />,
    () => <Spells klass={klass} level={level} spells={spells} setSpells={setSpells} />,
    () => <Equipment weapons={weapons} setWeapons={setWeapons} armors={armors} setArmors={setArmors} shields={shields} setShields={setShields} currency={currency} setCurrency={setCurrency} />,
    () => <Story story={story} setStory={setStory} inventory={inventory} setInventory={setInventory} />,
    () => (
      <Preview
        name={name} level={level} hp={totalHp} race={race} klass={klass}
        background={background} alignment={alignment}
        stats={stats} imageUrl={imageUrl} features={features}
        spells={spells} weapons={weapons} armors={armors} shields={shields}
        currency={currency} story={story} inventory={inventory}
        armorClass={armorClass} hitDice={hitDice} initiative={initiative}
        proficiencyBonus={proficiencyBonus} speed={speed}
        skillValues={skillValues} skillProficiencies={skillProficiencies}
        saveValues={saveValues} saveProficiencies={saveProficiencies}
      />
    ),
  ];

  return (
    <div className="main-container">
      <CharacterHeader name={name} level={level} klass={klass} race={race} />
      <div className="step-container">{steps[step]()}</div>
      <div className="step-actions">
        <button
          type="button"
          className="btn-prev"
          onClick={() => setStep(s => Math.max(0, s - 1))}
          disabled={step === 0}
        >
          &lt;&lt; Previous
        </button>
        <button
          type="button"
          className="btn-next"
          onClick={() => setStep(s => Math.min(steps.length - 1, s + 1))}
          disabled={isNextDisabled}
          title={
            step === 1 && !isImageSelected
              ? "Válassz egy képet a továbblépéshez."
              : step === 2 && !isFeaturesValid
                ? "Minden kötelező feature-nél válassz értéket."
                : undefined
          }
        >
          Next &gt;&gt;
        </button>
      </div>
    </div>
  );
}
