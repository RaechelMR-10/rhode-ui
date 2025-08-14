import React from "react";

const Nav: React.FC = () => {
  return (
    <nav className="nav-container">
      <a href="#home">Home</a>
      <a href="#contact">Contacts</a>
      <a href="#support">Support</a>
      <a href="#location">Location</a>
      <a href="#aboutus">About Us</a>
    </nav>
  );
};

export default Nav;
