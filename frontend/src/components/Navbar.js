// src/components/Navbar.js
import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const isLoggedIn = !!localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav
      style={{
        width: "100%",
        backgroundColor: "#0b5ed7",
        padding: "12px 0",
        boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
        marginBottom: 24,
      }}
    >
      {/* Ortalanmış içerik */}
      <div
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          padding: "0 24px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        {/* Sol menu */}
        <div style={{ display: "flex", gap: 20 }}>
          <Link style={linkStyle} to="/employees">
            Employees
          </Link>
          <Link style={linkStyle} to="/health">
            Health
          </Link>
        </div>

        {/* Sağ taraf */}
        <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
          {!isLoggedIn ? (
            <>
              <Link style={linkStyle} to="/login">
                Login
              </Link>
              <Link style={linkStyle} to="/signup">
                Signup
              </Link>
            </>
          ) : (
            <button
              onClick={handleLogout}
              style={{
                backgroundColor: "#dc3545",
                color: "white",
                border: "none",
                padding: "6px 14px",
                borderRadius: 6,
                cursor: "pointer",
                fontSize: 14,
              }}
            >
              Logout
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

const linkStyle = {
  color: "white",
  textDecoration: "none",
  fontSize: 15,
  fontWeight: 500,
  padding: "6px 8px",
  borderRadius: 4,
  transition: "background-color 0.2s",
};

export default Navbar;
