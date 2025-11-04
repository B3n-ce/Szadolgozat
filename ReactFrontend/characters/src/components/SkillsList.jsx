import React from "react";

export default function SkillsList({ skills }) {
  if (!skills || skills.length === 0) return null;

  const allSkills = skills.flatMap(skill => [
    { name: "Acrobatics", value: skill.acrobatics, prof: skill.acrobatics_p },
    { name: "Animal Handling", value: skill.animal_handling, prof: skill.animal_handling_p },
    { name: "Arcane", value: skill.arcane, prof: skill.arcane_p },
    { name: "Athletics", value: skill.athletics, prof: skill.athletics_p },
    { name: "Deception", value: skill.deception, prof: skill.deception_p },
    { name: "History", value: skill.history, prof: skill.history_p },
    { name: "Insight", value: skill.insight, prof: skill.insight_p },
    { name: "Intimidation", value: skill.intimidation, prof: skill.intimidation_p },
    { name: "Investigation", value: skill.investigation, prof: skill.investigation_p },
    { name: "Medicine", value: skill.medicine, prof: skill.medicine_p },
    { name: "Nature", value: skill.nature, prof: skill.nature_p },
    { name: "Perception", value: skill.perception, prof: skill.perception_p },
    { name: "Performance", value: skill.performance, prof: skill.performance_p },
    { name: "Persuasion", value: skill.persuasion, prof: skill.persuasion_p },
    { name: "Religion", value: skill.religion, prof: skill.religion_p },
    { name: "Sleight of Hand", value: skill.sleight_of_hand, prof: skill.sleight_of_hand_p },
    { name: "Stealth", value: skill.stealth, prof: skill.stealth_p },
    { name: "Survival", value: skill.survival, prof: skill.survival_p },
  ]);

  const renderProf = (prof) =>
    prof && (prof === true || prof === "true" || prof === "Proficient" || prof === "Yes" || prof === "1")
      ? "★"
      : "";

  return (
    <div className="skills-list">
      <h4 className="skills-title">Skills</h4>
      <div className="skill-grid">
        {allSkills.map((skill, idx) => (
          <div key={idx} className="skill-item">
            <span className="skill-name">{skill.name}:</span>
            <span className="skill-value">
              {skill.value} {renderProf(skill.prof) && <span>({renderProf(skill.prof)})</span>}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}