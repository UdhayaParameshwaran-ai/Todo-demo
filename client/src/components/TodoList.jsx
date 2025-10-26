import React from "react";

export default function TodoList({
  todos = [],
  onToggle = () => {},
  onDelete = () => {},
}) {
  if (!todos.length) return <p>No todos yet — add one above.</p>;
  return (
    <ul className="todo-list">
      {todos.map((t) => (
        <li key={t._id} className={t.completed ? "completed" : ""}>
          <label>
            <input
              type="checkbox"
              checked={!!t.completed}
              onChange={() => onToggle(t._id, t.completed)}
            />
            <span className="text">{t.text}</span>
          </label>
          <button className="delete" onClick={() => onDelete(t._id)}>
            ✕
          </button>
        </li>
      ))}
    </ul>
  );
}
