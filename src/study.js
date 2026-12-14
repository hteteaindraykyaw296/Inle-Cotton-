import { defaults } from "./inputs.js";
import { calculate, change } from "./model.js";
export function example(ratio = 10) {
  return {
    A: { ...defaults },
    B: { ...defaults, ratio },
    C: { ...defaults, ratio, mode: "% OWF", dose: 3 },
  };
}
export const num = (v, d = 2) =>
  v == null
    ? "—"
    : v
        .toLocaleString("en-GB", {
          maximumFractionDigits: d,
          minimumFractionDigits: d,
        })
        .replace("-", "−");
export function metrics(p) {
  const [w, h, d, c] = calculate(p);
  return {
    "Dry cotton · kg": p.mass,
    "Liquor ratio · L/kg": p.ratio,
    "Bath · L": w["Bath · L"],
    "Freshwater · L": w["Freshwater · L"],
    "Bath heating input · kWh": h["Input · kWh"],
    "Concentration · g/L": d["Dye · g/L"],
    "Dye per bath · % OWF": d["Dye · % OWF"],
    "Batch dye · g": d["Batch dye · g"],
    "Batch cost · MMK": c["Batch · MMK"],
    "Unit cost · MMK/kg": c["Unit · MMK/kg"],
  };
}
export const cost = (p) => calculate(p)[3]["Batch · MMK"];
export const saving = (a, b) => cost(a) - cost(b);
export const reduction = (a, b) => -change(cost(a), cost(b)).percent;
