 import React, { useState, useEffect, useRef } from "react";
import "./TodoApp.css";

export default function TodoApp() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");
  const [error, setError] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    const saved = localStorage.getItem("tasks");
    if (saved) setTasks(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (!input.trim()) {
      setError(true);
      setTimeout(() => setError(false), 500);
      inputRef.current.focus();
      return;
    }
    const newTask = {
      id: Date.now(),
      text: input.trim(),
      completed: false,
      createdAt: new Date().toLocaleString(),
    };
    setTasks([...tasks, newTask]);
    setInput("");
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  return (
    <div className="todo-container">
      <h1 className="title">Premium To-Do List</h1>

      <div className="input-group">
        <input
          ref={inputRef}
          type="text"
          className={error ? "shake" : ""}
          placeholder="Add a new task..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addTask()}
        />
        <button className="add-btn" onClick={addTask}>
          Add
        </button>
      </div>

      {tasks.length === 0 ? (
        <p className="empty-msg">No tasks yet! Add something awesome 🌟</p>
      ) : (
        <ul className="task-list">
          {tasks.map(({ id, text, completed, createdAt }) => (
            <li
              key={id}
              className="task-item"
              onClick={() => toggleTask(id)}
              title={completed ? "Mark as Incomplete" : "Mark as Complete"}
            >
              <span className={`task-text ${completed ? "completed" : ""}`}>
                {text}
              </span>
              <span className="timestamp">{createdAt}</span>
              <button
                className="delete-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  deleteTask(id);
                }}
                aria-label="Delete task"
              >
                &times;
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
