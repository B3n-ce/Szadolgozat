import React from "react";

export default function CharacterHeader({ name, level, klass, race }) {
  return (
    <div className="character-header">
      <span className="character-header-item">
        Name: {name || "Unnamed Warrior"}
      </span>
      <span className="character-header-item">
        Level: {level}
      </span>
      <span className="character-header-item">
        Class: {klass}
      </span>
      <span className="character-header-item">
        Race: {race}
      </span>
    </div>
  );
}
