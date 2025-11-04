import React, { useEffect, useState } from "react";
import CharacterDetails from "./CharacterDetails";

export default function CharacterList({ characters = [], data }) {
  const [selectedCharacter, setSelectedCharacter] = useState(null);
  const [limitMessage, setLimitMessage] = useState("");

  const MAX_CHARACTERS = 3;

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setSelectedCharacter(null);
    document.addEventListener("keydown", onKey);
    if (selectedCharacter) document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [selectedCharacter]);

  const handleCreateClick = (e) => {
    if (characters.length >= MAX_CHARACTERS) {
      e.preventDefault();
      setLimitMessage("You’ve reached the free character limit (3). Upgrade to Premium to create more!");
      setTimeout(() => setLimitMessage(""), 4000);
    }
  };

  return (
    <div className="characters-page">
      <div className="characters-title">
        <h1>Characters</h1>
      </div>

      <div className="characters-grid">
        {characters.map((char) => (
          <button
            key={char.id}
            className="char-card"
            onClick={() => setSelectedCharacter(char)}
            aria-label={`Open ${char.name} details`}
          >
            <img src={char.image_URL} alt={char.name} className="char-img" />
            <div className="char-info">
              <h3 className="char-name">{char.name}</h3>
              <p className="char-meta">
                {char.race} | {char.klass}
              </p>
            </div>
          </button>
        ))}

        <a
          href="/create"
          onClick={handleCreateClick}
          className="char-card create-card"
          aria-label="Create character"
        >
          <span className="plus-sign">+</span>
        </a>
      </div>

      {selectedCharacter && (
        <div className="modal-overlay" onClick={() => setSelectedCharacter(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedCharacter(null)}>×</button>
            <CharacterDetails character={selectedCharacter} data={data} />
          </div>
        </div>
      )}

      {limitMessage && (
        <div className="character-limit-toast">
          {limitMessage}
        </div>
      )}
    </div>
  );
}