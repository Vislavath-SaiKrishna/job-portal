import React from "react";
import { FaTelegram, FaInstagram, FaFacebook, FaYoutube, FaLinkedin, FaDiscord, FaEnvelope } from "react-icons/fa";

const ContactUs = () => {
  return (
    <div
      style={{
        padding: "20px",
        maxWidth: "700px",
        margin: "50px auto",
        border: "1px solid #ccc",
        borderRadius: "10px",
        boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
        backgroundColor: "#fff",
        textAlign: "center",
      }}
    >
      <h2 style={{ marginBottom: "20px" }}>Contact Us</h2>
      <p style={{ marginBottom: "20px", lineHeight: "1.6" }}>
        We're here to help! Feel free to reach out to us through any of the following platforms.
      </p>

      {/* Social Media Links */}
      <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: "15px" }}>
        {/* Telegram */}
        <a
          href="https://t.me/+4UvyPy_vcB1hNjU1"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            textDecoration: "none",
            color: "#0088cc",
            fontSize: "20px",
          }}
        >
          <FaTelegram style={{ fontSize: "30px", marginRight: "8px" }} />
          Telegram
        </a>

        {/* Instagram */}
        <a
          href="https://www.instagram.com/biotechtrek?igsh=MXBrcmR6c2FkdXN1Ng=="
          target="_blank"
          rel="noopener noreferrer"
          style={{
            textDecoration: "none",
            color: "#E4405F",
            fontSize: "20px",
          }}
        >
          <FaInstagram style={{ fontSize: "30px", marginRight: "8px" }} />
          Instagram
        </a>

        {/* Facebook */}
        <a
          href="https://www.facebook.com/share/18DVtRU6v3/"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            textDecoration: "none",
            color: "#1877F2",
            fontSize: "20px",
          }}
        >
          <FaFacebook style={{ fontSize: "30px", marginRight: "8px" }} />
          Facebook
        </a>

        {/* YouTube */}
        <a
          href="https://youtube.com/@biotechtrek?si=VMGFVkxPithB2pcd"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            textDecoration: "none",
            color: "#FF0000",
            fontSize: "20px",
          }}
        >
          <FaYoutube style={{ fontSize: "30px", marginRight: "8px" }} />
          YouTube
        </a>

        {/* LinkedIn */}
        <a
          href="https://www.linkedin.com/company/biotechtrek/"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            textDecoration: "none",
            color: "#0077B5",
            fontSize: "20px",
          }}
        >
          <FaLinkedin style={{ fontSize: "30px", marginRight: "8px" }} />
          LinkedIn
        </a>

        {/* Discord */}
        <a
          href="https://discord.gg/kFSVNZvnVD"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            textDecoration: "none",
            color: "#5865F2",
            fontSize: "20px",
          }}
        >
          <FaDiscord style={{ fontSize: "30px", marginRight: "8px" }} />
          Discord
        </a>
      </div>

      {/* Email */}
      <div style={{ marginTop: "30px" }}>
        <h3>Email Us</h3>
        <a
          href="mailto:Biotechtrek.help@gmail.com"
          style={{
            textDecoration: "none",
            color: "#333",
            fontSize: "18px",
            display: "inline-block",
            marginTop: "10px",
          }}
        >
          <FaEnvelope style={{ fontSize: "30px", marginRight: "8px", color: "#D44638" }} />
          Biotechtrek.help@gmail.com
        </a>
      </div>
    </div>
  );
};

export default ContactUs;
