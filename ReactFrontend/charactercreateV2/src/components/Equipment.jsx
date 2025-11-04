import React from "react";
import weaponsList from "../inventory/weapons";
import armorsList from "../inventory/armors";
import shieldsList from "../inventory/shields";

const splitBaseAndIndex = (name = "") => {
  const m = String(name).match(/^(.*)\s\((\d+)\)$/);
  if (!m) return [name.trim(), null];
  return [m[1].trim(), parseInt(m[2], 10)];
};

const makeUniqueName = (baseName, items, selfIndex = -1) => {
  if (!baseName) return "";
  const base = splitBaseAndIndex(baseName)[0];
  let maxIdx = 0;
  items.forEach((it, i) => {
    if (i === selfIndex) return;
    const [b, idx] = splitBaseAndIndex(it?.name || "");
    if (b === base) {
      if (!idx) {
        maxIdx = Math.max(maxIdx, 1);
      } else {
        maxIdx = Math.max(maxIdx, idx);
      }
    }
  });
  if (maxIdx === 0) return base;
  return `${base} (${maxIdx + 1})`;
};

const setItemFields = (setFn, index, fields) =>
  setFn((prev) =>
    prev.map((item, i) => (i === index ? { ...item, ...fields } : item))
  );

const onlyIntString = (v) => String(v).replace(/[^\d]/g, "");

export default function Equipment({
  weapons, setWeapons,
  armors, setArmors,
  shields, setShields,
  currency, setCurrency
}) {
  const addItem = (setFn, item) => setFn((prev) => [...prev, item]);
  const updateItem = (setFn, index, field, value) =>
    setFn((prev) =>
      prev.map((item, i) => (i === index ? { ...item, [field]: value } : item))
    );
  const removeItem = (setFn, index) =>
    setFn((prev) => prev.filter((_, i) => i !== index));

  const changeCurrency = (type, delta) => {
    setCurrency((prev) => ({
      ...prev,
      [type]: Math.max(0, (prev[type] || 0) + delta),
    }));
  };

  const handleWeaponSelect = (i, value) => {
    if (value === "custom") {
      setItemFields(setWeapons, i, { name: "", damage: "", weight: "", properties: "" });
      return;
    }
    const chosen = weaponsList.find((w) => w.name === value);
    if (chosen) {
      const unique = makeUniqueName(chosen.name, weapons, i);
      setItemFields(setWeapons, i, {
        name: unique,
        damage: chosen.damage,
        weight: chosen.weight,
        properties: chosen.property || "",
      });
    }
  };

  const handleWeaponNameChange = (i, raw) => {
    const unique = makeUniqueName(raw, weapons, i);
    updateItem(setWeapons, i, "name", unique);
  };

  const handleArmorSelect = (i, value) => {
    if (value === "custom") {
      setItemFields(setArmors, i, { name: "", armor_class: "", weight: "", properties: "" });
      return;
    }
    const chosen = armorsList.find((a) => a.name === value);
    if (chosen) {
      const unique = makeUniqueName(chosen.name, armors, i);
      setItemFields(setArmors, i, {
        name: unique,
        armor_class: chosen.armorclass,
        weight: chosen.weight,
        properties: chosen.property || "",
      });
    }
  };

  const handleArmorNameChange = (i, raw) => {
    const unique = makeUniqueName(raw, armors, i);
    updateItem(setArmors, i, "name", unique);
  };

  const handleShieldSelect = (i, value) => {
    if (value === "custom") {
      setItemFields(setShields, i, { name: "", armor_class: "", weight: "", properties: "" });
      return;
    }
    const chosen = shieldsList.find((s) => s.name === value);
    if (chosen) {
      const unique = makeUniqueName(chosen.name, shields, i);
      setItemFields(setShields, i, {
        name: unique,
        armor_class: chosen.armorclass,
        weight: chosen.weight,
        properties: chosen.property || "",
      });
    }
  };

  const handleShieldNameChange = (i, raw) => {
    const unique = makeUniqueName(raw, shields, i);
    updateItem(setShields, i, "name", unique);
  };

  return (
    <div className="equipment-section">
      <h3 className="equipment-title">Weapons</h3>
      {weapons.map((w, i) => (
        <div key={i} className="equipment-item weapon-item">
          <select
            className="equipment-select"
            value={weaponsList.some((wl) => wl.name === splitBaseAndIndex(w.name)[0]) ? splitBaseAndIndex(w.name)[0] : "custom"}
            onChange={(e) => handleWeaponSelect(i, e.target.value)}
          >
            <option value="custom">-- Custom --</option>
            {weaponsList.map((wl) => (
              <option key={wl.name} value={wl.name}>{wl.name}</option>
            ))}
          </select>
          <input
            className="equipment-input"
            placeholder="Name"
            value={w.name}
            onChange={(e) => handleWeaponNameChange(i, e.target.value)}
          />
          <input
            className="equipment-input"
            placeholder="Damage"
            value={w.damage}
            onChange={(e) => updateItem(setWeapons, i, "damage", e.target.value)}
          />
          <input
            className="equipment-input"
            placeholder="Weight (lb)"
            type="text"
            value={w.weight}
            onChange={(e) =>
              updateItem(setWeapons, i, "weight", onlyIntString(e.target.value))
            }
          />
          <input
            className="equipment-input"
            placeholder="Properties"
            value={w.properties}
            onChange={(e) => updateItem(setWeapons, i, "properties", e.target.value)}
          />
          <button type="button" className="equipment-remove-btn" onClick={() => removeItem(setWeapons, i)}>Remove</button>
        </div>
      ))}
      <button
        type="button"
        className="equipment-add-btn"
        onClick={() => addItem(setWeapons, { name: "", damage: "", weight: "", properties: "" })}
        disabled={weapons.length >= 5}
      >
        Add Weapon
      </button>

      <h3 className="equipment-title">Armors</h3>
      {armors.map((a, i) => (
        <div key={i} className="equipment-item armor-item">
          <select
            className="equipment-select"
            value={armorsList.some((al) => al.name === splitBaseAndIndex(a.name)[0]) ? splitBaseAndIndex(a.name)[0] : "custom"}
            onChange={(e) => handleArmorSelect(i, e.target.value)}
          >
            <option value="custom">-- Custom --</option>
            {armorsList.map((al) => (
              <option key={al.name} value={al.name}>{al.name}</option>
            ))}
          </select>
          <input
            className="equipment-input"
            placeholder="Name"
            value={a.name}
            onChange={(e) => handleArmorNameChange(i, e.target.value)}
          />
          <input
            className="equipment-input"
            placeholder="Armor Class"
            value={a.armor_class}
            onChange={(e) => updateItem(setArmors, i, "armor_class", e.target.value)}
          />
          <input
            className="equipment-input"
            placeholder="Weight (lb)"
            type="text"
            inputMode="numeric"
            value={a.weight}
            onChange={(e) =>
              updateItem(setArmors, i, "weight", onlyIntString(e.target.value))
            }
          />
          <input
            className="equipment-input"
            placeholder="Properties"
            value={a.properties}
            onChange={(e) => updateItem(setArmors, i, "properties", e.target.value)}
          />
          <button type="button" className="equipment-remove-btn" onClick={() => removeItem(setArmors, i)}>Remove</button>
        </div>
      ))}
      <button
        type="button"
        className="equipment-add-btn"
        onClick={() => addItem(setArmors, { name: "", armor_class: "", weight: "", properties: "" })}
        disabled={armors.length >= 3}
      >
        Add Armor
      </button>

      <h3 className="equipment-title">Shields</h3>
      {shields.map((s, i) => (
        <div key={i} className="equipment-item shield-item">
          <select
            className="equipment-select"
            value={shieldsList.some((sl) => sl.name === splitBaseAndIndex(s.name)[0]) ? splitBaseAndIndex(s.name)[0] : "custom"}
            onChange={(e) => handleShieldSelect(i, e.target.value)}
          >
            <option value="custom">-- Custom --</option>
            {shieldsList.map((sl) => (
              <option key={sl.name} value={sl.name}>{sl.name}</option>
            ))}
          </select>
          <input
            className="equipment-input"
            placeholder="Name"
            value={s.name}
            onChange={(e) => handleShieldNameChange(i, e.target.value)}
          />
          <input
            className="equipment-input"
            placeholder="Armor Class"
            value={s.armor_class}
            onChange={(e) => updateItem(setShields, i, "armor_class", e.target.value)}
          />
          <input
            className="equipment-input"
            placeholder="Weight (lb)"
            type="text"
            inputMode="numeric"
            value={s.weight}
            onChange={(e) =>
              updateItem(setShields, i, "weight", onlyIntString(e.target.value))
            }
          />
          <input
            className="equipment-input"
            placeholder="Properties"
            value={s.properties}
            onChange={(e) => updateItem(setShields, i, "properties", e.target.value)}
          />
          <button type="button" className="equipment-remove-btn" onClick={() => removeItem(setShields, i)}>Remove</button>
        </div>
      ))}
      <button
        type="button"
        className="equipment-add-btn"
        onClick={() => addItem(setShields, { name: "", armor_class: "", weight: "", properties: "" })}
        disabled={shields.length >= 3}
      >
        Add Shield
      </button>

      <h3 className="equipment-title">Currency</h3>
      {Object.keys(currency).map((c) => (
        <div key={c} className="currency-item">
          <label className="currency-label">
            {c.charAt(0).toUpperCase() + c.slice(1)}:
          </label>

          <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <button
              type="button"
              className="currency-btn"
              onClick={() => changeCurrency(c, -1)}
            >
              -
            </button>

            <input
              className="currency-input"
              type="number"
              min={0}
              value={currency[c]}
              onChange={(e) =>
                setCurrency((prev) => ({
                  ...prev,
                  [c]: Math.max(0, Number(e.target.value) || 0),
                }))
              }
              style={{
                width: "70px",
                textAlign: "center",
                background: "#2a2a2a",
                color: "white",
                border: "1px solid #444",
                borderRadius: "4px",
                padding: "4px",
              }}
            />

            <button
              type="button"
              className="currency-btn"
              onClick={() => changeCurrency(c, 1)}
            >
              +
            </button>
          </div>
        </div>
      ))}

    </div>
  );
}