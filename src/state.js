import { validate } from "./inputs.js";
import { example } from "./study.js";
const key = "cotton2";
export function load() {
  try {
    const data = localStorage.getItem(key) ?? localStorage.getItem("cotton1");
    if (!data) return example();
    const { A, B, C = example().C } = JSON.parse(data);
    for (const p of [A, B, C]) {
      p.boundary ??= "Unknown";
      validate(p);
    }
    return { A, B, C };
  } catch {
    return example();
  }
}
export function save(pair, explicit = false) {
  Object.values(pair).forEach(validate);
  const old = localStorage.getItem(key);
  if (old && !explicit) {
    const data = JSON.parse(old);
    for (const k of ["A", "B", "C"]) validate(data[k]);
  }
  localStorage.setItem(key, JSON.stringify(pair));
}
