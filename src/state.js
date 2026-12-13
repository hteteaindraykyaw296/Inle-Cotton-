import { defaults, validate } from "./inputs";
export function load() {
  try {
    const pair = JSON.parse(localStorage.getItem("cotton1"));
    for (const key of ["A", "B"]) pair[key].boundary ??= "Unknown";
    validate(pair.A);
    validate(pair.B);
    return pair;
  } catch {
    return { A: { ...defaults }, B: { ...defaults, ratio: 10 } };
  }
}
export const save = (pair) =>
  localStorage.setItem("cotton1", JSON.stringify(pair));
