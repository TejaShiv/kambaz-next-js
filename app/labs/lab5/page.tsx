import EnvironmentVariables from "./Environment";
import PathParameters from "./PathParameters";
import QueryParameters from "./QueryParameters";
import WorkingWithObjects from "./WorkingWithObjects";
import WorkingWithArrays from "./WorkingWithArrays";
import WorkingWithArraysAsync from "./WorkingWithArraysAsync";
import HttpClient from "./HttpClient";
import HelloRoute from "./HelloRoute";
import NextCalculator from "./NextCalculator";

export default function Lab5() {
  return (
    <div id="wd-lab5">
      <h2>Lab 5</h2>
      <EnvironmentVariables />
      <PathParameters />
      <QueryParameters />
      <WorkingWithObjects />
      <WorkingWithArrays />
      <HttpClient />
      <WorkingWithArraysAsync />
      <HelloRoute />
      <NextCalculator />
    </div>
  );
}
