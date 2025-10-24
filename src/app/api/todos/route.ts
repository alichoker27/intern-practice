import { NextResponse } from "next/server";

// In-memory storage
let todos: Todo[] = [];

interface Todo {
  id: number;
  title: string;
  completed: boolean;
}

// GET all todos
export async function GET() {
  return NextResponse.json(todos);
}

// POST a new todo
export async function POST(request: Request) {
  const body = await request.json();

  // Server-side validation
  if (!body.title || typeof body.title !== "string" || !body.title.trim()) {
    return NextResponse.json({ error: "Title is required" }, { status: 400 });
  }

  const newTodo: Todo = {
    id: Date.now(),
    title: body.title.trim(),
    completed: false,
  };

  todos.push(newTodo);
  return NextResponse.json(newTodo);
}

// PUT to update a todo
export async function PUT(request: Request) {
  const body = await request.json();
  const index = todos.findIndex((t) => t.id === body.id);

  if (index === -1) {
    return NextResponse.json({ error: "Todo not found" }, { status: 404 });
  }

  todos[index] = { ...todos[index], ...body };
  return NextResponse.json(todos[index]);
}

// DELETE a todo
export async function DELETE(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");

  if (!id) {
    return NextResponse.json({ error: "ID is required" }, { status: 400 });
  }

  todos = todos.filter((t) => t.id !== Number(id));
  return NextResponse.json({ success: true });
}
