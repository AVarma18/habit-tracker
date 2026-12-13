import React, { useState } from "react";

function HabitForm({ onAdd, onCancel }) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (name.trim() === "") {
      alert("Please enter a habit name");
      return;
    }

    onAdd(name.trim(), description.trim());

    setName("");
    setDescription("");
  }

  return (
    <form className="habit-form" onSubmit={handleSubmit}>
      <label>Habit Name</label>

      <input
        type="text"
        placeholder="Enter your habit"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <label>Description (Optional)</label>

      <textarea
        placeholder="Enter habit description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <div className="form-buttons">
        <button type="submit" className="primary-btn">
          Add Habit
        </button>

        <button
          type="button"
          className="cancel-btn"
          onClick={onCancel}
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

export default HabitForm;