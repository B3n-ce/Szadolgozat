// utils/skills.js
export const calculateSkills = (stats, proficiencyBonus, skillProficiencies) => {
  // skillProficiencies: { acrobatics: true, animal_handling: false, ... }
  
  const mod = (stat) => Math.floor((stat - 10) / 2);

  return {
    acrobatics: mod(stats.dexterity) + (skillProficiencies.acrobatics ? proficiencyBonus : 0),
    acrobatics_p: skillProficiencies.acrobatics || false,

    animal_handling: mod(stats.wisdom) + (skillProficiencies.animal_handling ? proficiencyBonus : 0),
    animal_handling_p: skillProficiencies.animal_handling || false,

    arcane: mod(stats.intelligence) + (skillProficiencies.arcane ? proficiencyBonus : 0),
    arcane_p: skillProficiencies.arcane || false,

    athletics: mod(stats.strength) + (skillProficiencies.athletics ? proficiencyBonus : 0),
    athletics_p: skillProficiencies.athletics || false,

    deception: mod(stats.charisma) + (skillProficiencies.deception ? proficiencyBonus : 0),
    deception_p: skillProficiencies.deception || false,

    history: mod(stats.intelligence) + (skillProficiencies.history ? proficiencyBonus : 0),
    history_p: skillProficiencies.history || false,

    insight: mod(stats.wisdom) + (skillProficiencies.insight ? proficiencyBonus : 0),
    insight_p: skillProficiencies.insight || false,

    intimidation: mod(stats.charisma) + (skillProficiencies.intimidation ? proficiencyBonus : 0),
    intimidation_p: skillProficiencies.intimidation || false,

    investigation: mod(stats.intelligence) + (skillProficiencies.investigation ? proficiencyBonus : 0),
    investigation_p: skillProficiencies.investigation || false,

    medicine: mod(stats.wisdom) + (skillProficiencies.medicine ? proficiencyBonus : 0),
    medicine_p: skillProficiencies.medicine || false,

    nature: mod(stats.intelligence) + (skillProficiencies.nature ? proficiencyBonus : 0),
    nature_p: skillProficiencies.nature || false,

    perception: mod(stats.wisdom) + (skillProficiencies.perception ? proficiencyBonus : 0),
    perception_p: skillProficiencies.perception || false,

    performance: mod(stats.charisma) + (skillProficiencies.performance ? proficiencyBonus : 0),
    performance_p: skillProficiencies.performance || false,

    persuasion: mod(stats.charisma) + (skillProficiencies.persuasion ? proficiencyBonus : 0),
    persuasion_p: skillProficiencies.persuasion || false,

    religion: mod(stats.intelligence) + (skillProficiencies.religion ? proficiencyBonus : 0),
    religion_p: skillProficiencies.religion || false,

    sleight_of_hand: mod(stats.dexterity) + (skillProficiencies.sleight_of_hand ? proficiencyBonus : 0),
    sleight_of_hand_p: skillProficiencies.sleight_of_hand || false,

    stealth: mod(stats.dexterity) + (skillProficiencies.stealth ? proficiencyBonus : 0),
    stealth_p: skillProficiencies.stealth || false,

    survival: mod(stats.wisdom) + (skillProficiencies.survival ? proficiencyBonus : 0),
    survival_p: skillProficiencies.survival || false,
  };
};
