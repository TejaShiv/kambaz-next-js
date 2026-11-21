"use client";

import { useState } from "react";
import { LAB5 } from "./client";

export default function QueryParameters() {
  const [a, setA] = useState("34");
  const [b, setB] = useState("23");

  const link = (operation: string) =>
    `${LAB5}/calculator?operation=${operation}&a=${a}&b=${b}`;

  return (
    <div id="wd-query-parameters">
      <h3>Query Parameters</h3>
      <label htmlFor="wd-query-a">Operand A</label>
      <input id="wd-query-a" value={a} onChange={(e) => setA(e.target.value)} />
      <br />
      <label htmlFor="wd-query-b">Operand B</label>
      <input id="wd-query-b" value={b} onChange={(e) => setB(e.target.value)} />
      <br />
      <a id="wd-query-add" href={link("add")}>Add {a} + {b}</a>
      <br />
      <a id="wd-query-subtract" href={link("subtract")}>Subtract {a} - {b}</a>
      <br />
      <a id="wd-query-multiply" href={link("multiply")}>Multiply {a} * {b}</a>
      <br />
      <a id="wd-query-divide" href={link("divide")}>Divide {a} / {b}</a>
      <hr />
    </div>
  );
}
