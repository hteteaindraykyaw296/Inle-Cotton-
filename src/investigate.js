import { calculate, change } from "./model";
import { defaults, fields } from "./inputs";
import { inlineMath } from "./equations";
import { paths } from "./diagrams";
import { link } from "./figures";
import { fmt } from "./charts";

const studies = [
  [
    "Water",
    "What if we used less water?",
    0,
    "ratio",
    5,
    30,
    10,
    "V=mR",
    "Dry cotton mass fixes the slope. Doubling the ratio doubles bath volume. Rinse and treated return affect freshwater separately.",
    "Test wetting and shade uniformity.",
  ],
  [
    "Temperature",
    "What if we lowered the temperature?",
    1,
    "target",
    25,
    95,
    45,
    "Q=m_w C_p(T_f-T_i), \\quad E=Q/(3600\\eta)",
    "At 1 kg/L and 4.186 kJ/(kg K), sensible heat scales with temperature rise. Efficiency converts useful heat to purchased energy.",
    "Verify uptake, fixation and colour fastness at the lower temperature.",
  ],
  [
    "Efficiency",
    "What if heating became more efficient?",
    1,
    "eff",
    30,
    100,
    85,
    "m_f=Q/(1000\\,LHV\\,\\eta)",
    "For fixed useful heat in kJ, fuel mass falls inversely with efficiency. Divide percent by 100 for η. LHV is in MJ/kg.",
    "Meter fuel and check the bath reaches and holds its target. Wood moisture and species affect LHV.",
  ],
  [
    "Concentration",
    "What if we changed dye dosage?",
    2,
    "dose",
    0,
    5,
    1,
    "D=CV",
    "At fixed volume each extra gram per litre adds one gram for every litre in the bath.",
    "Applied dye cannot establish absorption, shade or wash fastness.",
  ],
  [
    "Dosing basis",
    "Does a smaller bath always save dye?",
    2,
    "ratio",
    5,
    30,
    10,
    "D=10m\\,\\mathrm{OWF},\\quad C=D/V",
    "Compare 2 g/L with 3% on weight of fibre at the same smaller volume. Fixed OWF keeps dye mass constant while concentration rises as volume falls.",
    "Measure exhaustion and shade variation before choosing a recipe.",
  ],
  [
    "Fuel price",
    "What if fuel prices increased?",
    3,
    "price",
    0,
    500,
    200,
    "c=(B_{other}+p_f m_f)/(mY)",
    "With fuel mass and saleable yield fixed, unit cost changes linearly with price. Y is a fraction.",
    "Check invoices, actual yield and price variability.",
  ],
  [
    "Combined",
    "Can using fewer resources compromise quality?",
    3,
    "ratio",
    5,
    30,
    10,
    "B=\\sum q_i p_i+B_{fixed}",
    "Change both bath size and temperature. Reduced heating and dye charges can lower costs, but this comparison cannot isolate a single cause.",
    "Uneven shade or reduced strength could lower saleable yield. Test both before adoption.",
  ],
];
const measures = [
  [0, "Bath · L"],
  [0, "Freshwater · L"],
  [1, "Sensible · kJ"],
  [1, "Input · kWh"],
  [1, "Fuel · kg"],
  [2, "Batch dye · g"],
  [2, "Dye · g/L"],
  [2, "Dye · % OWF"],
  [3, "Batch · MMK"],
  [3, "Unit · MMK/kg"],
];

export function paired(a, b) {
  const results = [calculate(a), calculate(b)];
  const keys = Object.keys(fields);
  const changed = keys.filter((k) => a[k] !== b[k]);
  const labels = (keys) => keys.map((k) => fields[k][0]).join(", ") || "None";
  return `<p><b>Changed</b> · ${changed.map((k) => fields[k][0] + " (" + a[k] + " → " + b[k] + ")").join(", ") || "None"}</p>
 <details><summary>Controlled inputs</summary>${labels(keys.filter((k) => !changed.includes(k)))}</details>
 <div class="twins">${[a, b]
   .map((p, i) => {
     const [w, e, d, c] = results[i];
     const height =
       (80 * w["Bath · L"]) / Math.max(...results.map((r) => r[0]["Bath · L"]));
     return `<div><b>${i ? "Alternative" : "Reference"}</b>
 <svg aria-hidden="true" viewBox="0 0 220 124"><path fill="#dae7e4" d="M20 12h180v92H20z"/><rect x="20" y="${104 - height}" width="180" height="${height}" fill="#276966"/><path d="M20 12v92h180V12M45 105v12m130-12v12" stroke="#591529" stroke-width="5" fill="none"/><path d="M43 18h134M110 18v72m-25-5 50 9" stroke="#bf862b" stroke-width="4"/></svg>
 ${fmt(w["Bath · L"])} L · ${p.target} °C<br>${fmt(d["Batch dye · g"])} g dye<br>${fmt(e["Input · kWh"])} kWh<br>${fmt(c["Batch · MMK"])} MMK</div>`;
   })
   .join("")}</div>
 <small>Per-bath levels share a volume scale. Bars compare batch results within each row. Percentages use the reference. A dash means no defined percentage.</small>
 ${measures
   .map(([i, k]) => {
     const [x, y] = results.map((r) => r[i][k]),
       diff = change(x, y);
     return `<div class="delta"><b>${k}</b><span>${fmt(x)} → ${fmt(y)}</span><span>Δ ${fmt(diff.absolute)} (${diff.percent === null ? "—" : fmt(diff.percent) + "%"})</span>${[x, y].map((v) => `<i style="width:${(100 * v) / (Math.max(x, y) || 1)}%"></i>`).join("")}</div>`;
   })
   .join("")}`;
}

export function investigate(root, model = -1) {
  const options = studies.filter((s) => model < 0 || s[2] === model);
  root.innerHTML = `<h2>One batch, different decisions</h2><p>Illustrative trials · Independent of your saved scenarios. Choose a question, then adjust the alternative.</p><div class="choices">${options.map(([label]) => `<button>${label}</button>`).join("")}</div><div class="trial"></div>`;
  const panel = root.querySelector(".trial");
  const buttons = root.querySelectorAll(".choices button");
  function choose(index) {
    buttons.forEach((b, i) => b.setAttribute("aria-pressed", i === index));
    const [label, q, module, key, min, max, value, formula, meaning, limit] =
      options[index];
    const base = { ...defaults, source: "Custom fuel" };
    const basis = label === "Dosing basis",
      combined = label === "Combined";
    const controls = (k, lo, hi, v) =>
      `<label>${k === "price" ? "Fuel price · MMK/kg" : k === "dose" ? "Dye · g/L" : fields[k][0]} <output></output><input data-factor="${k}" type="range" min="${lo}" max="${hi}" step="${k === "dose" ? 0.1 : 1}" value="${v}"></label>`;
    panel.innerHTML = `<h3>${q}</h3><p>Reference · 1 kg cotton, 15 L, 25 → 55 °C, 70% efficiency, fuel at 20 MJ/kg and 100 MMK/kg, 2 g/L dye. One bath without rinsing, vessel or fabric heating, or holding losses.</p>
 ${controls(key, min, max, value)}${combined ? controls("target", 25, 95, 45) : ""}${basis ? "<label>Alternative dye basis<select><option>3% OWF</option><option>2 g/L</option></select></label>" : ""}
 <button>Reset trial</button><p>${meaning}</p>
 <details><summary>Governing equation and assumptions</summary>${inlineMath(formula)}<p>${link("references", "Variable definitions, units and sources")}</p></details>
 <p><b>Pending validation</b> · ${limit} ${link(paths[module], "Explore the model")}</p>
 <div class="result" aria-live="polite"></div>`;
    function draw() {
      const alternative = { ...base };
      for (const input of panel.querySelectorAll("input")) {
        alternative[input.dataset.factor] = input.valueAsNumber;
        input.previousElementSibling.textContent = input.value;
      }
      if (basis && !panel.querySelector("select").selectedIndex)
        Object.assign(alternative, { mode: "% OWF", dose: 3 });
      panel.querySelector(".result").innerHTML = paired(base, alternative);
    }
    panel.oninput = draw;
    panel.querySelector("button").onclick = () => {
      choose(index);
      panel.querySelector("input").focus();
    };
    draw();
  }
  buttons.forEach((b, i) => (b.onclick = () => choose(i)));
  choose(0);
}

// Preserve the same SVG nodes across edits so only physical quantities transition.
export function streamView(el, p, [water, energy, dye, cost]) {
  if (!el.firstElementChild)
    el.innerHTML = `<svg viewBox="0 0 350 176" aria-hidden="true" fill="none" stroke="#591529" stroke-width="2.5">
 <path d="M12 36h62v32H12zM20 68v16m46-16v16M15 45l55 13M15 58l55-13M35 36V21h19v15"/>
 <path d="M75 52h46l-6-6m6 6-6 6M236 52h47l-6-6m6 6-6 6"/>
 <path d="M150 12v27l-5-6m5 6 5-6" stroke="#276966"/><path d="M201 10v29l-5-6m5 6 5-6" stroke="#a6192e"/>
 <rect data-level x="131" y="46" width="98" height="76" stroke="none" fill="#27746c"/>
 <path d="M129 42v82h102V42M140 124v14m80-14v14" stroke-width="4"/>
 <path d="M178 20v86m-25-6 50 9" stroke="#c49228" stroke-width="5"/>
 <path data-heat d="M150 136h14l6-7 8 13 7-13 7 7h17" stroke="#a6192e"/>
 <path d="M290 30h44v65h-44zM298 30v65m9-65v65m9-65v65m9-65v65M290 45h44m-44 32h44"/>
 <g fill="#591529" stroke="none" text-anchor="middle" font-size="12"><text x="42" y="107">Yarn</text><text x="180" y="162">Heated bath</text><text x="312" y="114">Textile</text></g></svg><div></div>`;
  const v = water["Bath · L"],
    h = energy["Input · kWh"];
  el.querySelector("[data-level]").style.transform =
    "scaleY(" + v / (15 + v) + ")";
  el.querySelector("[data-heat]").style.strokeWidth = 1 + (7 * h) / (1 + h);
  el.lastElementChild.innerHTML = `<b>${fmt(p.mass)} kg yarn → ${fmt(v)} L/bath → ${fmt(cost["Saleable · kg"])} kg accepted</b><br>${fmt(dye["Batch dye · g"])} g dye · ${fmt(dye["Auxiliary · g"])} g auxiliary · ${fmt(h)} kWh · ${p.source}<br><small>Conceptual indicators. Fill and heater line thickness rise with bath volume and batch input. Neither represents equipment capacity. Weaving is mechanical and separate from wet processing.</small>`;
}
