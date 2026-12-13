import React from "react";

function Navbar({ user, setPage, onLogout }) {
  return (
    <nav className="navbar">
      <h2 className="logo" onClick={() => setPage("dashboard")}>
        Habit Tracker
      </h2>

      <div className="nav-links">
        <button onClick={() => setPage("dashboard")}>
          Dashboard
        </button>

        <button onClick={() => setPage("habits")}>
          My Habits
        </button>

        <span className="user-name">{user}</span>

        <button className="logout-btn" onClick={onLogout}>
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;