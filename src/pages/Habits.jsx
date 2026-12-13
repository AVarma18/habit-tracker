import React from "react";
import HabitList from "../components/HabitList";

function Habits({ habits, onToggle, onDelete, setPage }) {
  return (
    <div className="page-container">
      <div className="section-heading">
        <div>
          <h1>My Habits</h1>
          <p>Manage your daily habits here.</p>
        </div>

        <button
          className="primary-btn"
          onClick={() => setPage("add")}
        >
          + Add Habit
        </button>
      </div>

      <HabitList
        habits={habits}
        onToggle={onToggle}
        onDelete={onDelete}
      />
    </div>
  );
}

export default Habits;