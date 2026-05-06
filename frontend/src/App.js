import React, { useState, useEffect } from "react";
import TaskInput from "./components/TaskInput";
import TaskList from "./components/TaskList";
import "./App.css";

const API = "http://localhost:5001";

function App() {
  const [tasks, setTasks] = useState([]);

  // Load all tasks from the database when the page opens
  useEffect(() => {
    fetch(`${API}/tasks`)
      .then((res) => res.json())
      .then((data) => setTasks(data));
  }, []);

  // Add a new task
  const addTask = (text) => {
    fetch(`${API}/tasks`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    })
      .then((res) => res.json())
      .then((newTask) => setTasks([newTask, ...tasks]));
  };

  // Toggle a task as complete or incomplete
  const toggleTask = (id, completed) => {
    fetch(`${API}/tasks/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: !completed }),
    })
      .then((res) => res.json())
      .then((updated) =>
        setTasks(tasks.map((t) => (t._id === id ? updated : t)))
      );
  };

  // Delete a task
  const deleteTask = (id) => {
    fetch(`${API}/tasks/${id}`, { method: "DELETE" }).then(() =>
      setTasks(tasks.filter((t) => t._id !== id))
    );
  };

  return (
    <div className="app">
      <h1>Quick List ✓</h1>
      <TaskInput onAdd={addTask} />
      <TaskList tasks={tasks} onToggle={toggleTask} onDelete={deleteTask} />
    </div>
  );
}

export default App;
