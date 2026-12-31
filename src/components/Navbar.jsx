import React, { useState, useRef } from "react";
import "./Navbar.css";
import logoIcon from "../Assets/Quick-plate.png";
import cartIcon from "../Assets/Cart-icon.png";

function Navbar({
  cartCount,
  onOpenCart,
  userProfile,
  onUpdateProfile,
  onLogout,
}) {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isEditingAddress, setIsEditingAddress] = useState(false);
  const [addressInput, setAddressInput] = useState(userProfile?.address || "");
  const fileInputRef = useRef(null);

  const isLoggedIn = Boolean(userProfile?.name);

  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      onUpdateProfile({ avatar: reader.result });
    };
    reader.readAsDataURL(file);
  };

  const handleSaveAddress = () => {
    onUpdateProfile({ address: addressInput.trim() || "Hyderabad, Telangana" });
    setIsEditingAddress(false);
  };

  return (
    <header className="navbar">
      <div className="navbar-logo">
        <img src={logoIcon} alt="Quick plate logo" className="logo-img" />
        <h2>
          Quick <span>plate</span>
        </h2>
      </div>

      <nav>
        <ul className="navbar-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#restaurants">Restaurants</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#contact">Contact</a></li>

          {/* Cart Button */}
          <li>
            <button
              type="button"
              onClick={onOpenCart}
              className="nav-cart-btn"
              title="View Cart"
            >
              <img src={cartIcon} alt="Cart" className="cart-icon" />
              {cartCount > 0 && (
                <span className="cart-badge">{cartCount}</span>
              )}
            </button>
          </li>

          {/* Round Profile Avatar & Dropdown */}
          <li className="profile-nav-item">
            <button
              type="button"
              className="nav-profile-btn"
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              title="My Profile"
            >
              {userProfile?.avatar ? (
                <img
                  src={userProfile.avatar}
                  alt="User Avatar"
                  className="profile-avatar-img"
                />
              ) : (
                /* Default Man Icon */
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="default-man-icon"
                >
                  <path d="M12 12c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm0 2c-3.33 0-10 1.67-10 5v2h20v-2c0-3.33-6.67-5-10-5z" />
                </svg>
              )}
            </button>

            {isProfileOpen && (
              <div className="profile-dropdown">
                {/* Top Avatar + Name Header */}
                <div className="profile-dropdown-header">
                  <div className="profile-large-avatar">
                    {userProfile?.avatar ? (
                      <img src={userProfile.avatar} alt="Profile" />
                    ) : (
                      <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 12c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm0 2c-3.33 0-10 1.67-10 5v2h20v-2c0-3.33-6.67-5-10-5z" />
                      </svg>
                    )}
                  </div>

                  <div className="profile-user-meta">
                    <h4>{isLoggedIn ? userProfile.name : "Guest Foodie"}</h4>
                    <p>{isLoggedIn ? userProfile.email : "guest@quickplate.in"}</p>
                    <button
                      type="button"
                      className="change-photo-btn"
                      onClick={() => fileInputRef.current?.click()}
                    >
                      📷 {userProfile?.avatar ? "Change Photo" : "Upload Photo"}
                    </button>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      style={{ display: "none" }}
                      onChange={handlePhotoChange}
                    />
                  </div>
                </div>

                {/* Delivery Location Box */}
                <div className="profile-section-box">
                  <div className="profile-section-top">
                    <span>📍 Delivery Location</span>
                    <button
                      type="button"
                      className="edit-addr-btn"
                      onClick={() => {
                        setAddressInput(userProfile.address);
                        setIsEditingAddress(!isEditingAddress);
                      }}
                    >
                      {isEditingAddress ? "Cancel" : "Edit"}
                    </button>
                  </div>

                  {isEditingAddress ? (
                    <div className="addr-edit-row">
                      <input
                        type="text"
                        value={addressInput}
                        onChange={(e) => setAddressInput(e.target.value)}
                        placeholder="Enter area / flat no."
                      />
                      <button type="button" onClick={handleSaveAddress}>
                        Save
                      </button>
                    </div>
                  ) : (
                    <p className="profile-address-text">{userProfile.address}</p>
                  )}
                </div>

                {/* Quick Menu Actions + Logout */}
                <div className="profile-actions">
                  <button
                    type="button"
                    className="profile-action-btn"
                    onClick={() => {
                      setIsProfileOpen(false);
                      onOpenCart();
                    }}
                  >
                    🛒 View My Cart ({cartCount})
                  </button>

                  <button
                    type="button"
                    className="profile-logout-btn"
                    onClick={() => {
                      setIsProfileOpen(false);
                      onLogout();
                    }}
                  >
                    🚪 Logout
                  </button>
                </div>
              </div>
            )}
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;
