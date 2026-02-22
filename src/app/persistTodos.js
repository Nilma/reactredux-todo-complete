import { STORAGE } from "../features/todos/todosSlice";

function saveTodos(todosArray) {
  try {
    localStorage.setItem(STORAGE.key, JSON.stringify(todosArray));
  } catch {
    // ignore write errors
  }
}

export function attachTodosPersistence(store) {
  let prevItems = store.getState().todos.items;

  store.subscribe(() => {
    const nextItems = store.getState().todos.items;
    if (nextItems !== prevItems) {
      prevItems = nextItems;
      saveTodos(nextItems);
    }
  });
}