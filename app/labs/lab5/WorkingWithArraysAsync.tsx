"use client";

import { useEffect, useState } from "react";
import * as client from "./client";
import type { Todo } from "./client";

export default function WorkingWithArraysAsync() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const fetchTodos = async () => {
    setTodos(await client.fetchTodos());
  };

  const removeTodo = async (todo: Todo) => {
    setTodos(await client.removeTodo(todo));
  };

  const createTodo = async () => {
    setTodos(await client.createTodo());
  };

  const updateTitle = async (todo: Todo) => {
    try {
      setTodos(await client.updateTodoTitle(todo));
    } catch (error) {
      setErrorMessage("Unable to update that todo");
      console.error(error);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  return (
    <div id="wd-asynchronous-arrays">
      <h3>Working with Arrays Asynchronously</h3>
      {errorMessage && (
        <div id="wd-todo-error-message" style={{ color: "red" }}>
          {errorMessage}
        </div>
      )}
      <h4>
        Todos
        <button
          type="button"
          id="wd-create-todo-async"
          onClick={createTodo}
          style={{ marginLeft: 8 }}
        >
          Add
        </button>
      </h4>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            <input
              value={todo.title}
              onChange={(e) =>
                setTodos(
                  todos.map((t) =>
                    t.id === todo.id ? { ...t, title: e.target.value } : t
                  )
                )
              }
            />{" "}
            <button type="button" onClick={() => updateTitle(todo)}>
              Update
            </button>{" "}
            <button
              type="button"
              id="wd-remove-todo-async"
              onClick={() => removeTodo(todo)}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
      <hr />
    </div>
  );
}
