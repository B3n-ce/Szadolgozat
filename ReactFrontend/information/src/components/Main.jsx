import React from "react";

export default function Main() {
  return (
    <div className="info-page">
      <h1 className="info-title">Additional Information</h1>

      <p className="info-lead">
        This web application is a <b>fan-made tool</b> designed for{" "}
        <b>Dungeons &amp; Dragons 5th Edition</b>. It is built to help players
        create and manage characters, campaigns, and spells based on the
        official <i>Player’s Handbook</i> and publicly available 5e System
        Reference Document (SRD) materials.
      </p>



      <div className="info-section">
        <h2 className="info-subtitle">Features Included</h2>
        <ul className="info-list">
          <li>Character creation following D&amp;D 5e rules</li>
          <li>Ability scores, saving throws, and skills</li>
          <li>Equipment, weapons, armors, and shields</li>
          <li>Feats and special abilities</li>
          <li>Spell selection with full descriptions</li>
          <li>Campaign room management</li>
        </ul>
      </div>

      <div className="info-section">
        <h2 className="info-subtitle">Further D&amp;D Resources</h2>
        <p className="info-text">
          For more information, official rules, and additional material, visit:
        </p>
        <ul className="info-links">
          <li>
            <a
              href="https://dnd5e.wikidot.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              dnd5e.wikidot.com
            </a>
          </li>
          <li>
            <a
              href="https://roll20.net/compendium/dnd5e/BookIndex"
              target="_blank"
              rel="noopener noreferrer"
            >
              Roll20 5e Compendium
            </a>
          </li>
        </ul>
      </div>

      <div className="info-section">
        <h2 className="info-subtitle">Notice</h2>
        <p className="info-text">
          <b>Dungeons &amp; Dragons</b>, <b>D&amp;D</b>, and all associated
          logos and materials are trademarks and intellectual property of{" "}
          <b>Wizards of the Coast LLC</b>.
          This project is <b>not affiliated with, endorsed, or sponsored</b> by Wizards of the Coast.
          Content is used under the principles of the{" "}
          <a
            href="https://company.wizards.com/en/legal/fancontentpolicy"
            target="_blank"
            rel="noopener noreferrer"
            className="info-link-inline"
          >
            Fan Content Policy
          </a>
          .
        </p>
      </div>
    </div>
  );
}