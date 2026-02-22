import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { add } from "./features/todos/todosSlice";
import TodoList from "./features/todos/TodoList";
import Filters from "./features/todos/Filters";

export default function App() {
  const [text, setText] = useState("");
  const dispatch = useDispatch();

  function onSubmit(e) {
    e.preventDefault();
    const value = text.trim();
    if (!value) return;
    dispatch(add(value));
    setText("");
  }

  return (
    <div className="container">
      <h1>Todo List</h1>

      <form onSubmit={onSubmit}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add todo..."
        />
        <button type="submit">Add</button>
      </form>

      <Filters />
      <TodoList />

      <p className="hint">
        Tip: Todos persist via localStorage. Try refresh the page.
      </p>
    </div>
  );
}