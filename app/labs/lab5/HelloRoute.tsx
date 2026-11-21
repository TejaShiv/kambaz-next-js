"use client";

import { useEffect, useState } from "react";

export default function HelloRoute() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    const load = async () => {
      const response = await fetch("/api/lab5/hello");
      const data = await response.json();
      setMessage(data.message);
    };
    load();
  }, []);

  return (
    <div id="wd-hello-route">
      <h3>Next.js Route Handler</h3>
      <p>GET /api/lab5/hello</p>
      <h4>{message}</h4>
      <hr />
    </div>
  );
}
