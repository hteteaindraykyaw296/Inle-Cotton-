import { fmt } from "./charts.js";
import { calculate } from "./model.js";
export const paths = [
  "simulation/water",
  "simulation/energy",
  "simulation/dye",
  "simulation/economics",
];
export const subjects = [
  [
    "Water and liquor ratio",
    "How much freshwater does a larger bath require?",
    "A deeper bath can raise withdrawals even at the same output. Conservation of water separates process demand from treated return and net discharge.",
    "Meter each fill, collect drains, weigh wet yarn and measure evaporation and return.",
    "Freshwater · L",
    "V = mR",
  ],
  [
    "Thermal energy and fuel",
    "How much fuel does a hotter bath require?",
    "Heating a larger water mass requires more sensible heat. The first law relates useful demand to purchased input through heater efficiency.",
    "Record temperature over time, metered input, vessel capacity and holding losses.",
    "Input · kWh",
    "Q=mC_p\\Delta T",
  ],
  [
    "Dye and chemical dosage",
    "Does a smaller bath always reduce the dye charge?",
    "A recipe specified per litre changes with fill volume. A recipe based on fabric weight changes with dry mass. Neither predicts colour uptake.",
    "Weigh each charge and measure residual dye, fixation and wash fastness.",
    "Batch dye · g",
    "D = CV",
  ],
  [
    "Resource and cost modelling",
    "What determines the cost of one saleable kilogram?",
    "Rejects spread expenditure over fewer kilograms. A batch ledger combines variable charges and allocated costs before dividing by saleable yield.",
    "Reconcile invoices, labour logs, equipment allocations and accepted dry mass.",
    "Unit · MMK/kg",
    "C=\\frac{B}{mY}",
  ],
];
const repeat = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");
export function weave() {
  return `<div class="plate"><svg viewBox="0 0 560 420" role="img" aria-label="Conceptual plain weave with gold weft threads crossing ivory warp threads alternately above and below.">
<defs>
<linearGradient id="warp"><stop stop-color="#c5a586"/><stop offset=".48" stop-color="#fff8de"/><stop offset="1" stop-color="#c6a382"/></linearGradient>
<linearGradient id="weft" x2="0" y2="1"><stop stop-color="#d58e16"/><stop offset=".48" stop-color="#ffda64"/><stop offset="1" stop-color="#d18e18"/></linearGradient>
<pattern id="mesh" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M0 28V0H28" fill="none" stroke="#fff" opacity=".14"/></pattern>
<pattern id="yarn" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M-1 1l10 6" stroke="#570919" opacity=".28"/></pattern>
</defs>
<rect width="560" height="420" fill="url(#mesh)"/>
<g transform="translate(104 115) matrix(1 -.19 .32 .85 0 0)">
${repeat(10, (i) => `<g transform="translate(${i * 28} 0)"><rect y="-46" width="22" height="362" fill="url(#warp)"/><rect y="-46" width="22" height="362" fill="url(#yarn)"/></g>`)}
${repeat(10, (j) => `<g transform="translate(0 ${28 * j})"><rect x="-48" width="374" height="22" fill="url(#weft)"/><rect x="-48" width="374" height="22" fill="url(#yarn)"/>${repeat(5, (i) => `<g transform="translate(${56 * i + (j % 2) * 28} -2)"><rect width="22" height="26" fill="url(#warp)"/><rect width="22" height="26" fill="url(#yarn)"/></g>`)}</g>`)}
</g><g stroke="white" fill="none"><path d="M35 55h51l41 73M526 342h-65l-61 -95"/><circle cx="127" cy="128" r="5"/><circle cx="400" cy="247" r="5"/></g>
<g fill="white" font-size="15" class="threadLabels"><text x="35" y="44">01 / Warp</text><text x="443" y="366">02 / Weft</text></g></svg>
<div>FIG 01 &nbsp; Plain weave <span>Conceptual schematic</span></div></div>`;
}
export const timeline = (items, label) =>
  `<ol class="chain" aria-label="${label}">${items.map((v, i) => `<li><small>0${i + 1}</small>${v}</li>`).join("")}</ol>`;
export function diagram(p, i) {
  const [w, h, d, c, , costs] = calculate(p);
  const f = fmt,
    value = (o, k) => f(o[k]);
  const input = h["Input · kWh"];
  const confirmed = p.boundary === "Specified";
  const [left, unit, right, caption] = [
    [
      [
        `Dry cotton · ${f(p.mass)} kg`,
        `Fresh · ${value(w, "Freshwater · L")} L`,
        `Return · ${value(w, "Return · L")} L`,
        `Dye · ${value(d, "Batch dye · g")} g`,
        `Auxiliary · ${value(d, "Auxiliary · g")} g`,
      ],
      `${p.baths} × ${value(w, "Bath · L")} L<br>+ ${f(p.rinse)} L rinse`,
      [
        `Saleable textile · ${value(c, "Saleable · kg")} kg`,
        `Wastewater · ${value(w, "Net wastewater · L")} L`,
        `Retained · ${confirmed ? f(p.retained) : "—"} L`,
        `Evaporated · ${confirmed ? f(p.evap) : "—"} L`,
        `Return · ${value(w, "Return · L")} L`,
      ],
      "Water loop only. Treated return recirculates. Select Specified to confirm retention, evaporation and return. Dashes indicate unknowns. Textile yield is independent.",
    ],
    [
      [
        p.source === "Electricity"
          ? "Electricity"
          : `Fuel · ${value(h, "Fuel · kg")} kg`,
        `Input · ${f(input)} kWh`,
        `Heater · ${p.eff}%`,
      ],
      `${f(p.volume || w["Bath · L"])} L/bath<br>${p.mass} kg textile<br>${p.initial} → ${p.target} °C`,
      [
        `Ramp · ${value(h, "Sensible · kJ")} kJ`,
        `Hold · ${f(p.loss * p.hold * 60 * p.baths)} kJ`,
        `Conversion loss · ${f(input * 3600 * (1 - p.eff / 100))} kJ`,
      ],
      "Heater → vessel. Ramp plus holding loss make up useful demand. Conversion losses occur upstream. 1 kWh = 3600 kJ.",
    ],
    [
      [
        `${p.dose} ${p.mode}`,
        `${p.mass} kg fabric`,
        `${value(w, "Bath · L")} L/bath`,
      ],
      `${p.baths} charges`,
      [
        `Dye · ${value(d, "Batch dye · g")} g`,
        `Auxiliary · ${value(d, "Auxiliary · g")} g`,
        `${value(d, "Chemicals · MMK")} MMK`,
      ],
      "Charged quantities only. The fraction retained by the fibre requires measurement.",
    ],
    [
      Object.entries(costs).map(([k, v]) => k + " · " + f(v)),
      `${value(c, "Batch · MMK")} MMK`,
      [
        `${value(c, "Saleable · kg")} kg accepted`,
        `${value(c, "Unit · MMK/kg")} MMK/kg`,
      ],
      "Costs in MMK per batch. The unit cost divides the ledger total by accepted mass.",
    ],
  ][i];
  return `<div class="panel schematic"><h2 class="section-title">${["Dye-bath balance", "Thermal system", "Recipe balance", "Expenditure flow"][i]}</h2><div class="streams"><div><small>Inputs</small>${left.map((v) => "<div>" + v + "</div>").join("")}</div><div>${symbol(i)}${unit}</div><div><small>Outputs</small>${right.map((v) => "<div>" + v + "</div>").join("")}</div></div><p>Conceptual · ${caption}</p></div>`;
}
export function symbol(i) {
  return `<svg viewBox="0 0 110 72" aria-hidden="true" class="symbol" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"><path d="M1 35h20l-6 -5m6 5 -6 5M88 35h20l-6 -5m6 5 -6 5"/>
${['<path d="M26 10v48q0 6 6 6h46q6 0 6 -6V10M26 27q14 -6 29 0t29 0M35 37h10m-10 9h7m-7 9h10M55 1v17l-5 -6m5 6 5 -6"/>', '<path d="M27 9v41h56V9M27 22h56M33 60h10l6 -6 7 12 7 -12 6 6h9M66 4v31"/><circle cx="66" cy="39" r="5" fill="currentColor"/>', '<path d="M41 6h28M46 6v22L27 60q-2 5 5 5h46q7 0 5 -5L64 28V6M37 43h36"/><circle cx="50" cy="54" r="4"/><circle cx="62" cy="50" r="2"/>', '<path d="M26 63h58M32 58V39h10v19M50 58V28h10v30M68 58V16h10v42M29 28L66 4H55m11 0 -3 11"/>'][i]}</svg>`;
}
export const chemistry = `<div class="panel"><h2 class="section-title">From liquor to fibre</h2><svg role="img" aria-label="Dye dispersed in liquid adsorbs on the fibre surface and diffuses into accessible cellulose regions" viewBox="0 0 520 158"><rect width="520" height="158" fill="#faf8f3"/>
${repeat(5, (i) => `<path d="M236 ${40 + i * 22}q45 -17 90 0t90 0t100 0" stroke="#d1a774" stroke-width="10" fill="none"/>`)}
${[
  [28, 80],
  [80, 53],
  [146, 126],
  [230, 77],
  [241, 113],
  [321, 85],
  [68, 129],
]
  .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#a6192e"/>`)
  .join("")}
<path d="M100 76h110l-9 -6m9 6 -9 6M259 80h47l-9 -6m9 6 -9 6" stroke="#242424" fill="none" stroke-width="2"/><g font-size="16"><text x="15" y="23">Liquid + dye</text><text x="175" y="23">Surface</text><text x="330" y="23">Fibre interior</text></g></svg>Crimson dots represent dye. Bands represent cellulose bundles. Arrows distinguish transport through the liquid from diffusion into accessible fibre regions. Conceptual only, without molecular scale or kinetic predictions.</div>`;
