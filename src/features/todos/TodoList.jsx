import React from "react";
import { useSelector } from "react-redux";
import TodoItem from "./TodoItem";

function selectVisibleTodos(state) {
  const { items, filter } = state.todos;

  if (filter === "active") return items.filter((t) => !t.completed);
  if (filter === "completed") return items.filter((t) => t.completed);
  return items;
}

export default function TodoList() {
  const todos = useSelector(selectVisibleTodos);

  if (todos.length === 0) {
    return <p className="hint">No todos in this view.</p>;
  }

  return (
    <ul>
      {todos.map((t) => (
        <TodoItem key={t.id} todo={t} />
      ))}
    </ul>
  );
}