import { calculate, change } from "./model.js";
import { fields } from "./inputs.js";
export const fmt = (x) =>
  x == null
    ? "—"
    : x !== 0 && (Math.abs(x) < 0.001 || Math.abs(x) > 1e8)
      ? x.toExponential(3)
      : x.toLocaleString("en-US", { maximumFractionDigits: 4 });
export function bars(data) {
  let max = Math.max(...Object.values(data)) || 1;
  return Object.entries(data)
    .map(
      ([k, v]) =>
        `<div class="bar"><span>${k}</span><progress max="${max}" value="${v}" aria-label="${k}"></progress><b>${fmt(v)}</b></div>`,
    )
    .join("");
}
const specs = [
  [
    "ratio",
    0,
    "Bath · L",
    "At fixed cotton mass, doubling the liquor ratio doubles the volume of one bath.",
  ],
  [
    "mass",
    0,
    "Bath · L",
    "At fixed liquor ratio, each kilogram adds R litres to a single bath.",
  ],
  [
    "ratio",
    0,
    "Freshwater · L",
    "Linear at fixed reuse fraction, with a rinse offset.",
  ],
  [
    "mass",
    0,
    "Freshwater · L",
    "At fixed ratio, each additional kilogram adds nR litres before return. Rinsing is fixed.",
  ],
  [
    "ratio",
    2,
    "Batch dye · g",
    "Fixed g/L · larger baths need proportionally more dye at the current equivalent concentration.",
    "g/L",
  ],
  [
    "ratio",
    2,
    "Batch dye · g",
    "Fixed % OWF · changing liquor ratio alone leaves the dye charge unchanged at fixed dry mass.",
    "% OWF",
  ],
  [
    "target",
    1,
    "Input · kWh",
    "Linear with temperature rise plus fixed holding losses.",
  ],
  [
    "eff",
    1,
    "Fuel · kg",
    "Inverse efficiency at fixed heat load. Illustrative fuel equivalent uses the entered LHV even in electric mode.",
  ],
  [
    "dose",
    2,
    "Chemicals · g/kg",
    "Linear concentration sweep in g/L with constant auxiliary charge, overriding OWF mode.",
  ],
  [
    "mass",
    3,
    "Unit · MMK/kg",
    "Fixed allocations spread over more product, creating an inverse component.",
  ],
  ...["price", "dyePrice", "cotton", "hold"].map((k) => [
    k,
    3,
    "Unit · MMK/kg",
    "Linear or flat at fixed resource quantities and hold loss rate.",
  ]),
];
function matched(p) {
  const metric = "Unit · MMK/kg",
    ref = calculate(p)[3][metric];
  return `<details><summary>Equal changes · 10% higher input</summary><p>Change one nonzero input at a time. Each result is the percentage change in cost per saleable kilogram from the selected scenario. These effects apply only to this recipe and these prices.</p>${[
    "ratio",
    "mass",
    "eff",
    "price",
    "water",
    "cotton",
    "dyePrice",
  ]
    .map((k) => {
      let effect = "Outside model bounds";
      if (!p[k]) effect = "Zero starting input";
      else if (!ref) effect = "Undefined at zero cost";
      else {
        try {
          effect =
            fmt(
              change(ref, calculate({ ...p, [k]: p[k] * 1.1 })[3][metric])
                .percent,
            ) + "%";
        } catch {
          /* skip physically inconsistent perturbations */
        }
      }
      return `<div>${fields[k][0]} · <b>${effect}</b></div>`;
    })
    .join("")}</details>`;
}
export function charts(p, focus = null) {
  const dye = calculate(p)[2];
  function get(changes, i, key) {
    try {
      return calculate({ ...p, ...changes })[i][key];
    } catch {
      return null;
    }
  }
  const seq = (min, max) =>
    Array.from({ length: 6 }, (_, i) => min + ((max - min) * i) / 5);
  const temps = seq(p.initial, 100),
    ratios = seq(p.ratio * 0.5, p.ratio * 1.5);
  const plots = specs
    .filter(([, i]) => focus == null || i === focus)
    .map(([k, i, key, note, basis]) => {
      let xs =
        k === "target"
          ? temps
          : k === "eff"
            ? seq(20, 100)
            : k === "ratio"
              ? ratios
              : seq(p[k] * 0.5, (p[k] || 1) * 1.5);
      const vs = xs.map((x) =>
        get(
          {
            [k]: x,
            ...(basis
              ? { mode: basis, dose: dye["Dye · " + basis] }
              : k === "dose"
                ? { mode: "g/L" }
                : k === "eff"
                  ? { source: "Custom fuel" }
                  : {}),
          },
          i,
          key,
        ),
      );
      let max = Math.max(...vs) || 1;
      return `<article class="panel"><h3>${key.replace(/^Input/, "Bath heating input")}${basis ? " · fixed " + basis : ""}</h3><small>vs ${k === "dose" ? "Dye · g/L" : fields[k][0]}</small><svg role="img" aria-label="${key} by ${fields[k][0]} ${basis || ""}. ${xs.map((v, j) => fmt(v) + " gives " + fmt(vs[j])).join(". ")}" viewBox="0 0 360 170">${xs
        .map((x, j) => {
          let X = 34 + j * 58,
            Y = 134 - (vs[j] / max) * 106;
          return (
            `<path d="M${X} 12V142" stroke="var(--line)"/><text x="${X}" y="162">${fmt(x)}</text>` +
            (vs[j] == null
              ? ""
              : `<path stroke="var(--crimson)" stroke-width="2" d="M${X} ${Y} ${vs[j - 1] != null ? "L" + (X - 58) + " " + (134 - (vs[j - 1] / max) * 106) : ""}"/><circle cx="${X}" cy="${Y}" r="4" fill="var(--crimson)"/><text x="${X}" y="${Y - 10}">${fmt(vs[j])}</text>`)
          );
        })
        .join(
          "",
        )}</svg>${note}<button class="editPlot" data-x="${k}">Edit ${fields[k][0]} ↑</button></article>`;
    })
    .join("");
  if (focus != null) return `<div class="plots two">${plots}</div>`;
  const matrix = temps.map((target) =>
    ratios.map((ratio) => get({ target, ratio }, 1, "Input · kWh")),
  );
  let max = Math.max(...matrix.flat()) || 1;
  return `<h2>Sensitivity Analysis</h2><p>Which operating variables influence the results most?</p><p>Compare like changes at the current settings. Plot ranges differ, so slopes alone cannot rank inputs.</p><p>One input varies per plot. Blank points violate input constraints. Edit the selected scenario to recalculate.</p>${matched(p)}<div class="two plots">${plots}</div><h2>Bath heating input · kWh</h2><p>Rows vary target °C, columns vary L/kg. Heating the full bath couples temperature rise to volume. A fixed heated volume removes this dependence.</p><div class="scroll" tabindex="0" role="region" aria-label="Heating matrix"><table><tr><th>°C ↓</th>${ratios.map((x) => "<th>" + fmt(x) + "</th>").join("")}</tr>${matrix.map((row, i) => "<tr><th>" + fmt(temps[i]) + "</th>" + row.map((x) => `<td style="background:rgba(255,199,44,${(x / max) * 0.55})">${fmt(x)}</td>`).join("") + "</tr>").join("")}</table></div>`;
}
