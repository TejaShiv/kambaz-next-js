"use client";

import { useEffect, useState } from "react";
import * as client from "./client";

export default function HttpClient() {
  const [welcome, setWelcome] = useState("");

  const fetchWelcome = async () => {
    setWelcome(await client.fetchWelcome());
  };

  useEffect(() => {
    fetchWelcome();
  }, []);

  return (
    <div id="wd-http-client">
      <h3>Retrieving Data from a Server on Component Load</h3>
      <h4>Welcome: {welcome}</h4>
      <hr />
    </div>
  );
}
