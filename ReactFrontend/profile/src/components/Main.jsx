import ProfileImageSelector from "./ProfileImageSelector";

export default function Main() {
  const { username, email, imageUrl } = window.profileData || {};

  return (
    <main className="main-section">
      <div className="profile-card">
        <h2 className="profile-title">Your Profile</h2>

        <div className="profile-avatar">
          <img
            src={imageUrl || "/media/profile-icon.png"}
            alt="Current profile"
            className="profile-avatar-img"
          />
        </div>

        <div className="profile-info">
          <p><strong>Username:</strong> {username}</p>
          <p><strong>Email:</strong> {email}</p>
        </div>

        <ProfileImageSelector />
        <button onClick={() => window.history.back()} className="back-button">Back</button>
      </div>
    </main>
  );
}