function HabitItem({ habit, onToggle, onDelete }) {
  return (
    <div className="habit-item">
      <span className={habit.completed ? "completed" : ""}>
        {habit.name}
      </span>

      <div>
        <button onClick={() => onToggle(habit.id)}>
          {habit.completed ? "Undo" : "Complete"}
        </button>

        <button onClick={() => onDelete(habit.id)}>
          Delete
        </button>
      </div>
    </div>
  );
}

export default HabitItem;