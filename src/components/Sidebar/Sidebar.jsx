import React, { useState } from "react";
import { FaUser, FaBars } from "react-icons/fa";
import { BiChevronDown } from "react-icons/bi";
import { NavLink } from "react-router-dom";
import "./Sidebar.css"; // custom css file

function Sidebar() {
  const [isOpen, setIsOpen] = useState(false); // sidebar toggle
  const [historyOpen, setHistoryOpen] = useState(false); // history dropdown toggle

  // Prevent NavLink navigation when arrow is clicked
  const handleArrowClick = (e) => {
    e.preventDefault();
    setHistoryOpen(!historyOpen);
  };

  return (
    <div>
      {/* Mobile Toggle Button */}
      <div
        className="mobile-toggle d-md-none"
        onClick={() => setIsOpen(!isOpen)}
      >
        <FaBars size={22} />
      </div>

      {/* Sidebar */}
      <div className={`sidebar p-3 ${isOpen ? "open" : ""}`}>
        {/* Top Menu */}
        <div>
          {/* Home */}
          <NavLink
            to="/"
            className={({ isActive }) =>
              `menu-item d-flex align-items-center gap-2 mb-3 ${
                isActive ? "active-link" : ""
              }`
            }
          >
            <img
              src="/assets/Icons/home.png"
              alt="Home"
              style={{ width: "18px", height: "18px" }}
            />
            <span>Home</span>
          </NavLink>

          {/* QR */}
          <NavLink
            to="/qr"
            className={({ isActive }) =>
              `menu-item d-flex align-items-center gap-2 mb-3 ${
                isActive ? "active-link" : ""
              }`
            }
          >
            <img
              src="/assets/Icons/QR.png"
              alt="QR"
              style={{ width: "18px", height: "18px" }}
            />
            <span>QR</span>
          </NavLink>

          {/* History (now whole row including arrow is clickable & highlightable) */}
          <NavLink
            to="/history"
            className={({ isActive }) =>
              `menu-item d-flex justify-content-between align-items-center mb-3 ${
                isActive ? "active-link" : ""
              }`
            }
          >
            <div className="d-flex align-items-center gap-2">
              <img
                src="/assets/Icons/history.png"
                alt="history"
                style={{ width: "18px", height: "18px" }}
              />
              <span>History</span>
            </div>

            <BiChevronDown
              size={18}
              onClick={handleArrowClick}
              className={`arrow-icon ${historyOpen ? "rotate" : ""}`}
              style={{ cursor: "pointer" }}
            />
          </NavLink>

          {/* Submenu (expand/collapse) */}
          {historyOpen && (
            <div className="submenu ms-4">
              <NavLink
                to="/history/transactions"
                className={({ isActive }) =>
                  `menu-item d-flex align-items-center gap-2 mb-2 ${
                    isActive ? "active-link" : ""
                  }`
                }
              >
                <img
                  src="/assets/Icons/history.png"
                  alt="history"
                  style={{ width: "18px", height: "18px" }}
                />
                <span>Transaction History</span>
              </NavLink>

              <NavLink
                to="/history/settlements"
                className={({ isActive }) =>
                  `menu-item d-flex align-items-center gap-2 ${
                    isActive ? "active-link" : ""
                  }`
                }
              >
                <img
                  src="/assets/Icons/history.png"
                  alt="history"
                  style={{ width: "18px", height: "18px" }}
                />
                <span>Settlement History</span>
              </NavLink>
            </div>
          )}

          {/* Profile */}
          <NavLink
            to="/profile"
            className={({ isActive }) =>
              `menu-item d-flex align-items-center gap-2 mt-3 ${
                isActive ? "active-link" : ""
              }`
            }
          >
            <FaUser size={18} style={{ color: "#94ca9c" }} />
            <span>Profile</span>
          </NavLink>
        </div>
      </div>

      {/* Bottom Logo */}
      <div className="logo-box d-flex justify-content-center align-items-center">
        <img
          src="/assets/Images/bharat.png"
          alt="Bharat Connect"
          className="img-fluid"
          style={{ maxHeight: "40px" }}
        />
      </div>
    </div>
  );
}

export default Sidebar;
