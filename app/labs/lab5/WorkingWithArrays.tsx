"use client";

import { useState } from "react";
import { TODOS_API } from "./client";

export default function WorkingWithArrays() {
  const [todo, setTodo] = useState({
    id: 1,
    title: "NodeJS Assignment",
    description: "Create a NodeJS server with ExpressJS",
    due: "2026-09-09",
    completed: false,
  });

  return (
    <div id="wd-working-with-arrays">
      <h3>Working with Arrays</h3>

      <h4>Retrieving Arrays</h4>
      <a id="wd-retrieve-todos" href={TODOS_API}>
        Get Todos
      </a>

      <h4>Retrieving an Item from an Array by ID</h4>
      <a id="wd-retrieve-todo-by-id" href={`${TODOS_API}/${todo.id}`}>
        Get Todo by ID
      </a>
      <br />
      <input
        id="wd-todo-id"
        value={todo.id}
        onChange={(e) => setTodo({ ...todo, id: Number(e.target.value) })}
      />

      <h4>Filtering Array Items</h4>
      <a id="wd-retrieve-completed-todos" href={`${TODOS_API}?completed=true`}>
        Get Completed Todos
      </a>

      <h4>Creating new Items in an Array</h4>
      <a id="wd-create-todo" href={`${TODOS_API}/create`}>
        Create Todo
      </a>

      <h4>Deleting from an Array</h4>
      <a id="wd-delete-todo" href={`${TODOS_API}/${todo.id}/delete`}>
        Delete Todo with ID = {todo.id}
      </a>

      <h4>Updating an Item in an Array</h4>
      <a
        id="wd-update-todo-title"
        href={`${TODOS_API}/${todo.id}/title/${todo.title}`}
      >
        Update Title to {todo.title}
      </a>
      <br />
      <input
        id="wd-todo-title"
        value={todo.title}
        onChange={(e) => setTodo({ ...todo, title: e.target.value })}
      />
      <hr />
    </div>
  );
}
