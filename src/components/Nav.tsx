import React from "react";
import { Link, useLocation } from "react-router-dom";

const Nav: React.FC = () => {
  const location = useLocation();
  const active = location.pathname;

  return (
    <nav className="nav-container">
      <Link to="/" className={active === "/" ? "active" : ""}>Home</Link>
      <Link to="/contact" className={active === "/contact" ? "active" : ""}>Contacts</Link>
      <Link to="/support" className={active === "/support" ? "active" : ""}>Support</Link>
      <Link to="/location" className={active === "/location" ? "active" : ""}>Location</Link>
      <Link to="/aboutus" className={active === "/aboutus" ? "active" : ""}>About Us</Link>
    </nav>
  );
};

export default Nav;
