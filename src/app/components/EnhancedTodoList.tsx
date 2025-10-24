"use client";

import { useState } from "react";
import Todo from "./Todo";
import useTodos, { Filter } from "../hooks/useTodos";

export default function EnhancedTodoList() {
  const [newTodo, setNewTodo] = useState("");
  const {
    filteredTodos,
    filter,
    setFilter,
    addTodo,
    toggleTodo,
    deleteTodo,
    clearCompleted,
  } = useTodos();

  const handleAddTodo = (e: React.FormEvent) => {
    e.preventDefault();
    addTodo(newTodo);
    setNewTodo("");
  };

  return (
    <div className="max-w-md mx-auto mt-8 p-4 border rounded-lg shadow-md space-y-4">
      <h1 className="text-xl font-bold">Enhanced Todo List</h1>

      {/* Add Todo Form */}
      <form onSubmit={handleAddTodo} className="flex gap-2">
        <input
          type="text"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          placeholder="Add a new todo..."
          className="flex-1 px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <button
          type="submit"
          className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
        >
          Add
        </button>
      </form>

      {/* Filters */}
      <div className="flex gap-2">
        {(["all", "active", "completed"] as Filter[]).map((f) => (
          <button
            key={f}
            className={`px-3 py-1 rounded-md ${
              filter === f
                ? "bg-blue-500 text-white"
                : "bg-gray-200 text-gray-700"
            }`}
            onClick={() => setFilter(f)}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      {/* Todo List */}
      <div className="space-y-2">
        {filteredTodos.length === 0 && (
          <p className="text-gray-500">No todos here!</p>
        )}
        {filteredTodos.map((todo) => (
          <div key={todo.id} className="flex items-center justify-between">
            <Todo
              title={todo.title}
              completed={todo.completed}
              onToggle={() => toggleTodo(todo.id)}
            />
            <button
              onClick={() => deleteTodo(todo.id)}
              className="ml-2 px-2 py-1 text-red-500 hover:text-red-700"
            >
              Delete
            </button>
          </div>
        ))}
      </div>

      {/* Clear Completed */}
      <button
        onClick={clearCompleted}
        className="mt-2 px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600"
      >
        Clear Completed
      </button>
    </div>
  );
}
