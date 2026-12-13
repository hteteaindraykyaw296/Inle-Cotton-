import { validate } from "./inputs.js";
export function calculate(p) {
  validate(p);
  const { mass: m, baths: n, ratio, hold, eff, heat } = p;
  const bath = m * ratio,
    gross = bath * n + p.rinse,
    fresh = gross * (1 - p.reuse / 100);
  const sensible =
    ((p.volume || bath) * 4.186 + p.vessel + m * p.fabric) *
    (p.target - p.initial) *
    n;
  const useful = sensible + hold * 60 * p.loss * n,
    input = useful / 36 / eff,
    fuel = (input * 3.6) / p.lhv,
    electric = p.source === "Electricity";
  const dye = p.mode === "g/L" ? bath * p.dose : m * 10 * p.dose,
    aux = bath * p.aux * n;
  const costs = {
    Cotton: p.cotton * m,
    Water: (p.water * fresh) / 1000,
    Dye: (dye * n * p.dyePrice) / 1000,
    Auxiliary: (aux * p.auxPrice) / 1000,
    Energy: (electric ? input : fuel) * p.price,
    Labour: p.hours * p.labour,
    Equipment: p.equipment,
    Overhead: p.other,
  };
  const sum = (o) => Object.values(o).reduce((a, b) => a + b, 0);
  const total = sum(costs),
    sale = (m * p.yieldPct) / 100;
  const times = {
    Preparation: p.prep,
    Heating: n * heat,
    Treatment: n * hold,
    Rinsing: p.wash,
    Drying: p.dry,
    Handling: p.handle,
  };
  const cycle = sum(times),
    runs = Math.floor((p.shift * 60) / cycle);
  return [
    {
      "Bath · L": bath,
      "Treatment · L": bath * n,
      "Total process · L": gross,
      "Return · L": gross - fresh,
      "Freshwater · L": fresh,
      "Water · L/kg": fresh / m,
      "Net wastewater · L":
        p.boundary === "Specified"
          ? Math.max(0, fresh - (p.retained + p.evap))
          : null,
    },
    {
      "Sensible · kJ": sensible,
      "Useful · kJ": useful,
      "Input · kWh": input,
      "Fuel · kg": electric ? 0 : fuel,
      "Ramp input · kW": ((sensible / 60 / n / heat) * 100) / eff,
      "Input · kWh/kg": input / m,
      "Heating · MMK": costs.Energy,
    },
    {
      "Dye/bath · g": dye,
      "Dye · g/L": dye / bath,
      "Dye · % OWF": dye / 10 / m,
      "Batch dye · g": dye * n,
      "Auxiliary · g": aux,
      "Chemicals · g/kg": (dye * n + aux) / m,
      "Chemicals · MMK": costs.Dye + costs.Auxiliary,
    },
    {
      "Batch · MMK": total,
      "Saleable · kg": sale,
      "Unit · MMK/kg": total / sale,
    },
    {
      "Cycle · min": cycle,
      "Complete batches/shift": runs,
      "Capacity · kg/shift": sale * runs,
      "Line utilization · %": ((runs * cycle) / (p.shift * 60)) * 100,
      "Heater occupancy · %":
        ((runs * (heat + hold) * n) / (p.shift * 60)) * 100,
    },
    costs,
    times,
  ];
}
export function change(a, b) {
  if (a == null || b == null) return { absolute: null, percent: null };
  return { absolute: b - a, percent: a === 0 ? null : (100 * (b - a)) / a };
}
export function compare(a, b) {
  const x = calculate(a),
    y = calculate(b);
  const savings = x[3]["Batch · MMK"] - y[3]["Batch · MMK"];
  return {
    water: x[0]["Freshwater · L"]
      ? 100 * (y[0]["Freshwater · L"] / x[0]["Freshwater · L"] - 1)
      : null,
    energy: x[1]["Input · kWh"] - y[1]["Input · kWh"],
    savings,
    payback:
      b.capital &&
      savings > 0 &&
      x[3]["Saleable · kg"] === y[3]["Saleable · kg"]
        ? b.capital / (savings * b.annual)
        : null,
  };
}
