import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { toggle, remove, updateText } from "./todosSlice";

export default function TodoItem({ todo }) {
  const dispatch = useDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(todo.text);

  function startEdit(e) {
    e.stopPropagation();
    setDraft(todo.text);
    setIsEditing(true);
  }

  function cancelEdit(e) {
    e.stopPropagation();
    setDraft(todo.text);
    setIsEditing(false);
  }

  function saveEdit(e) {
    e.stopPropagation();
    const next = draft.trim();
    if (!next) return; // keep it simple: do not allow empty text
    dispatch(updateText({ id: todo.id, text: next }));
    setIsEditing(false);
  }

  return (
    <li onClick={() => dispatch(toggle(todo.id))}>
      {isEditing ? (
        <span onClick={(e) => e.stopPropagation()} style={{ flex: 1 }}>
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") saveEdit(e);
              if (e.key === "Escape") cancelEdit(e);
            }}
            autoFocus
          />
          <button type="button" onClick={saveEdit} title="Save">
            ✓
          </button>
          <button type="button" onClick={cancelEdit} title="Cancel">
            ✕
          </button>
        </span>
      ) : (
        <>
          <span
            style={{
              textDecoration: todo.completed ? "line-through" : "none",
              flex: 1,
            }}
            title="Click to toggle"
          >
            {todo.text}
          </span>

          <button type="button" onClick={startEdit} title="Edit">
            ✎
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              dispatch(remove(todo.id));
            }}
            aria-label={`Delete ${todo.text}`}
            title="Delete"
          >
            ✕
          </button>
        </>
      )}
    </li>
  );
}