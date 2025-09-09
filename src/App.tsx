import React, { useState, useEffect, useMemo } from "react";

import { TodoForm } from "./components/TodoForm";
import { FilterBar } from "./components/FilterBar";
import { StatsBar } from "./components/StatsBar";
import { ThemeToggle } from "./components/ThemeToggle";
import { useLocalStorage } from "./hooks/useLocalStorage";
import type { Filter, Todo } from "./types/todo";
import { TodoList } from "./components/TodoList";

const STORAGE_KEY = "todo-app:v1";

const App: React.FC = () => {
  const [todos, setTodos] = useLocalStorage<Todo[]>(STORAGE_KEY, []);
  const [filter, setFilter] = useState<Filter>("all");

  const filtered = useMemo(() => {
    switch (filter) {
      case "active":
        return todos.filter((t) => !t.completed);
      case "completed":
        return todos.filter((t) => t.completed);
      default:
        return todos;
    }
  }, [todos, filter]);

  const remaining = useMemo(
    () => todos.filter((t) => !t.completed).length,
    [todos]
  );

  const addTodo = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const todo: Todo = {
      id: crypto.randomUUID(),
      text: trimmed,
      completed: false,
      createdAt: Date.now(),
    };
    setTodos((prev) => [todo, ...prev]);
  };

  const toggleTodo = (id: string) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const deleteTodo = (id: string) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  const editTodo = (id: string, text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, text: trimmed } : t))
    );
  };

  const clearCompleted = () =>
    setTodos((prev) => prev.filter((t) => !t.completed));

  useEffect(() => {
    document.title = `To-Do (${remaining} restante)`;
  }, [remaining]);

  return (
    <div className="app">
      <header className="app__header">
        <h1 className="app__title">To-Do</h1>
        <ThemeToggle />
      </header>
      <main className="app__content">
        <TodoForm onAdd={addTodo} />
        <FilterBar value={filter} onChange={setFilter} />
        <TodoList
          todos={filtered}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
          onEdit={editTodo}
        />
        <StatsBar
          total={todos.length}
          remaining={remaining}
          onClearCompleted={clearCompleted}
        />
      </main>
      <footer className="app__footer">
        <small>
          Vite + React + TyoeScrip + SCSS {new Date().getFullYear()}
        </small>
      </footer>
    </div>
  );
};

export default App;
