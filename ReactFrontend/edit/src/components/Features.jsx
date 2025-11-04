import React, { useEffect, useState } from "react";
import fighterFeatures from "../features/fighter";
import wizardFeatures from "../features/wizard";
import clericFeatures from "../features/cleric";
import barbarianFeatures from "../features/barbarian";
import monkFeatures from "../features/monk";
import rangerFeatures from "../features/ranger";
import rogueFeatures from "../features/rogue";
import druidFeatures from "../features/druid";
import sorcererFeatures from "../features/sorcerer";
import warlockFeatures from "../features/warlock";
import paladinFeatures from "../features/paladin";
import bardFeatures from "../features/bard";

import feats from "../features/feat";

import ScrollButton from "./ScrollButton";

const featureMap = {
  Fighter: fighterFeatures,
  Wizard: wizardFeatures,
  Cleric: clericFeatures,
  Barbarian: barbarianFeatures,
  Monk: monkFeatures,
  Ranger: rangerFeatures,
  Rogue: rogueFeatures,
  Druid: druidFeatures,
  Sorcerer: sorcererFeatures,
  Warlock: warlockFeatures,
  Paladin: paladinFeatures,
  Bard: bardFeatures,
};


const escapeRegExp = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const hasUserChoice = (row) => {
  if (!row) return false;
  return row.split("+").some((seg) => {
    if (!seg.includes(":")) return false;
    const [, val = ""] = seg.split(":");
    return val.trim().length > 0;
  });
};

const getChoice = (row, key) => {
  if (!row) return "";
  const re = new RegExp(`${escapeRegExp(key)}:\\s*([^+]+)`);
  const m = row.match(re);
  return m ? m[1].trim() : "";
};

const upsertChoice = (row, key, value) => {
  const cleanRow = row || "";
  const seg = `${key}: ${value}`;
  const re = new RegExp(`${escapeRegExp(key)}:\\s*[^+]*`);
  if (re.test(cleanRow)) {
    return cleanRow.replace(re, seg);
  }
  if (cleanRow.trim().length === 0) return seg;
  return `${cleanRow}+${seg}`;
};

const extractChosenFeats = (featuresArr) => {
  const out = [];
  for (const row of featuresArr || []) {
    if (!row) continue;
    const re = /Feat:\s*([^+]+)/g;
    let m;
    while ((m = re.exec(row)) !== null) {
      const val = (m[1] || "").trim();
      if (val) out.push(val);
    }
  }
  return out;
};

export default function Features({ klass, level, features, setFeatures }) {
  const [groupedFeatures, setGroupedFeatures] = useState([]);

  useEffect(() => {
    if (!klass || !featureMap[klass]) {
      setGroupedFeatures([]);
      setFeatures((_) => Array(20).fill(""));
      return;
    }

    const featsForLvl = featureMap[klass].filter((f) => f.lvl <= level);

    const grouped = featsForLvl.reduce((acc, f) => {
      if (!acc[f.lvl]) acc[f.lvl] = [];
      acc[f.lvl].push(f);
      return acc;
    }, {});

    const combined = Object.entries(grouped).map(([lvl, featsAtLvl]) => ({
      lvl,
      features: featsAtLvl.map((f) => f.feature),
    }));

    setGroupedFeatures(combined);

    const baseline = combined.map((entry) =>
      entry.features
        .map((f) => {
          if (typeof f === "string") return f;
          if (typeof f === "object") {
            const key = Object.keys(f)[0];
            return `${key}:`;
          }
          return "";
        })
        .join("+")
    );

    while (baseline.length < 20) baseline.push("");

    setFeatures((prev) => {
      const prevArr = prev && prev.length ? prev : Array(20).fill("");
      const out = [...prevArr];
      for (let i = 0; i < 20; i++) {
        const prevRow = out[i] || "";
        const baseRow = baseline[i] || "";
        out[i] = hasUserChoice(prevRow) ? prevRow : baseRow;
      }
      return out;
    });
  }, [klass, level, setFeatures]);

  const handleChoice = (lvl, featureName, value) => {
    const idx = parseInt(lvl, 10) - 1;
    const copy = [...features];
    const row = copy[idx] || "";

    if (featureName === "Feat") {
      copy[idx] = upsertChoice(row, "Feat", value);
      setFeatures(copy);
      return;
    }

    copy[idx] = upsertChoice(row, featureName, value);
    setFeatures(copy);
  };

  const allFeatOptions = feats?.[0]?.feat || [];
  const getAvailableFeatsForRow = (rowValue) => {
    const chosenAll = extractChosenFeats(features);
    const current = getChoice(rowValue, "Feat");
    const chosenExceptCurrent = chosenAll.filter((x) => x !== current);
    return allFeatOptions.filter((opt) => !chosenExceptCurrent.includes(opt));
  };

  return (
    <div className="character-features">
      <h3 className="features-title">Character Features</h3>
      <div className="features-list">
        {groupedFeatures.map(({ lvl, features: featsAtLvl }) =>
          featsAtLvl.map((f, i) => {
            const row = features[lvl - 1] || "";

            if (typeof f === "string") {
              if (f === "Feat") {
                const availableFeats = getAvailableFeatsForRow(row);
                const currentFeat = getChoice(row, "Feat");

                return (
                  <div className="feature-row" key={`${lvl}-feat-${i}`}>
                    <div className="feature-lvl">Lvl {lvl}</div>
                    <div className="feature-content">
                      <label className="feature-label">Feat:</label>
                      <select
                        className="feature-select"
                        value={currentFeat || ""}
                        onChange={(e) => handleChoice(lvl, "Feat", e.target.value)}
                      >
                        <option value="">Select Feat</option>
                        {availableFeats.map((ft) => (
                          <option key={ft} value={ft}>
                            {ft}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                );
              }

              return (
                <div className="feature-row" key={`${lvl}-static-${i}`}>
                  <div className="feature-lvl">Lvl {lvl}</div>
                  <div className="feature-content">
                    <div className="feature-static">{f}</div>
                  </div>
                </div>
              );
            }

            if (typeof f === "object") {
              const featureName = Object.keys(f)[0];
              const options = f[featureName];

              const currentChoice = getChoice(row, featureName);

              return (
                <div className="feature-row" key={`${lvl}-${featureName}-${i}`}>
                  <div className="feature-lvl">Lvl {lvl}</div>
                  <div className="feature-content">
                    <label className="feature-label">{featureName}:</label>
                    <select
                      className="feature-select"
                      value={currentChoice || ""}
                      onChange={(e) => handleChoice(lvl, featureName, e.target.value)}
                    >
                      <option value="">Select {featureName}</option>
                      {options.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              );
            }

            return null;
          })
        )}
      </div>
      <ScrollButton />
    </div>
  );
}