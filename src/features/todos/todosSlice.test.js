import { test, expect } from "vitest";
import reducer, { add, toggle, remove, setFilter, updateText } from "./todosSlice";

function baseState(items = [], filter = "all") {
  return { items, filter };
}

test("adds a todo", () => {
  const state = baseState([]);
  const next = reducer(state, add("Hello"));
  expect(next.items).toHaveLength(1);
  expect(next.items[0].text).toBe("Hello");
  expect(next.items[0].completed).toBe(false);
});

test("toggles a todo", () => {
  const state = baseState([{ id: "1", text: "A", completed: false }]);
  const next = reducer(state, toggle("1"));
  expect(next.items[0].completed).toBe(true);
});

test("removes a todo", () => {
  const state = baseState([
    { id: "1", text: "A", completed: false },
    { id: "2", text: "B", completed: false },
  ]);
  const next = reducer(state, remove("1"));
  expect(next.items).toHaveLength(1);
  expect(next.items[0].id).toBe("2");
});

test("sets filter", () => {
  const state = baseState([], "all");
  const next = reducer(state, setFilter("completed"));
  expect(next.filter).toBe("completed");
});

test("updates text", () => {
  const state = baseState([{ id: "1", text: "Old", completed: false }]);
  const next = reducer(state, updateText({ id: "1", text: "New" }));
  expect(next.items[0].text).toBe("New");
});