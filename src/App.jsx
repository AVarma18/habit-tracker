import React, { useState } from "react";

import "./App.css";

import sampleHabits from "./data/sampleHabits";

import Navbar from "./components/Navbar";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Habits from "./pages/Habits";
import AddHabit from "./pages/AddHabit";

function App() {
  const [page, setPage] = useState("login");
  const [user, setUser] = useState("");
  const [habits, setHabits] = useState(sampleHabits);

  function handleLogin(email) {
    const username = email.split("@")[0];

    setUser(username);
    setPage("dashboard");
  }

  function handleRegister(name, email) {
    setUser(name);
    setPage("dashboard");
  }

  function handleLogout() {
    setUser("");
    setPage("login");
  }

  function addHabit(name, description) {
    const newHabit = {
      id: Date.now(),
      name: name,
      description: description,
      completed: false,
    };

    setHabits([...habits, newHabit]);
    setPage("habits");
  }

  function toggleHabit(id) {
    const updatedHabits = habits.map((habit) =>
      habit.id === id
        ? { ...habit, completed: !habit.completed }
        : habit
    );

    setHabits(updatedHabits);
  }

  function deleteHabit(id) {
    const updatedHabits = habits.filter(
      (habit) => habit.id !== id
    );

    setHabits(updatedHabits);
  }

  return (
    <div className="app">
      {user && (
        <Navbar
          user={user}
          setPage={setPage}
          onLogout={handleLogout}
        />
      )}

      {page === "login" && (
        <Login
          onLogin={handleLogin}
          goToRegister={() => setPage("register")}
        />
      )}

      {page === "register" && (
        <Register
          onRegister={handleRegister}
          goToLogin={() => setPage("login")}
        />
      )}

      {page === "dashboard" && (
        <Dashboard
          user={user}
          habits={habits}
          setPage={setPage}
        />
      )}

      {page === "habits" && (
        <Habits
          habits={habits}
          onToggle={toggleHabit}
          onDelete={deleteHabit}
          setPage={setPage}
        />
      )}

      {page === "add" && (
        <AddHabit
          onAdd={addHabit}
          setPage={setPage}
        />
      )}
    </div>
  );
}

export default App;