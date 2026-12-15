import { load } from "./state";
import { calculate } from "./model";
import { fmt } from "./charts";
import { inlineMath } from "./equations";
import { grid } from "./pages";
const steps = [
  [
    "Cotton preparation",
    "Standardise dry feed",
    "Moisture balance",
    "S1 cotton → S2 prepared yarn",
    "Moisture fraction x",
    inlineMath("m_{\\rm dry}=m_{\\rm wet}(1-x)"),
    "Dry input only",
    "Conditioned weights",
  ],
  [
    "Dye-bath preparation",
    "Set recipe",
    "Solution concentration",
    "S2 + S3 freshwater + S4 dye + S5 auxiliaries → S6 charged bath",
    "Ratio, pH, dose",
    inlineMath("V=mR"),
    "Water and dosage",
    "Actual bath composition",
  ],
  [
    "Controlled heating",
    "Raise bath temperature",
    "Sensible heating",
    "S6 + E1 fuel or electricity → S7 hot bath + E2 thermal losses",
    "Efficiency and temperature rise",
    inlineMath("Q=mC_p\\Delta T"),
    "Thermal energy",
    "Metered energy and vessel capacity",
  ],
  [
    "Dyeing",
    "Expose fibres to dissolved dye",
    "Diffusion and adsorption",
    "S7 + E3 hold energy → S8 wet yarn + S9 wastewater + S10 evaporation",
    "Time and temperature",
    inlineMath("Q_{\\rm hold}=P t"),
    "Hold losses and chemical charge",
    "Uptake kinetics",
  ],
  [
    "Rinsing",
    "Remove residual liquor",
    "Dilution",
    "S8 + S11 freshwater → S12 rinsed yarn + S13 wastewater",
    "Rinse volume",
    inlineMath("\\Delta m=m_{\\rm in}-m_{\\rm out}"),
    "Total water balance",
    "Effluent concentration",
  ],
  [
    "Drying",
    "Remove moisture",
    "Evaporation",
    "S12 → S14 dry yarn + S15 water vapour",
    "Humidity and airflow",
    inlineMath(
      "m_{\\rm evap}=m_{\\rm initial}-m_{\\rm final}\\;\\text{(fixed solids)}",
    ),
    "Cycle time only",
    "Moisture curves",
  ],
  [
    "Quality inspection",
    "Separate rejects",
    "Yield balance",
    "S14 → S16 processed cotton + S17 rejects",
    "Yield fraction y",
    inlineMath("m_{\\rm sale}=my"),
    "Production cost",
    "Measured defects",
  ],
];
export function processView(
  root,
  compact = false,
  input = load().A,
  side = "A",
) {
  const selected = [...root.querySelectorAll(".flow button")].findIndex(
    (b) => b.getAttribute("aria-pressed") === "true",
  );
  const [water, thermal, dye, product] = calculate(input);
  const observations = [
    ["What dry mass sets the recipe?", fmt(input.mass) + " kg dry cotton yarn"],
    [
      "How much water enters?",
      fmt(water["Freshwater · L"]) +
        " L fresh per batch, " +
        fmt(water["Bath · L"]) +
        " L per bath",
    ],
    [
      "What input heats the bath?",
      fmt(thermal["Input · kWh"]) + " kWh including any hold",
    ],
    [
      "How much dye enters?",
      fmt(dye["Batch dye · g"]) +
        " g dye + " +
        fmt(dye["Auxiliary · g"]) +
        " g auxiliaries. Spent liquor unmeasured",
    ],
    [
      "Is enough rinse water scheduled?",
      fmt(input.rinse) + " L specified. Rinse wastewater unmeasured",
    ],
    [
      "How much moisture evaporates?",
      fmt(input.dry) + " min scheduled. Drying vapour unmeasured",
    ],
    [
      "How much cotton can be sold?",
      fmt(product["Saleable · kg"]) + " kg at assumed yield",
    ],
  ];
  root.innerHTML =
    `<h2>Conceptual Process Flow — Traditional Cotton Wet Processing</h2><p>Scenario ${side} · Dry cotton yarn → Preparation → Dyeing bath → Rinsing → Drying → Finished cotton. Process sequence pending local verification.</p>` +
    '<p>Conceptual process model · Select a unit to inspect its streams. S = material, E = energy. Arrows show direction. Local sequence unverified.</p><div class="flow">' +
    steps
      .map(
        ([name], i) =>
          `<button><svg viewBox="0 0 60 50" fill="none" stroke="currentColor" stroke-width="2"><rect x="11" y="8" width="38" height="34" rx="8"/><path d="${["M15 17h30M15 25h30M15 33h30", "M30 0v32m-10 -4l20 6M11 19h38", "M0 25h18l4 -9 6 18 6 -18 6 9h20", "M11 19h38M20 29q10 12 20 0", "M30 0v14l-10 5h20l-10 -5M20 23v10m10 -10v10m10 -10v10", "M20 35q-8 -8 0 -17m10 17q-8 -8 0 -17m10 17q-8 -8 0 -17", "M20 24l8 8 12 -15"][i]}"/></svg>U0${i + 1} →<br>${name}<span>${[fmt(input.mass) + " kg", fmt(water["Bath · L"]) + " L", fmt(thermal["Input · kWh"]) + " kWh", fmt(dye["Batch dye · g"]) + " g dye", fmt(input.rinse) + " L", fmt(input.dry) + " min", fmt(product["Saleable · kg"]) + " kg"][i]}</span><span>${["S1 Cotton ↓", "S3 water + S4 dye + S5 auxiliaries ↓", "E1 heat ↓ E2 loss ↑", "S9 spent liquor ↑", "S11 rinse ↓ S13 drain ↑", "S15 vapour ↑", "S16 product →"][i]}</span></button>`,
      )
      .join("") +
    '</div><svg class="reuse" viewBox="0 0 420 40" role="img" aria-label="Proposed return from drains through treatment to bath"><path d="M366 1v25H65V1m-6 7 6-7 6 7" fill="none" stroke="#246a68" stroke-width="2" stroke-dasharray="6 3"/></svg><small>Dashed loop · S9 + S13 → proposed treatment → return to preparation. Suitability and recovery unknown.</small><h2>Selected process unit</h2><div id="unit" aria-live="polite"></div>';
  const buttons = root.querySelectorAll(".flow button");
  buttons.forEach(
    (btn, i) =>
      (btn.onclick = () => {
        buttons.forEach((b) => b.setAttribute("aria-pressed", b === btn));
        const destinations = [
          "material-science",
          "simulation/water",
          "simulation/energy",
          "simulation/dye",
          "simulation/water",
          "economics",
          "validation",
        ];
        root.querySelector("#unit").innerHTML =
          `<div class="notice"><b>${observations[i][0]}</b><br>${observations[i][1]}<br>${steps[i][0]} · ${steps[i][3]}<br><a href="${import.meta.env.BASE_URL}${destinations[i]}/">Explore ${steps[i][0].toLowerCase()} research →</a></div>` +
          (compact
            ? ""
            : grid(
                [
                  "Unit",
                  "Purpose",
                  "Principle",
                  "Streams",
                  "Controls",
                  "Balance",
                  "Model",
                  "Data needed",
                ].map((name, j) => [name, steps[i][j]]),
              ));
      }),
  );
  buttons[Math.max(0, selected)].click();
}
