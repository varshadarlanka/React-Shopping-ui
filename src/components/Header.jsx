import React from "react";
import "./style.css";

const Header = () => {
  return (
    <header className="header">
      <h2 className="logo">🛍️ MyShop</h2>
      <nav>
        <ul className="nav-links">
          <li>Home</li>
          <li>Collections</li>
          <li>About</li>
          <li>Contact</li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;