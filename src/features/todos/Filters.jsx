import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { setFilter } from "./todosSlice";

export default function Filters() {
  const dispatch = useDispatch();
  const filter = useSelector((state) => state.todos.filter);

  function btn(name, label) {
    const isActive = filter === name;
    return (
      <button
        type="button"
        onClick={() => dispatch(setFilter(name))}
        disabled={isActive}
        title={`Show ${label}`}
      >
        {label}
      </button>
    );
  }

  return (
    <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
      {btn("all", "All")}
      {btn("active", "Active")}
      {btn("completed", "Completed")}
    </div>
  );
}