import React, { useState, useEffect } from "react";
import CharacterInfo from "./CharacterInfo";
import CharacterImage from "./CharacterImage";
import Features from "./Features";
import Spells from "./Spells";
import Equipment from "./Equipment";
import Story from "./Story";
import PreviewEdit from "./PreviewEdit";
import CharacterHeader from "./CharacterHeader";

const abilityMod = (s) => Math.floor(((Number.isFinite(+s) ? +s : 10) - 10) / 2);
const norm = (v) => String(v || "").toLowerCase().replace(/[^a-z]/g, "");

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

function equipServerToClient(equipments) {
  const weapons = (equipments?.weapons || []).map((w) => ({
    name: w.weapon_name ?? w.name ?? "",
    damage: w.damage ?? "",
    weight: String(w.weight ?? ""),
    properties: w.properties ?? "",
  }));
  const armors = (equipments?.armors || []).map((a) => ({
    name: a.armor_name ?? a.name ?? "",
    armor_class: a.ac ?? a.armor_class ?? "",
    weight: String(a.weight ?? ""),
    properties: a.properties ?? "",
  }));
  const shields = (equipments?.shields || []).map((s) => ({
    name: s.shield_name ?? s.name ?? "",
    armor_class: s.ac ?? s.armor_class ?? "",
    weight: String(s.weight ?? ""),
    properties: s.properties ?? "",
  }));
  return { weapons, armors, shields };
}

function equipClientToServer({ weapons, armors, shields }) {
  return JSON.stringify({
    weapons: (weapons || []).map((w) => ({
      weapon_name: w.name,
      damage: w.damage,
      weight: String(w.weight ?? ""),
      properties: w.properties,
    })),
    armors: (armors || []).map((a) => ({
      armor_name: a.name,
      ac: a.armor_class,
      weight: String(a.weight ?? ""),
      properties: a.properties,
    })),
    shields: (shields || []).map((s) => ({
      shield_name: s.name,
      ac: s.armor_class,
      weight: String(s.weight ?? ""),
      properties: s.properties,
    })),
  });
}

function featuresEntityToArray(f) {
  if (!f) return Array(20).fill("");
  return [
    f.egy, f.ketto, f.harom, f.negy, f.ot,
    f.hat, f.het, f.nyolc, f.kilenc, f.tiz,
    f.tizenegy, f.tizenkette, f.tizenharom, f.tizennegy, f.tizenot,
    f.tizenhat, f.tizenhet, f.tizennyolc, f.tizenkilenc, f.husz,
  ].map((x) => x || "");
}

function spellsServerToClient(list) {
  return (list || []).map((s) => ({
    spell_name: s.spell_name,
    casting_action: s.casting_action,
    range_area: s.range_area,
    spell_school: s.spell_school,
    spell_level: s.spell_level,
    spell_duration: s.spell_duration,
    spell_description: s.spell_description ?? "spell",
  }));
}

export default function MainEdit() {
  const init = window.__EDIT_DATA__ || {};
  const char = init.character || {};
  const serverSkills = init.skills || null;
  const serverST = init.savingThrows || null;

  const [step, setStep] = useState(0);

  const [name, setName] = useState(char.name || "");
  const [level, setLevel] = useState(char.level || 1);
  const [race, setRace] = useState(char.race || "Human");
  const [klass, setKlass] = useState(char.klass || "Barbarian");
  const [background, setBackground] = useState(char.background || "Acolyte");
  const [alignment, setAlignment] = useState(char.alignment || "Neutral");
  const [hp, setHp] = useState(char.hp || 10);

  const [useManualHp, setUseManualHp] = useState(true);
  const [computedHp, setComputedHp] = useState(hp);

  const [stats, setStats] = useState({
    strength: char.strength ?? 10,
    dexterity: char.dexterity ?? 10,
    constitution: char.constitution ?? 10,
    intelligence: char.intelligence ?? 10,
    wisdom: char.wisdom ?? 10,
    charisma: char.charisma ?? 10,
  });

  const [proficiencyBonus, setProficiencyBonus] = useState(char.proficiency_bonus ?? 0);
  const [initiative, setInitiative] = useState(char.initiative ?? 0);
  const [armorClass, setArmorClass] = useState(char.armor_class ?? 10);
  const [hitDice, setHitDice] = useState(char.hit_dice ?? 6);
  const [speed, setSpeed] = useState(char.speed ?? 30);
  const [totalHp, setTotalHp] = useState(char.hp ?? 10);

  const [skillProficiencies, setSkillProficiencies] = useState(
    SKILLS.reduce((a, s) => {
      const p = serverSkills ? !!serverSkills[`${s.key}_p`] : false;
      return { ...a, [s.key]: p };
    }, {})
  );
  const [skillValues, setSkillValues] = useState(
    SKILLS.reduce((a, s) => {
      const v = serverSkills ? Number(serverSkills[s.key] ?? 0) : 0;
      return { ...a, [s.key]: v };
    }, {})
  );
  const [saveProficiencies, setSaveProficiencies] = useState({
    strength: !!(serverST && serverST.str_p),
    dexterity: !!(serverST && serverST.dex_p),
    constitution: !!(serverST && serverST.con_p),
    intelligence: !!(serverST && serverST.intelligence_p),
    wisdom: !!(serverST && serverST.wis_p),
    charisma: !!(serverST && serverST.cha_p),
  });
  const [saveValues, setSaveValues] = useState({
    strength: Number(serverST?.str ?? 0),
    dexterity: Number(serverST?.dex ?? 0),
    constitution: Number(serverST?.con ?? 0),
    intelligence: Number(serverST?.intelligence ?? 0),
    wisdom: Number(serverST?.wis ?? 0),
    charisma: Number(serverST?.cha ?? 0),
  });

  const [features, setFeatures] = useState(featuresEntityToArray(init.features));
  const [imageUrl, setImageUrl] = useState(char.image_URL || "");
  const [story, setStory] = useState(init.story || "");

  const equipInit = equipServerToClient(init.equipments);
  const [weapons, setWeapons] = useState(equipInit.weapons);
  const [armors, setArmors] = useState(equipInit.armors);
  const [shields, setShields] = useState(equipInit.shields);

  const [spells, setSpells] = useState(spellsServerToClient(init.spells || []));

  useEffect(() => {
    const pb = 2 + Math.floor((level - 1) / 4);
    setProficiencyBonus(pb);

    const dexMod = abilityMod(stats.dexterity);
    setInitiative(dexMod);

    const classHitDiceMap = {
      barbarian: 12, bard: 8, cleric: 8, druid: 8, fighter: 10,
      monk: 8, paladin: 10, ranger: 10, rogue: 8,
      sorcerer: 6, warlock: 8, wizard: 6,
    };
    const hd = classHitDiceMap[norm(klass)] || classHitDiceMap[(klass || "").toLowerCase()] || 6;
    setHitDice(hd);

    const raceSpeedMap = {
      human: 30, dwarf: 25, elf: 30, halfling: 25, gnome: 25,
      halfelf: 30, halforc: 30, tiefling: 30, dragonborn: 30,
    };
    const spd = raceSpeedMap[norm(race)] ?? 30;
    setSpeed(spd);

    let ac = 10 + dexMod;
    if (armors.length > 0) {
      const armor = armors[0];
      if (armor.armor_class) {
        const dexCapMatch = String(armor.armor_class).match(/max (\d+)/i);
        const dexCap = dexCapMatch ? parseInt(dexCapMatch[1]) : Infinity;
        const baseAC = parseInt(armor.armor_class);
        if (!isNaN(baseAC)) ac = baseAC + Math.min(dexMod, dexCap);
      }
    }
    if (shields.length > 0) ac += parseInt(shields[0].armor_class || 0);
    setArmorClass(ac);

    const conMod = abilityMod(stats.constitution);
    const avgGain = { 6: 4, 8: 5, 10: 6, 12: 7 }[hd] ?? Math.floor(hd / 2) + 1;
    const firstLevelHp = Math.max(hd + conMod, 1);
    const perLevelGain = Math.max(avgGain + conMod, 1);
    const autoHp = firstLevelHp + Math.max(0, level - 1) * perLevelGain;

    setComputedHp(autoHp);
    setTotalHp(useManualHp ? Math.max(0, Number(hp) || 0) : autoHp);
  }, [level, stats, armors, shields, klass, race, hp, useManualHp]);

  useEffect(() => {
    const nv = {};
    SKILLS.forEach(({ key, ability }) => {
      const mod = abilityMod(stats[ability]);
      nv[key] = mod + (skillProficiencies[key] ? proficiencyBonus : 0);
    });
    setSkillValues(nv);
  }, [stats, proficiencyBonus, skillProficiencies]);

  useEffect(() => {
    const nv = {};
    ["strength", "dexterity", "constitution", "intelligence", "wisdom", "charisma"].forEach((ab) => {
      const mod = abilityMod(stats[ab]);
      nv[ab] = mod + (saveProficiencies[ab] ? proficiencyBonus : 0);
    });
    setSaveValues(nv);
  }, [stats, proficiencyBonus, saveProficiencies]);

  useEffect(() => {
    const hidden = {
      name, level, race, klass, background, alignment,
      hp: totalHp, armor_class: armorClass, hit_dice: hitDice, initiative,
      proficiency_bonus: proficiencyBonus, speed,
      image_URL: imageUrl,
      story,
    };
    Object.entries(hidden).forEach(([k, v]) => {
      const el = document.getElementById(k);
      if (el) el.value = typeof v === "boolean" ? String(v) : v;
    });
  }, [name, level, race, klass, background, alignment, totalHp, armorClass, hitDice, initiative, proficiencyBonus, speed, imageUrl, story]);

  useEffect(() => {
    const fields = {
      strength: stats.strength,
      dexterity: stats.dexterity,
      constitution: stats.constitution,
      intelligence: stats.intelligence,
      wisdom: stats.wisdom,
      charisma: stats.charisma,
    };
    Object.entries(fields).forEach(([id, val]) => {
      const el = document.getElementById(id);
      if (el) el.value = val;
    });
  }, [stats]);

  useEffect(() => {
    features.forEach((val, idx) => {
      const el = document.getElementById(`feature${idx + 1}`);
      if (el) el.value = val ?? "";
    });
  }, [features]);

  useEffect(() => {
    const el = document.getElementById("equipmentJson");
    if (el) el.value = equipClientToServer({ weapons, armors, shields });
  }, [weapons, armors, shields]);

  useEffect(() => {
    const el = document.getElementById("spells");
    if (el) el.value = JSON.stringify(spells || []);
  }, [spells]);

  useEffect(() => {
    Object.entries(skillValues).forEach(([k, v]) => {
      const el = document.getElementById(k);
      if (el) el.value = v;
    });
    Object.entries(skillProficiencies).forEach(([k, p]) => {
      const el = document.getElementById(`${k}_p`);
      if (el) el.value = String(!!p);
    });
  }, [skillValues, skillProficiencies]);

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

  const isCharacterInfoValid = name.trim() !== "" && Number(level) > 0;
  const isImageSelected = !!imageUrl;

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
      />
    ),
    () => <CharacterImage imageUrl={imageUrl} setImageUrl={setImageUrl} />,
    () => <Features klass={klass} level={level} features={features} setFeatures={setFeatures} />,
    () => <Spells klass={klass} level={level} spells={spells} setSpells={setSpells} />,
    () => (
      <Equipment
        weapons={weapons} setWeapons={setWeapons}
        armors={armors} setArmors={setArmors}
        shields={shields} setShields={setShields}
        currency={{}} setCurrency={() => { }}
      />
    ),
    () => <Story story={story} setStory={setStory} inventory={""} setInventory={() => { }} />,
    () => (
      <PreviewEdit
        name={name} level={level} hp={totalHp} race={race} klass={klass}
        background={background} alignment={alignment}
        stats={stats} imageUrl={imageUrl} features={features}
        spells={spells} weapons={weapons} armors={armors} shields={shields}
        story={story}
        armorClass={armorClass} hitDice={hitDice} initiative={initiative}
        proficiencyBonus={proficiencyBonus} speed={speed}
        skillValues={skillValues}
        skillProficiencies={skillProficiencies}
        saveValues={saveValues}
        saveProficiencies={saveProficiencies}
      />
    ),
  ];

  const isNextDisabled =
    (step === 0 && !isCharacterInfoValid) ||
    (step === 1 && !isImageSelected) ||
    step === 6;

  return (
    <div className="main-container">
      <CharacterHeader name={name} level={level} klass={klass} race={race} />
      <div className="step-container">{steps[step]()}</div>
      <div className="step-actions">
        <button
          type="button"
          className="btn-prev"
          onClick={() => setStep((s) => Math.max(0, s - 1))}
          disabled={step === 0}
        >
          &lt;&lt; Previous
        </button>
        <button
          type="button"
          className="btn-next"
          onClick={() => setStep((s) => Math.min(steps.length - 1, s + 1))}
          disabled={isNextDisabled}
        >
          Next &gt;&gt;
        </button>
      </div>
    </div>
  );
}