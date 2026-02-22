# React Redux Todo Application

A complete todo list application built with React, Redux Toolkit, and Vite. This project demonstrates state management with Redux, local persistence, and modern React development practices.

## Features

- Add new todos
- Toggle todo completion status
- Edit existing todos
- Delete todos
- Filter todos by status (All, Active, Completed)
- Persistent storage using localStorage
- Unit tests with Vitest and React Testing Library

## Technologies Used

- React 19.2.0
- Redux Toolkit 2.11.2
- React Redux 9.2.0
- Vite 7.3.1 (Build tool)
- Vitest 4.0.18 (Testing framework)
- React Testing Library 16.3.2
- ESLint (Code linting)

## Getting Started

Follow these steps to run the project on your local machine.

### Prerequisites

Make sure you have Node.js installed on your system. This project requires Node.js version 14 or higher.

### Step 1: Clone the Repository

```bash
git clone <repository-url>
cd reactredux-todo-complete
```

### Step 2: Install Dependencies

Install all required packages using npm:

```bash
npm install
```

This will install all dependencies listed in package.json including React, Redux Toolkit, and development tools.

### Step 3: Start the Development Server

Run the development server:

```bash
npm run dev
```

The application will open in your browser at http://localhost:5173 (or another port if 5173 is in use).

### Step 4: Build for Production

To create a production build:

```bash
npm run build
```

The optimized files will be generated in the `dist` folder.

### Step 5: Preview Production Build

To preview the production build locally:

```bash
npm run preview
```

## Running Tests

This project includes unit tests for the Redux slice. To run the tests:

```bash
npm test
```

To run tests in watch mode during development:

```bash
npm test -- --watch
```

## Project Structure

```
reactredux-todo-complete/
├── public/              # Static assets
├── src/
│   ├── app/
│   │   ├── store.js            # Redux store configuration
│   │   └── persistTodos.js     # localStorage middleware
│   ├── features/
│   │   └── todos/
│   │       ├── todosSlice.js      # Redux slice for todos
│   │       ├── todosSlice.test.js # Unit tests
│   │       ├── TodoList.jsx       # Todo list component
│   │       ├── TodoItem.jsx       # Individual todo item
│   │       └── Filters.jsx        # Filter buttons component
│   ├── App.jsx          # Main application component
│   ├── main.jsx         # Application entry point
│   ├── App.css          # App styles
│   ├── todo.css         # Todo-specific styles
│   └── index.css        # Global styles
├── index.html           # HTML template
├── package.json         # Project dependencies and scripts
├── vite.config.js       # Vite configuration
└── eslint.config.js     # ESLint configuration
```

## How to Use the Application

### Adding a Todo

1. Type your todo text in the input field at the top
2. Press Enter or click the "Add" button
3. The todo will appear in the list below

### Toggling Todo Completion

- Click anywhere on a todo item to toggle between completed and active status
- Completed todos will have a line through them

### Editing a Todo

1. Click the edit button (pencil icon) on a todo item
2. Modify the text in the input field
3. Press Enter or click the checkmark to save
4. Press Escape or click the X to cancel editing

### Deleting a Todo

- Click the delete button (X icon) on a todo item to remove it permanently

### Filtering Todos

Use the filter buttons to view:
- **All**: Shows all todos
- **Active**: Shows only incomplete todos
- **Completed**: Shows only completed todos

### Data Persistence

All todos are automatically saved to your browser's localStorage. Your todos will persist even after refreshing the page or closing the browser.

## Code Linting

To check code quality and style:

```bash
npm run lint
```

## Key Features Explained

### Redux State Management

The application uses Redux Toolkit for predictable state management with the following actions:
- `add`: Creates a new todo with a unique ID
- `toggle`: Toggles the completion status of a todo
- `remove`: Deletes a todo from the list
- `setFilter`: Changes the active filter
- `updateText`: Updates the text of an existing todo

### localStorage Persistence

A custom middleware (`persistTodos.js`) automatically saves the todo list to localStorage whenever the state changes, ensuring data persists across browser sessions.

### Component Architecture

The application follows a modular component structure:
- **App**: Main container with todo input form
- **TodoList**: Renders filtered todo items
- **TodoItem**: Individual todo with edit, delete, and toggle functionality
- **Filters**: Filter buttons for viewing different todo states

## Browser Compatibility

This application works in all modern browsers that support ES6+ features:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

Copyright (c) 2026 Nilma. All rights reserved.

This project is for educational purposes only.

## Learning Resources

This project demonstrates:
- React hooks (useState, useDispatch, useSelector)
- Redux Toolkit slice pattern
- Immutable state updates with Immer (built into Redux Toolkit)
- Component composition
- Form handling in React
- Conditional rendering
- Event handling
- localStorage API
- Unit testing with Vitest
- Build optimization with Vite

---

Created for educational purposes by Nilma.
