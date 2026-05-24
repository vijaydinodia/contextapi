import React from "react";
import { Link } from "react-router-dom";
import useTheme from "./useTheme";
import "./css/header.css";

const Header = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="header">
      <div className="nav-links">
        <Link to="/">product</Link>
        <Link to="/sign">Sign</Link>
        <Link to="/login">Login</Link>
      </div>

      <button className="theme-btn" onClick={toggleTheme}>
        {theme === "light" ? "Dark" : "Light"}
      </button>
    </div>
  );
};

export default Header;
