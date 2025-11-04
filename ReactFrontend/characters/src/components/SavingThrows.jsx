import React from "react";

export default function SavingThrows({ throws }) {
  if (!throws || throws.length === 0) return null;

  const st = throws[0];

  const renderProf = (prof) =>
    prof && (prof === true || prof === "true" || prof === "Proficient" || prof === "Yes" || prof === "1")
      ? "★"
      : "";

  return (
    <div className="saving-throws-section">
      <h4 className="saving-throws-title">Saving Throws</h4>
      <div className="saving-throws-core">
        <p><strong>Strength:</strong> {st.str} {renderProf(st.str_p) && <span>({renderProf(st.str_p)})</span>}</p>
        <p><strong>Dexterity:</strong> {st.dex} {renderProf(st.dex_p) && <span>({renderProf(st.dex_p)})</span>}</p>
        <p><strong>Constitution:</strong> {st.con} {renderProf(st.con_p) && <span>({renderProf(st.con_p)})</span>}</p>
        <p><strong>Intelligence:</strong> {st.intelligence} {renderProf(st.intelligence_p) && <span>({renderProf(st.intelligence_p)})</span>}</p>
        <p><strong>Wisdom:</strong> {st.wis} {renderProf(st.wis_p) && <span>({renderProf(st.wis_p)})</span>}</p>
        <p><strong>Charisma:</strong> {st.cha} {renderProf(st.cha_p) && <span>({renderProf(st.cha_p)})</span>}</p>
      </div>
    </div>
  );
}
