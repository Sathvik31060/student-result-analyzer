import React from "react";
import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const location = useLocation();

  const navLinks = [
    { to: "/", label: "Dashboard" },
    { to: "/add", label: "Add Result" },
    { to: "/analytics", label: "Analytics" }
  ];

  return (
    <nav className="navbar">
      <div className="logo">Result Analyzer</div>
      <ul className="nav-links">
        {navLinks.map(link => (
          <li key={link.to} className={location.pathname === link.to ? "active" : ""}>
            <Link to={link.to}>{link.label}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Navbar;
