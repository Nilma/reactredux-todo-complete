import { createSlice, nanoid } from "@reduxjs/toolkit";

const STORAGE_KEY = "redux-todo-items";

function loadTodos() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

const initialState = {
  items: loadTodos(),
  filter: "all", // all | active | completed
};

const todosSlice = createSlice({
  name: "todos",
  initialState,
  reducers: {
    add: {
      reducer: (state, action) => {
        state.items.push(action.payload);
      },
      prepare: (text) => ({
        payload: { id: nanoid(), text, completed: false },
      }),
    },
    toggle: (state, action) => {
      const t = state.items.find((x) => x.id === action.payload);
      if (t) t.completed = !t.completed;
    },
    remove: (state, action) => {
      state.items = state.items.filter((x) => x.id !== action.payload);
    },

    // ✅ new: filters
    setFilter: (state, action) => {
      state.filter = action.payload; // "all" | "active" | "completed"
    },

    // ✅ new: editing
    updateText: (state, action) => {
      const { id, text } = action.payload;
      const t = state.items.find((x) => x.id === id);
      if (t) t.text = text;
    },
  },
});

export const { add, toggle, remove, setFilter, updateText } = todosSlice.actions;
export default todosSlice.reducer;

export const STORAGE = { key: STORAGE_KEY };