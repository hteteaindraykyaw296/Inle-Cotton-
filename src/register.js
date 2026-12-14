import { groups } from "./inputs";
import { load } from "./state";
import { table } from "./pages";
import { url } from "./figures";
const symbols =
  "m R n Vr boundary Vret Vevap r Ti Tf W η tr t P source LHV pe Cv cp basis D A pd pa pc pw pl h Ce Co y K N tp tw td th ts".split(
    " ",
  );
const money = {
  price: "MMK/kWh or MMK/kg fuel",
  dyePrice: "MMK/kg",
  auxPrice: "MMK/kg",
  cotton: "MMK/kg",
  water: "MMK/m³",
  labour: "MMK/h",
  equipment: "MMK/batch",
  other: "MMK/batch",
  capital: "MMK",
};
const purpose = [
  "Separate withdrawals from returned water",
  "Estimate purchased heat from useful demand",
  "Compare fibre and volume dosing",
  "Convert inputs to saleable unit cost",
  "Estimate sequential capacity",
];
const checks = [
  "Meter fills, returns and losses. Unknown losses prevent discharge estimates.",
  "Meter ramp and holding energy separately. Efficiency varies with equipment.",
  "Weigh charges and test shade. Dose does not predict uptake.",
  "Collect invoices, paid hours and accepted output. Prices are hypothetical.",
  "Time each stage. Parallel equipment and queues are excluded.",
];
export const entry = (k) =>
  `<a class="entry" href="${url("evidence")}?field=${k}">Evidence · ${k}</a>`;
export function register(root) {
  const pair = load(),
    header = [
      "Parameter",
      "Symbol",
      "Current A / B / C",
      "Unit",
      "Evidence classification",
      "Source",
      "Justification",
      "Applicable conditions",
      "Uncertainty and checks",
      "Component",
      "Verification status",
    ];
  let n = 0;
  const rows = groups.flatMap(([component, fields], i) =>
    Object.entries(fields).map(([k, [label]]) => {
      const [name, unit] = label.split(" · ");
      return [
        k,
        {
          eff: "Heating efficiency",
          yieldPct: "Saleable yield",
          price: "Energy price",
          dose: "Dye concentration or fibre-based dose",
          lhv: "Fuel lower heating value",
        }[k] || name,
        symbols[n++],
        ["A", "B", "C"].map((s) => pair[s][k]).join(" / "),
        money[k] ||
          {
            dose: "g/L or % OWF",
            annual: "batches/year",
            volume: "L/bath · 0 follows bath",
          }[k] ||
          unit ||
          "count or category",
        money[k]
          ? "Hypothetical economic input"
          : k === "ratio"
            ? "Illustrative scenario"
            : ["yieldPct", "retained", "evap", "reuse"].includes(k)
              ? "Unverified assumption"
              : "Illustrative assumption",
        "Researcher-selected illustrative assumption.",
        purpose[i],
        {
          lhv: "Custom fuel only",
          loss: "During holding only",
          retained: "Specified boundary only",
          evap: "Specified boundary only",
          dose: "Per bath on selected basis",
          volume: "Full bath if zero",
        }[k] || "Conventional cotton batch",
        checks[i],
        component,
        "Local verification pending",
      ];
    }),
  );
  rows.unshift(
    [
      "cp",
      "Specific heat capacity of water",
      "cp,w",
      "4.186",
      "kJ/kg·K",
      "Established physical property",
      "NIST Chemistry WebBook [2] · rounded approximation",
      "Sensible heating",
      "Liquid water at approximately 1 kg/L",
      "Varies with temperature",
      "Thermal energy",
      "Reference property",
    ],
    [
      "density",
      "Water density",
      "ρ",
      "1",
      "kg/L",
      "Illustrative assumption",
      "Researcher-selected illustrative assumption.",
      "Convert litres to mass",
      "Liquid water",
      "Varies with temperature",
      "Thermal energy",
      "Approximation",
    ],
  );
  root.innerHTML += `<p><a href="${url("references")}">Sources and equations →</a></p><p>Current saved inputs, or published defaults for a new session. Reference ratio 15 L/kg, alternatives 10 L/kg. Zero placeholders for unknown losses are excluded from discharge calculations.  </p><div class="actions filters"><label>Search parameters<input type="search" id="query"></label><label>Evidence<select id="classify"><option value="">All classifications</option>${[...new Set(rows.map((row) => row[5]))].map((s) => `<option>${s}</option>`).join("")}</select></label><button id="exportRegister">Download CSV</button></div><div id="records"></div>`;
  const q = root.querySelector("#query"),
    filter = root.querySelector("#classify");
  const field = new URLSearchParams(location.search).get("field");
  q.value = rows.find((row) => row[0] === field)?.[1] || "";
  function draw() {
    const data = rows
      .filter(
        (row) =>
          (!filter.value || row[5] === filter.value) &&
          row.join(" ").toLowerCase().includes(q.value.toLowerCase()),
      )
      .map((row) => row.slice(1));
    root.querySelector("#records").innerHTML =
      `<p role="status">${data.length} entries · Scroll across for source, conditions and verification.</p>` +
      table(header, data);
    root.querySelector("#exportRegister").onclick = () => {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(
        new Blob(
          [
            [header, ...data]
              .map((row) =>
                row.map((x) => '"' + x.replaceAll('"', '""') + '"').join(","),
              )
              .join("\r\n"),
          ],
          { type: "text/csv" },
        ),
      );
      a.download = "cotton-parameters.csv";
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    };
  }
  q.oninput = filter.onchange = draw;
  draw();
}
