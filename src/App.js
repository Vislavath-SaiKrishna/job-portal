import React, { useState } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import logo from "./logo.png"; // Ensure the logo is in the src folder
import SearchSection from "./components/SearchSection";
import JobsList from "./components/JobsList";
import Footer from "./components/Footer";
import LoginModal from "./components/LoginModal";
import TermsAndConditions from "./components/TermsAndConditions"; // Import the T&C Component
import HelpCenter from "./components/HelpCenter"; // Import the Help Center Component
import Profile from "./components/Profile"; // Import the Profile Component
import AboutUs from "./components/AboutUs"; // Import the About Us Component
import ContactUs from "./components/ContactUs"; // Import the Contact Us Component
import "./App.css";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [loginModalOpen, setLoginModalOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const toggleLoginModal = () => setLoginModalOpen(!loginModalOpen);

  return (
    <Router>
      <div className="light-mode">
        {/* Title Section */}
        <div className="title-container">
          <img src={logo} alt="Logo" className="logo" />

          {/* Hamburger Menu */}
          <button className="hamburger-menu" onClick={toggleMenu}>
            ☰
          </button>
          {menuOpen && (
            <div className="menu-popup">
              <table className="menu-table">
                <tbody>
                  <tr>
                    <td className="menu-item">
                      <a href="/">Home</a>
                    </td>
                  </tr>
                  <tr>
                    <td className="menu-item">
                      <a href="/profile">Profile</a> {/* Link to Profile */}
                    </td>
                  </tr>
                  <tr>
                    <td className="menu-item">Pharmacy</td>
                  </tr>
                  <tr>
                    <td className="menu-item">BIOTECHTRECK Companies</td>
                  </tr>
                  <tr>
                    <td className="menu-item">
                      <a href="/help-center">Help Center</a> {/* Link to Help Center */}
                    </td>
                  </tr>
                  <tr>
                    <td className="menu-item">
                      <a href="/contact-us">Contact Us</a> {/* Link to Contact Us */}
                    </td>
                  </tr>
                  <tr>
                    <td className="menu-item">
                      <a href="/terms">T&C</a> {/* Link to T&C */}
                    </td>
                  </tr>
                  <tr>
                    <td className="menu-item">
                      <a href="/about-us">About Us</a> {/* Link to About Us */}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Header Section */}
        <div className="header-container">
          <SearchSection onLoginClick={toggleLoginModal} />
        </div>

        {/* Login Modal */}
        <LoginModal show={loginModalOpen} onClose={toggleLoginModal} />

        {/* Main Content */}
        <Routes>
          <Route path="/" element={<JobsList />} />
          <Route path="/terms" element={<TermsAndConditions />} /> {/* T&C Route */}
          <Route path="/help-center" element={<HelpCenter />} /> {/* Help Center Route */}
          <Route path="/profile" element={<Profile />} /> {/* Profile Route */}
          <Route path="/about-us" element={<AboutUs />} /> {/* About Us Route */}
          <Route path="/contact-us" element={<ContactUs />} /> {/* Contact Us Route */}
        </Routes>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
