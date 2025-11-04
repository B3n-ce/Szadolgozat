export default function Main() {
  return (
    <main className="main-section">
      <div className="main-button">
        <div className="main-title">CHARACTERS</div>
        <a href="/characters" className="main-square" style={{ display: "block" }}>
          <img
            src="/media/Characters.png"
            alt="Characters"
            className="background-image"
          />
          <img
            src="/media/CharacterCreationFreddy.png"
            className="overlay-logo"
            alt="Character Logo"
          />
        </a>
      </div>
      <div className="main-button">
        <div className="main-title">CAMPAIGNS</div>
        <a href="/campaigns" className="main-square" style={{ display: "block" }}>
          <img
            src="/media/Campaigns.png"
            alt="Campaigns"
            className="background-image"
          />
          <img
            src="/media/CampaignsFreddy.png"
            className="overlay-logo"
            alt="Campaign Logo"
          />
        </a>
      </div>
    </main>
  )
}