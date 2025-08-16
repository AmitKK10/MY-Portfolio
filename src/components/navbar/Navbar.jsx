import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [color, setColor] = useState(false); // ✅ Correct useState syntax

  const toggleMenu = () => setIsOpen(!isOpen);

  const changeColor = () => {
    if (window.scrollY >= 1) {
      setColor(true);
    } else {
      setColor(false);
    }
  };

  useEffect(() => {
    window.addEventListener("scroll", changeColor);
    return () => window.removeEventListener("scroll", changeColor); // ✅ Clean up listener
  }, []);

  return (
    <div className={color ? "header header-bg" : "header"}>
      <Link to="/" className="logo">
        <h1>AMIT</h1>
      </Link>

      <div className="hamburger" onClick={toggleMenu}>
        {isOpen ? (
          <span className="close">&times;</span> // X icon
        ) : (
          <>
            <span></span>
            <span></span>
            <span></span>
          </>
        )}
      </div>

      <ul className={`nav-menu ${isOpen ? 'active' : ''}`}>
        <li><Link to="/" onClick={toggleMenu}>Home</Link></li>
        <li><Link to="/about" onClick={toggleMenu}>About</Link></li>
        <li><Link to="/projects" onClick={toggleMenu}>Projects</Link></li>
        <li><Link to="/contact" onClick={toggleMenu}>Contact</Link></li>
      </ul>
    </div>
  );
};

export default Navbar;
