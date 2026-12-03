"use client";

import { useEffect, useState } from "react";
import * as client from "./client";

export default function Status() {
  const [status, setStatus] = useState<Record<string, unknown> | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        setStatus(await client.fetchStatus());
      } catch {
        setError("Could not reach the server");
      }
    };
    load();
  }, []);

  return (
    <div id="wd-mongo-connection">
      <h3>MongoDB Connection</h3>
      <p>Server: {client.REMOTE_SERVER}</p>
      {error && <p style={{ color: "red" }}>{error}</p>}
      {status && <pre>{JSON.stringify(status, null, 2)}</pre>}
      <hr />
    </div>
  );
}
