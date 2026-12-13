import React from "react";
import HabitForm from "../components/HabitForm";

function AddHabit({ onAdd, setPage }) {
  return (
    <div className="page-container">
      <div className="add-card">
        <h1>Add New Habit</h1>
        <p>Create a new habit and improve your daily routine.</p>

        <HabitForm
          onAdd={onAdd}
          onCancel={() => setPage("habits")}
        />
      </div>
    </div>
  );
}

export default AddHabit;