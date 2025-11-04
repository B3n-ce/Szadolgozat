import React from "react";

export default function CharacterImage({ imageUrl, setImageUrl }) {
  return (
    <div className="character-image">
      <h3 className="character-image-title">Character Image</h3>
      <div className="image-options">
        <label className="image-option">
          <input
            type="radio"
            className="image-radio"
            name="characterImage"
            value="/images/char1.png"
            checked={imageUrl === "/images/char1.png"}
            onChange={(e) => setImageUrl(e.target.value)}
          />
          <img
            className="image-preview"
            src="/images/char1.png"
            alt="Character 1"
            width={100}
          />
        </label>

        <label className="image-option">
          <input
            type="radio"
            className="image-radio"
            name="characterImage"
            value="/images/char2.png"
            checked={imageUrl === "/images/char2.png"}
            onChange={(e) => setImageUrl(e.target.value)}
          />
          <img
            className="image-preview"
            src="/images/char2.png"
            alt="Character 2"
            width={100}
          />
        </label>

        <label className="image-option">
          <input
            type="radio"
            className="image-radio"
            name="characterImage"
            value="/images/char3.png"
            checked={imageUrl === "/images/char3.png"}
            onChange={(e) => setImageUrl(e.target.value)}
          />
          <img
            className="image-preview"
            src="/images/char3.png"
            alt="Character 3"
            width={100}
          />
        </label>
        {/* Többi képet majd ide */}
      </div>
    </div>
  );
}
