import React, { useEffect, useState } from "react";
import TodoList from "./components/TodoList";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:5000/api";

export default function App() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");

  useEffect(() => {
    fetch(`${API_BASE}/todos`)
      .then((r) => r.json())
      .then(setTodos)
      .catch(console.error);
  }, []);

  const add = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    const res = await fetch(`${API_BASE}/todos`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    });
    const created = await res.json();
    setTodos((prev) => [created, ...prev]);
    setText("");
  };

  const toggle = async (id, completed) => {
    const res = await fetch(`${API_BASE}/todos/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: !completed }),
    });
    const updated = await res.json();
    setTodos((prev) => prev.map((t) => (t._id === id ? updated : t)));
  };

  const remove = async (id) => {
    await fetch(`${API_BASE}/todos/${id}`, { method: "DELETE" });
    setTodos((prev) => prev.filter((t) => t._id !== id));
  };

  return (
    <div className="app">
      <h1>Todo App</h1>
      <form onSubmit={add} className="add-form">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="What needs doing?"
        />
        <button type="submit">Add</button>
      </form>
      <TodoList todos={todos} onToggle={toggle} onDelete={remove} />
    </div>
  );
}
