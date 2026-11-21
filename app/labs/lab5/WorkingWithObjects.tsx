"use client";

import { useState } from "react";
import { LAB5 } from "./client";

export default function WorkingWithObjects() {
  const [assignment, setAssignment] = useState({
    id: 1,
    title: "NodeJS Assignment",
    description: "Create a NodeJS server with ExpressJS",
    due: "2026-12-10",
    completed: false,
    score: 0,
  });
  const [module, setModule] = useState({
    id: "M101",
    name: "Web Development",
    description: "Introduction to web development",
    course: "RS101",
  });

  return (
    <div id="wd-working-with-objects">
      <h3>Working With Objects</h3>

      <h4>Retrieving Objects</h4>
      <a id="wd-retrieve-assignments" href={`${LAB5}/assignment`}>
        Get Assignment
      </a>
      <br />
      <a id="wd-retrieve-module" href={`${LAB5}/module`}>
        Get Module
      </a>

      <h4>Retrieving Properties</h4>
      <a id="wd-retrieve-assignment-title" href={`${LAB5}/assignment/title`}>
        Get Assignment Title
      </a>
      <br />
      <a id="wd-retrieve-module-name" href={`${LAB5}/module/name`}>
        Get Module Name
      </a>

      <h4>Modifying Properties</h4>
      <a
        id="wd-update-assignment-title"
        href={`${LAB5}/assignment/title/${assignment.title}`}
      >
        Update Assignment Title
      </a>
      <br />
      <input
        id="wd-assignment-title"
        value={assignment.title}
        onChange={(e) =>
          setAssignment({ ...assignment, title: e.target.value })
        }
      />
      <br />
      <a id="wd-update-module-name" href={`${LAB5}/module/name/${module.name}`}>
        Update Module Name
      </a>
      <br />
      <input
        id="wd-module-name"
        value={module.name}
        onChange={(e) => setModule({ ...module, name: e.target.value })}
      />
      <hr />
    </div>
  );
}
