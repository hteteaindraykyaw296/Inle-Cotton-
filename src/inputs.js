export const groups = [
  [
    "Water balance",
    {
      mass: ["Dry cotton · kg", 1, 0.001],
      ratio: ["Liquor ratio · L/kg", 15, 0.001],
      baths: ["Treatment baths", 1, 1, 100],
      rinse: ["Rinse · L", 0],
      boundary: [
        "Confirm losses & return",
        "Unknown",
        ["Unknown", "Specified"],
      ],
      retained: ["Retained · L", 0],
      evap: ["Evaporated · L", 0],
      reuse: ["Treated return · % of gross", 0, 0, 100],
    },
  ],
  [
    "Thermal energy",
    {
      initial: ["Initial · °C", 25, 0, 100],
      target: ["Target · °C", 55, 0, 100],
      volume: ["Heated L/bath · 0 = full", 0],
      eff: ["Efficiency · %", 70, 0.01, 100],
      heat: ["Ramp · min/bath", 30, 0.01],
      hold: ["Hold · min/bath", 0],
      loss: ["Holding loss · kW", 0],
      source: ["Heat source", "Electricity", ["Electricity", "Custom fuel"]],
      lhv: ["Fuel LHV · MJ/kg", 20, 0.001],
      price: ["Price / kWh or kg fuel", 100],
      vessel: ["Vessel capacity · kJ/K", 0],
      fabric: ["Fabric Cp · kJ/kg K", 0],
    },
  ],
  [
    "Chemical dosage",
    {
      mode: ["Dye basis", "g/L", ["g/L", "% OWF"]],
      dose: ["Dose on selected basis", 2],
      aux: ["Auxiliary · g/L", 0],
      dyePrice: ["Dye price / kg", 5000],
      auxPrice: ["Auxiliary price / kg", 500],
    },
  ],
  [
    "Production cost",
    {
      cotton: ["Cotton price / kg", 2000],
      water: ["Water price / m³", 500],
      labour: ["Labour / hour", 500],
      hours: ["Processing · h/batch", 2, 0.001],
      equipment: ["Equipment / batch", 100],
      other: ["Maintenance + overhead / batch", 50],
      yieldPct: ["Product yield · %", 95, 0.001, 100],
      capital: ["Upgrade capital", 0],
      annual: ["Batches / year", 200, 1],
    },
  ],
  [
    "Cycle planning",
    {
      prep: ["Preparation · min", 20],
      wash: ["Rinsing · min", 10],
      dry: ["Drying · min", 40],
      handle: ["Handling · min", 10],
      shift: ["Shift · h", 8, 0.01, 24],
    },
  ],
];
export const fields = Object.assign({}, ...groups.map((g) => g[1]));
export const defaults = Object.fromEntries(
  Object.entries(fields).map(([k, v]) => [k, v[1]]),
);
export function validate(p) {
  for (const [k, [name, , min = 0, max = 1e9]] of Object.entries(fields)) {
    let x = p[k];
    if (Array.isArray(min)) {
      if (!min.includes(x)) throw Error("Choose " + name);
      continue;
    }
    const label = name.split(" · ")[0];
    if (!Number.isFinite(x)) throw Error(label + " needs a numeric value.");
    if (x < 0 || (min > 0 && x === 0))
      throw Error(
        label +
          (min > 0 ? " must be greater than zero." : " cannot be negative."),
      );
    if (x < min || x > max)
      throw Error(
        label +
          (max === 100
            ? " must fall within the model range of " + min + " to 100."
            : " is outside the calculator’s numerical range."),
      );
    if (["baths", "annual"].includes(k) && !Number.isInteger(x))
      throw Error(label + " must be a whole number.");
  }
  if (p.target < p.initial)
    throw Error(
      "Target temperature must reach or exceed the initial temperature.",
    );
  if (p.volume > p.mass * p.ratio)
    throw Error("Heated volume exceeds one bath. Enter 0 to follow bath size.");
  if (
    p.boundary === "Specified" &&
    p.retained + p.evap >
      (p.mass * p.ratio * p.baths + p.rinse) * (1 - p.reuse / 100)
  )
    throw Error("Retention, evaporation and return exceed gross supply.");
}
