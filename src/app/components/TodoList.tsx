"use client";
import { useState } from "react";
import Todo from "./Todo";

// Define the Todo type
interface TodoItem {
  id: number;
  title: string;
  completed: boolean;
}

export default function TodoList() {
  const [todos, setTodos] = useState<TodoItem[]>([]);
  const [newTodo, setNewTodo] = useState("");

  // Add a new todo
  const handleAddTodo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTodo.trim()) return;

    const todo: TodoItem = {
      id: Date.now(),
      title: newTodo,
      completed: false,
    };

    setTodos([todo, ...todos]);
    setNewTodo("");
  };

  // Toggle completion
  const handleToggle = (id: number) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  return (
    <div className="max-w-md mx-auto mt-8 p-4 border rounded-lg shadow-md">
      <h1 className="text-xl font-bold mb-4">My Todo List</h1>

      {/* Form to add new todo */}
      <form onSubmit={handleAddTodo} className="flex gap-2 mb-4">
        <input
          type="text"
          placeholder="Add a new todo"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          className="flex-1 p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <button
          type="submit"
          className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
        >
          Add
        </button>
      </form>

      {/* Render todos */}
      <div className="flex flex-col gap-2">
        {todos.length === 0 && (
          <p className="text-gray-500 text-sm">No todos yet!</p>
        )}
        {todos.map((todo) => (
          <Todo
            key={todo.id}
            title={todo.title}
            completed={todo.completed}
            onToggle={() => handleToggle(todo.id)}
          />
        ))}
      </div>
    </div>
  );
}
