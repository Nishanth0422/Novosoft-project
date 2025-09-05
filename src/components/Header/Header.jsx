import React from "react";

function Header() {
  return (
    <div className="header shadow-sm mt-3 px-3">
      <div className="d-flex justify-content-between align-items-center">
        {/* Logo - Left */}
        <div className="d-flex align-items-center">
          <img
            src="/assets/logo/logo.png"
            alt="Logo"
            style={{ height: "50px" }}
          />
        </div>

        {/* Profile - Right */}
        <div className="d-flex align-items-center">
          <img
            src="/assets/Images/profile1.png"
            alt="Profile"
            className="rounded-circle"
            style={{
              width: "48px",
              height: "48px",
              objectFit: "cover",
            }}
          />
          <div className="ms-2">
            <small className="text-muted d-block" style={{ fontSize: "14px" }}>
              Hello
            </small>
            <span
              className="fw-bold d-block"
              style={{ fontSize: "16px", color: "#000" }}
            >
              Thomas Shelby
            </span>
          </div>
          <i
            className="bi bi-chevron-down ms-2 p-3"
            style={{ fontSize: "20px", color: "#666"}}
          ></i>
        </div>
      </div>
    </div>
  );
}

export default Header;
