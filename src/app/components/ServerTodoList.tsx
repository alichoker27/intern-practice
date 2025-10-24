import Todo from "./Todo";
import { Suspense } from "react";

interface TodoType {
  id: number;
  title: string;
  completed: boolean;
}

async function getTodos(): Promise<TodoType[]> {
  const res = await fetch("http://localhost:3000/api/todos", {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch todos");
  }

  return res.json();
}

export default function ServerTodoListWrapper() {
  return (
    <Suspense fallback={<p>Loading todos...</p>}>
      <ServerTodoList />
    </Suspense>
  );
}

async function ServerTodoList() {
  let todos: TodoType[] = [];

  try {
    todos = await getTodos();
  } catch (error) {
    return (
      <p className="text-red-500">
        Error loading todos: {(error as Error).message}
      </p>
    );
  }

  if (todos.length === 0) {
    return <p>No todos found.</p>;
  }

  return (
    <div className="space-y-2">
      {todos.map((todo) => (
        <Todo
          key={todo.id}
          title={todo.title}
          completed={todo.completed}
          onToggle={async () => {
            // Optimistic update example
            todo.completed = !todo.completed;
            await fetch("http://localhost:3000/api/todos", {
              method: "PUT",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(todo),
            });
          }}
        />
      ))}
    </div>
  );
}
