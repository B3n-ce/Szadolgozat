import { useMemo, useState } from "react";

const images = [
  "/media/profile_images/profile_image_1.png",
  "/media/profile_images/profile_image_2.png",
  "/media/profile_images/profile_image_3.png",
];

export default function ProfileImageSelector() {
  const initialFromServer = window.profileData?.imageUrl || null;
  const [selectedImage, setSelectedImage] = useState(initialFromServer);
  const [status, setStatus] = useState(null);
  const [saving, setSaving] = useState(false);

  const csrf = useMemo(() => {
    const token = document.querySelector('meta[name="_csrf"]')?.getAttribute("content");
    const header = document.querySelector('meta[name="_csrf_header"]')?.getAttribute("content");
    return token && header ? { header, token } : null;
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedImage) {
      setStatus({ type: "warn", msg: "Please select an image first." });
      return;
    }

    try {
      setSaving(true);
      setStatus(null);

      const formData = new FormData();
      formData.append("imageUrl", selectedImage);

      const headers = {};
      if (csrf) headers[csrf.header] = csrf.token;

      const response = await fetch("/profile_image", {
        method: "POST",
        headers,
        body: formData,
        credentials: "same-origin",
      });

      if (response.ok) {
        if (window.profileData) window.profileData.imageUrl = selectedImage;
        const avatar = document.querySelector(".profile-avatar-img");
        if (avatar) avatar.src = selectedImage;

        setStatus({ type: "ok", msg: "Profile picture saved!" });
      } else {
        setStatus({ type: "err", msg: "Error saving profile picture." });
      }
    } catch {
      setStatus({ type: "err", msg: "Network error." });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="profile-selector-container">
      <h3 className="profile-subtitle">Select a profile picture</h3>

      <form onSubmit={handleSubmit} className="profile-form" aria-label="Profile image selection">
        <div className="profile-image-options" role="listbox" aria-label="Available profile images">
          {images.map((imgUrl) => (
            <button
              type="button"
              key={imgUrl}
              className={`profile-option ${selectedImage === imgUrl ? "selected" : ""}`}
              onClick={() => setSelectedImage(imgUrl)}
              role="option"
              aria-selected={selectedImage === imgUrl}
            >
              <img src={imgUrl} alt="Profile option" className="profile-option-image" />
            </button>
          ))}
        </div>

        <button type="submit" className="main-square" disabled={saving}>
          <span className="btn-label">{saving ? "Saving..." : "Save"}</span>
        </button>
      </form>

      {status && (
        <p
          className={`profile-status-message ${status.type === "ok" ? "ok" : status.type === "warn" ? "warn" : "err"}`}
          role="status"
        >
          {status.msg}
        </p>
      )}
    </div>
  );
}