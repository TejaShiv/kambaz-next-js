"use client";

import { REMOTE_SERVER } from "./client";

export default function EnvironmentVariables() {
  return (
    <div id="wd-environment-variables">
      <h3>Environment Variables</h3>
      Remote server: {REMOTE_SERVER}
      <hr />
    </div>
  );
}
