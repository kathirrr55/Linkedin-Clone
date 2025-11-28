import React from "react";
import { NavLink } from "react-router-dom"; // ✅ use NavLink for active styling
import logo from "../images/logo.png";
import searchIcon from "../images/search.png";
import homeIcon from "../images/home.png";
import networkIcon from "../images/network.png";
import jobsIcon from "../images/jobs.png";
import messageIcon from "../images/message.png";
import userIcon from "../images/user-1.png";

const Header = () => {
  return (
    <header className="w-full bg-white shadow-md px-6 py-2 flex justify-between items-center sticky top-0 z-50">
      {/* Left: Logo + Search */}
      <div className="flex items-center gap-4">
        <img src={logo} alt="LinkedIn" className="w-10 h-10" />
        <div className="relative">
          <img
            src={searchIcon}
            alt="Search"
            className="absolute left-3 top-2.5 w-4 h-4 text-gray-500"
          />
          <input
            type="text"
            placeholder="Search"
            className="pl-10 pr-3 py-2 rounded-md border text-sm focus:outline-blue-500 focus:ring-1 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Right: Navigation Icons */}
      <nav className="flex gap-6 items-center text-sm">
        <NavItem to="/" icon={homeIcon} label="Home" />
        <NavItem to="/mynetwork" icon={networkIcon} label="My Network" />
        <NavItem to="/jobs" icon={jobsIcon} label="Jobs" />
        <NavItem to="/messaging" icon={messageIcon} label="Messaging" />
        <NavItem to="/profile" icon={userIcon} label="Me" />
      </nav>
    </header>
  );
};

// ✅ NavItem using NavLink for active route highlighting
const NavItem = ({ to, icon, label }) => (
  <NavLink
    to={to}
    end
    className={({ isActive }) =>
      `flex flex-col items-center cursor-pointer transition ${
        isActive
          ? "text-black-600"
          : "text-gray-800 hover:text-blue-600"
      }`
    }
  >
    <img src={icon} alt={label} className="w-6 h-6 mb-0.5" />
    <span className="text-xs">{label}</span>
  </NavLink>
);

export default Header;
