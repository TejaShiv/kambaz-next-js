"use client";

import { useState } from "react";

export default function NextCalculator() {
  const [a, setA] = useState("10");
  const [b, setB] = useState("5");
  const [operation, setOperation] = useState("add");
  const [result, setResult] = useState<string>("");

  const calculate = async () => {
    const response = await fetch(
      `/api/lab5/calculator?a=${a}&b=${b}&operation=${operation}`
    );
    const data = await response.json();
    setResult(JSON.stringify(data));
  };

  return (
    <div id="wd-next-calculator">
      <h3>Next.js Calculator Web API</h3>
      <label htmlFor="wd-next-a">Operand A</label>
      <input id="wd-next-a" value={a} onChange={(e) => setA(e.target.value)} />
      <br />
      <label htmlFor="wd-next-b">Operand B</label>
      <input id="wd-next-b" value={b} onChange={(e) => setB(e.target.value)} />
      <br />
      <label htmlFor="wd-next-operation">Operation</label>
      <select
        id="wd-next-operation"
        value={operation}
        onChange={(e) => setOperation(e.target.value)}
      >
        <option value="add">add</option>
        <option value="subtract">subtract</option>
        <option value="multiply">multiply</option>
        <option value="divide">divide</option>
      </select>
      <br />
      <button type="button" id="wd-next-calculate" onClick={calculate}>
        Calculate
      </button>
      <pre>{result}</pre>
      <hr />
    </div>
  );
}
