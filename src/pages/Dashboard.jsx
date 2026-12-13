import React from "react";

function Dashboard({ user, habits, setPage }) {
  const completed = habits.filter(
    (habit) => habit.completed
  ).length;

  const total = habits.length;

  const progress =
    total === 0 ? 0 : Math.round((completed / total) * 100);

  return (
    <div className="page-container">
      <div className="welcome-section">
        <h1>Hello, {user}!</h1>
        <p>Welcome to your personal Habit Tracker.</p>
        <p>Small steps every day lead to big results.</p>
      </div>

      <div className="stats-container">
        <div className="stat-card">
          <h3>Total Habits</h3>
          <h1>{total}</h1>
        </div>

        <div className="stat-card">
          <h3>Completed Today</h3>
          <h1>{completed}</h1>
        </div>

        <div className="stat-card">
          <h3>Progress</h3>
          <h1>{progress}%</h1>
        </div>
      </div>

      <div className="progress-card">
        <h2>Daily Progress</h2>

        <p>
          {completed} of {total} habits completed
        </p>

        <div className="progress-track">
          <div
            className="progress-fill"
            style={{ width: `${progress}%` }}
          ></div>
        </div>

        <button
          className="primary-btn"
          onClick={() => setPage("habits")}
        >
          View My Habits
        </button>
      </div>
    </div>
  );
}

export default Dashboard;