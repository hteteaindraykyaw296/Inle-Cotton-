import { inlineMath } from "./equations";
import { grid } from "./pages";
const steps = [
  [
    "Cotton preparation",
    "Standardize dry feed",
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
export function processView(root, compact = false) {
  root.innerHTML +=
    '<p>Conceptual process model · Select a unit to inspect its streams. S = material, E = energy. Arrows show direction. Local sequence unverified.</p><div class="flow">' +
    steps
      .map(
        ([name], i) =>
          `<button><svg viewBox="0 0 60 50" fill="none" stroke="currentColor" stroke-width="2"><rect x="11" y="8" width="38" height="34" rx="8"/><path d="${["M15 17h30M15 25h30M15 33h30", "M30 0v32m-10 -4l20 6M11 19h38", "M0 25h18l4 -9 6 18 6 -18 6 9h20", "M11 19h38M20 29q10 12 20 0", "M30 0v14l-10 5h20l-10 -5M20 23v10m10 -10v10m10 -10v10", "M20 35q-8 -8 0 -17m10 17q-8 -8 0 -17m10 17q-8 -8 0 -17", "M20 24l8 8 12 -15"][i]}"/></svg>U0${i + 1}<br>${name}<span>${["S1 Cotton ↓", "Water + dye + auxiliaries ↓", "Fuel ↓ Heat loss ↑", "Effluent ↑", "Rinse ↓ Drain ↑", "Vapour ↑", "Textile output →"][i]}</span></button>`,
      )
      .join("") +
    '</div><h2>Selected process unit</h2><div id="unit" aria-live="polite"></div>';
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
          `<div class="notice">${steps[i][0]} · ${steps[i][3]}<br><a href="${import.meta.env.BASE_URL}${destinations[i]}/">Explore ${steps[i][0].toLowerCase()} research →</a></div>` +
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
  buttons[0].click();
}
