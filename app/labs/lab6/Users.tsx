"use client";

import { useEffect, useState } from "react";
import * as client from "./client";
import type { User } from "./client";

export default function Users() {
  const [users, setUsers] = useState<User[]>([]);
  const [name, setName] = useState("");

  const load = async (query?: string) => {
    setUsers(await client.fetchUsers(query));
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div id="wd-users">
      <h3>Users</h3>
      <button type="button" onClick={() => load()}>All</button>{" "}
      <button type="button" onClick={() => load("role=FACULTY")}>Faculty</button>{" "}
      <button type="button" onClick={() => load("role=STUDENT")}>Students</button>
      <br />
      <input
        id="wd-user-name"
        value={name}
        placeholder="Search by name"
        onChange={(e) => setName(e.target.value)}
      />{" "}
      <button type="button" onClick={() => load(`name=${name}`)}>
        Search
      </button>
      <ul>
        {users.map((user) => (
          <li key={user._id}>
            {user.firstName} {user.lastName} ({user.role})
          </li>
        ))}
      </ul>
      <hr />
    </div>
  );
}
