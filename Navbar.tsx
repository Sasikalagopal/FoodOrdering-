import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Layout.css';

function Navbar({ cartCount }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const toggleDropdown = () => setIsDropdownOpen(!isDropdownOpen);
  const closeDropdown = () => setIsDropdownOpen(false);

  return (
    <nav className="custom-navbar">
      <div className="nav-container">
        <div className="nav-logo">
          <Link to="/">🍕MyFoodie</Link>
        </div>

        <div className={`nav-links ${isMenuOpen ? 'active' : ''}`}>

          <Link to="/menu" onClick={() => setIsMenuOpen(false)}>MENU</Link>
          <Link to="/cart" onClick={() => setIsMenuOpen(false)}>CART </Link>
          <Link to="/contact" onClick={() => setIsMenuOpen(false)}>CONTACT</Link>

          <div className="dropdown" onClick={toggleDropdown}>
            <span className="dropdown-toggle">ACCOUNT ▾</span>
            {isDropdownOpen && (
              <div className="dropdown-menu">
                <Link to="/login" onClick={closeDropdown}>Login</Link>
                <Link to="/profile" onClick={closeDropdown}>Profile</Link>
                
              </div>
            )}
          </div>
        </div>

        <div className="hamburger" onClick={toggleMenu}>
          ☰
        </div>
      </div>
    </nav>
  );
}

export default Navbar;











