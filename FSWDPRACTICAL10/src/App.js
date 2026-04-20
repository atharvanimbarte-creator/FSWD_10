import React, { useState } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  // Add Task
  const addTask = () => {
    if (task.trim() === "") return;

    setTasks([...tasks, task]);
    setTask("");
  };

  // Delete Task
  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  // Handle Enter key
  const handleKey = (e) => {
    if (e.key === "Enter") addTask();
  };

  return (
    <div className="container">
      <h1>To-Do List</h1>

      <div className="inputBox">
        <input
          type="text"
          value={task}
          placeholder="Enter your task..."
          onChange={(e) => setTask(e.target.value)}
          onKeyDown={handleKey}
        />
        <button onClick={addTask}>Add</button>
      </div>

      <ul>
        {tasks.map((t, index) => (
          <li key={index}>
            <span>{t}</span>
            <button onClick={() => deleteTask(index)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;