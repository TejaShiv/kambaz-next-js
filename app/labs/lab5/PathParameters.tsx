"use client";

import { useState } from "react";
import { LAB5 } from "./client";

export default function PathParameters() {
  const [a, setA] = useState("34");
  const [b, setB] = useState("23");

  const link = (op: string) => `${LAB5}/${op}/${a}/${b}`;

  return (
    <div id="wd-path-parameters">
      <h3>Path Parameters</h3>
      <label htmlFor="wd-path-a">Operand A</label>
      <input id="wd-path-a" value={a} onChange={(e) => setA(e.target.value)} />
      <br />
      <label htmlFor="wd-path-b">Operand B</label>
      <input id="wd-path-b" value={b} onChange={(e) => setB(e.target.value)} />
      <br />
      <a id="wd-path-add" href={link("add")}>Add {a} + {b}</a>
      <br />
      <a id="wd-path-subtract" href={link("subtract")}>Subtract {a} - {b}</a>
      <br />
      <a id="wd-path-multiply" href={link("multiply")}>Multiply {a} * {b}</a>
      <br />
      <a id="wd-path-divide" href={link("divide")}>Divide {a} / {b}</a>
      <hr />
    </div>
  );
}
