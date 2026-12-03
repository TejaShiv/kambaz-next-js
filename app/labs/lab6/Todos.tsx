"use client";

import { useEffect, useState } from "react";
import * as client from "./client";
import type { Todo } from "./client";

export default function Todos() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [title, setTitle] = useState("");
  const [error, setError] = useState<string | null>(null);

  const load = async () => {
    try {
      setTodos(await client.fetchTodos());
    } catch {
      setError("Could not load todos");
    }
  };

  const add = async () => {
    if (!title.trim()) return;
    await client.createTodo({ title });
    setTitle("");
    load();
  };

  const toggle = async (todo: Todo) => {
    await client.updateTodo({ ...todo, completed: !todo.completed });
    load();
  };

  const remove = async (todoId: string) => {
    await client.deleteTodo(todoId);
    load();
  };

  const showCompleted = async (completed: boolean) => {
    setTodos(await client.fetchCompletedTodos(completed));
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div id="wd-todos">
      <h3>Todos</h3>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <input
        id="wd-todo-title"
        value={title}
        placeholder="New todo"
        onChange={(e) => setTitle(e.target.value)}
      />{" "}
      <button type="button" id="wd-add-todo" onClick={add}>
        Add
      </button>{" "}
      <button type="button" onClick={() => showCompleted(true)}>
        Completed
      </button>{" "}
      <button type="button" onClick={() => showCompleted(false)}>
        Not completed
      </button>{" "}
      <button type="button" onClick={load}>
        All
      </button>
      <ul>
        {todos.map((todo) => (
          <li key={todo._id}>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggle(todo)}
            />{" "}
            {todo.title}{" "}
            <button type="button" onClick={() => remove(todo._id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
      <hr />
    </div>
  );
}
