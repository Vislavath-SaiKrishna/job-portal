import React, { useState } from "react";

const Header = ({ onLoginClick }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <header className="bg-dark text-white text-center py-2">
      <div
        className="header-container"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "10px 20px",
        }}
      >
        {/* Large Logo */}
        <img
          src="/logo.png"
          alt="BiotechTrek Logo"
          style={{ width: "200px", height: "auto" }}
        />

        {/* Search Bar */}
        <div style={{ display: "flex", alignItems: "center" }}>
          <input
            type="text"
            placeholder="Search positions"
            style={{ marginRight: "10px", padding: "5px" }}
          />
          <input
            type="text"
            placeholder="Search company"
            style={{ marginRight: "10px", padding: "5px" }}
          />
          <input
            type="text"
            placeholder="Search location"
            style={{ marginRight: "10px", padding: "5px" }}
          />
          <button className="btn btn-primary">Search</button>
        </div>

        {/* Login Button */}
        <button
          className="btn btn-primary"
          onClick={onLoginClick}
          style={{ marginRight: "10px" }}
        >
          Login
        </button>

        {/* Hamburger Menu */}
        <button
          onClick={toggleMenu}
          style={{
            background: "none",
            border: "none",
            color: "white",
            fontSize: "24px",
            cursor: "pointer",
          }}
        >
          ☰
        </button>
      </div>

      {/* Dropdown Menu */}
      {menuOpen && (
        <nav
          style={{
            position: "absolute",
            top: "60px",
            right: "20px",
            background: "white",
            color: "black",
            border: "1px solid #ccc",
            borderRadius: "5px",
            padding: "10px",
            zIndex: 1000,
          }}
        >
          <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
            <li style={{ marginBottom: "10px" }}>
              <a href="/home" style={{ textDecoration: "none", color: "black" }}>
                Home
              </a>
            </li>
            <li style={{ marginBottom: "10px" }}>
              <a href="/jobs" style={{ textDecoration: "none", color: "black" }}>
                Jobs
              </a>
            </li>
            <li style={{ marginBottom: "10px" }}>
              <a
                href="/pharma"
                style={{ textDecoration: "none", color: "black" }}
              >
                Pharma
              </a>
            </li>
            <li style={{ marginBottom: "10px" }}>
              <a
                href="/terms"
                style={{ textDecoration: "none", color: "black" }}
              >
                Terms and Conditions
              </a>
            </li>
            <li>
              <a
                href="/contact"
                style={{ textDecoration: "none", color: "black" }}
              >
                Contact
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
};

export default Header;
<li style={{ marginBottom: "10px" }}>
  <a href="/help-center" style={{ textDecoration: "none", color: "black" }}>
    Help Center
  </a>
</li>
