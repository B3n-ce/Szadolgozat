import SkillsList from "./SkillsList";
import SavingThrows from "./SavingThrows";
import Features from "./Features";
import Spells from "./Spells";
import Weapons from "./Weapons";
import Armors from "./Armors";
import Shields from "./Shields";
import Notes from "./Notes";
import Currency from "./Currency";

export default function CharacterDetails({ character, data }) {
  const throwsArr = data?.savingThrowsMap?.[character.name] ?? [];
  const skillsArr = data?.skillsMap?.[character.name] ?? [];
  const featureObj = data?.featuresMap?.[character.name] ?? {};
  const spellsArr = data?.spellsMap?.[character.name] ?? [];
  const weaponsArr = data?.weaponsMap?.[character.name] ?? [];
  const armorsArr = data?.armorsMap?.[character.name] ?? [];
  const shieldsArr = data?.shieldsMap?.[character.name] ?? [];
  const notesObj = data?.charactersNotes?.[character.name] ?? { story: "", inventory: "", notes: "" };
  const currencyObj = data?.currencyMap?.[character.name] ?? { cp: 0, sp: 0, ep: 0, gp: 0, pp: 0 };

  return (
    <div className="character-details">
      <div className="character-actions">
        <a href={`/edit/${character.id}`} className="btn btn-secondary">Edit</a>
        <form action="/deleteCharacter" method="post">
          <input type="hidden" name="characterId" value={character.id} />
          <button type="submit">Delete</button>
        </form>
      </div>

      <div className="character-header">
        <img src={character.image_URL} alt={character.name} className="character-image" />
        <div className="character-main-info">
          <h2>{character.name}</h2>
          <p><strong>Race:</strong> {character.race}</p>
          <p><strong>Class:</strong> {character.klass}</p>
          <p><strong>Alignment:</strong> {character.alignment}</p>
          <p><strong>Background:</strong> {character.background}</p>
          <p><strong>Level:</strong> {character.level}</p>
        </div>
      </div>

      <hr className="section-divider" />

      <div className="stats-core">
        <p><strong>Strength:</strong> {character.strength}</p>
        <p><strong>Dexterity:</strong> {character.dexterity}</p>
        <p><strong>Constitution:</strong> {character.constitution}</p>
        <p><strong>Intelligence:</strong> {character.intelligence}</p>
        <p><strong>Wisdom:</strong> {character.wisdom}</p>
        <p><strong>Charisma:</strong> {character.charisma}</p>
      </div>

      <hr className="section-divider" />

      <div className="stats-extra">
        <p><strong>Speed:</strong> {character.speed} ft</p>
        <p><strong>Initiative:</strong> {character.initiative}</p>
        <p><strong>Armor Class:</strong> {character.armor_class}</p>
        <p><strong>HP:</strong> {character.hp}</p>
        <p><strong>Hit Dice:</strong> 1d{character.hit_dice}</p>
      </div>

      <hr className="section-divider" />

      <SavingThrows throws={throwsArr} />
      <hr className="section-divider" />
      <SkillsList skills={skillsArr} />
      <hr className="section-divider" />
      <Features feature={featureObj} />
      <hr className="section-divider" />
      <Spells spells={spellsArr} />
      <hr className="section-divider" />
      <Weapons weapons={weaponsArr} />
      <Armors armors={armorsArr} />
      <Shields shields={shieldsArr} />
      <hr className="section-divider" />
      <Notes notes={notesObj} characterId={character.id} />
      <hr className="section-divider" />
      <Currency currency={currencyObj} characterId={character.id} />
    </div>
  );
}