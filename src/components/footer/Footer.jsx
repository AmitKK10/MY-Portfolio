import React from 'react';
import './Footer.css';
import {
  FaInstagram,
  FaWhatsapp,
  FaFacebook,
  FaTwitter,
  FaMapMarkerAlt,
  FaReact,
  FaLinkedin
} from 'react-icons/fa';
import { MdPhone, MdEmail } from 'react-icons/md'; // ✅ Add this line

const Footer = () => {
  return (
    <footer className="footer">
      {/* Left: Address + Contact Info */}
      <div className="footer-left">
        <div><FaMapMarkerAlt /> Padima Chandimata Temple</div>
        <div>Digha, West Bengal</div>
        <div>721428</div>
        <div className="contact-info"><MdPhone /> +91 9563574862</div>
        <div className="contact-info"><MdEmail /> amitkiran1007@gmail.com</div>
      </div>

      {/* Right: Social Links */}
      <div className="footer-right">
        <a href="https://www.instagram.com/amit_kiran_kar_10/?igsh=dWN0bGwwNmU4cXRo#" target="_blank" rel="noopener noreferrer">
          <FaInstagram />
        </a>
        <a href="https://www.linkedin.com/in/amit-kiran-kar-975744277/?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" rel="noopener noreferrer">
          <FaLinkedin />
        </a>
        <a href="https://x.com/i/flow/login?redirect_after_login=%2FAmitKK1007" target="_blank" rel="noopener noreferrer">
          <FaTwitter />
        </a>
        <a href="https://www.facebook.com/Kingsumanamitkirankar10?rdid=tZkYMEI1XY89Xhpq&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1YVaiKp2Rs%2F#" target="_blank" rel="noopener noreferrer">
          <FaFacebook />
        </a>
      </div>
    </footer>
  );
};

export default Footer;
