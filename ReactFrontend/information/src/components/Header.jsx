import React, { useState, useEffect } from "react";
import { FiUser, FiCreditCard, FiInfo, FiLogOut } from "react-icons/fi";

export default function Header() {
  const [showDropdown, setShowDropdown] = useState(false);
  const [profileImage, setProfileImage] = useState("/media/profile-icon.png");
  const [username, setUsername] = useState(window.USERNAME || "Felhasználónév");

  const toggleDropdown = () => setShowDropdown((prev) => !prev);

  useEffect(() => {
    async function fetchProfileInfo() {
      try {
        const response = await fetch("/api/profile-info");
        if (response.ok) {
          const data = await response.json();
          if (data.imageUrl) {
            setProfileImage(data.imageUrl);
          }
          if (data.username) {
            setUsername(data.username);
          }
        } else {
          console.warn("Failed to fetch profile info");
        }
      } catch (error) {
        console.error("Error fetching profile info:", error);
      }
    }
    fetchProfileInfo();
  }, []);

  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">
          <a href="/choose">
            <img src="/media/FreddyLogo.png" alt="Frederic" />
          </a>
        </div>
        <div className="header-icons">
          <a href="/characters" title="Character Creation" className="icon-button">
            <img
              src="/media/CharacterCreationFreddy.png"
              alt="Character Creation"
              style={{ width: "100%", height: "100%" }}
            />
          </a>

          <a href="/campaigns" title="Campaign Creation" className="icon-button">
            <img
              src="/media/CampaignsFreddy.png"
              alt="Campaign Creation"
              style={{ width: "100%", height: "100%" }}
            />
          </a>

          <a href="/information" title="Campaign Creation" className="icon-button">
            <img
              src="/media/InformationFreddy.png"
              alt="Information"
              title="Information"
              className="icon-button"
            />
          </a>

          <div className="profile-container">
            <img
              src={profileImage}
              alt="Profile"
              title="Profile"
              onClick={toggleDropdown}
              className="profile-button"
              style={{ borderRadius: "50%", objectFit: "cover" }}
            />
            {showDropdown && (
              <div className="profile-dropdown">
                <span className="dropdown-username">{username}</span>
                <hr className="dropdown-separator" />

                <a href="/profile" className="dropdown-link">
                  <FiUser style={{ marginRight: 6, verticalAlign: "middle" }} />
                  Profile
                </a>
                <a href="/pricing" className="dropdown-link">
                  <FiCreditCard style={{ marginRight: 6, verticalAlign: "middle" }} />
                  Pricing
                </a>
                <a href="/about" className="dropdown-link">
                  <FiInfo style={{ marginRight: 6, verticalAlign: "middle" }} />
                  About
                </a>

                <form action="/logout" method="post" style={{ margin: 0 }}>
                  <button type="submit" className="dropdown-link logout-button">
                    <FiLogOut />
                    Logout
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </header >
  );
}