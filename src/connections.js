import { link, url } from "./figures";
import { paths, timeline } from "./diagrams";
import { inlineMath } from "./equations";
const subtitles = {
  findings: "What do the numbers reveal?",
  analysis: "What happens when we change the processing conditions?",
  "trade-offs": "Is using fewer resources always better?",
  economics: "How do engineering decisions affect production costs?",
  impact: "Engineering with Purpose.",
  motivation:
    "How did a question about textile heritage become an engineering investigation?",
  simulation: "Choose a trial or edit the shared batch directly.",
};
export function subtitle(route) {
  const text = subtitles[route];
  return text ? `<p class="deck">${text}</p>` : "";
}
export function extras(route) {
  const topics = [
    [
      "water",
      "How does liquor ratio change treatment-bath water demand?",
      "Ratio R (L/kg)",
      "One bath V (L)",
      "Dry cotton m (kg)",
      "V=mR",
      "At 1 kg, 10 to 20 L/kg doubles the bath. Total freshwater also accounts for bath count, rinse and return.",
    ],
    [
      "temperature",
      "How does treatment temperature affect heating demand?",
      "Target temperature (°C)",
      "Water heating Q (kJ)",
      "Water mass, initial temperature, heat capacity and efficiency",
      "Q=m_w C_p(T_f-T_i)",
      "In the water-only example each extra degree for 15 kg adds 62.79 kJ. Heating input in kWh divides Q by 3600 and fractional efficiency.",
    ],
    [
      "fuel",
      "How does efficiency change fuel demand?",
      "Efficiency η (fraction)",
      "Fuel mass (kg)",
      "Useful demand Q (kJ) and LHV (MJ/kg)",
      "m_f=Q/(1000\\eta LHV)",
      "Increasing efficiency from 40% to 80% halves fuel mass. Verify useful heat and weigh fuel at known moisture.",
    ],
    [
      "concentration",
      "How much dye does a stronger recipe need?",
      "Concentration C (g/L)",
      "Applied dye D (g)",
      "Bath volume V (L)",
      "D=CV",
      "At 15 L, each extra gram per litre adds 15 g of dye. Measure residual dye to estimate exhaustion.",
    ],
    [
      "owf",
      "What stays fixed under an OWF recipe?",
      "Liquor ratio (L/kg)",
      "Concentration C (g/L)",
      "Dry mass m (kg) and numeric OWF percentage",
      "D=10m\\,\\mathrm{OWF},\\quad C=D/V",
      "At 1 kg and 3% OWF, shrinking 15 L to 10 L keeps 30 g but raises concentration from 2 to 3 g/L. Test uniformity.",
    ],
    [
      "cost",
      "How do resource prices affect unit cost?",
      "Energy price (MMK/kWh or MMK/kg fuel)",
      "Unit cost (MMK/kg)",
      "Energy use, other charges, dry mass and yield",
      "c=B/(mY)",
      "Divide total batch expenditure B (MMK) by saleable kilograms mY, with yield Y as a fraction. Halving yield doubles unit cost at fixed expenditure. Check invoices and rejected mass.",
    ],
  ];
  const sections = topics
    .filter((_, i) => route === paths[[0, 1, 1, 2, 2, 3][i]])
    .map(
      ([id, q, x, y, controls, eq, note]) =>
        `<section id="${id}"><h2>${q}</h2><p>${note}</p><dl class="roles"><dt>Independent</dt><dd>${x}</dd><dt>Dependent</dt><dd>${y}</dd><dt>Controlled</dt><dd>${controls}</dd></dl><details><summary>Governing relationship</summary>${inlineMath(eq)}<p>${link("references", "Method and references")} ${link("validation", "Trial requirements")}</p></details><a href="#trials">Try the calculation ↓</a></section>`,
    )
    .join("");
  const market = `<a href="${url("case-study")}#market">Market analysis →</a>`;
  const questions = `<a href="${import.meta.env.BASE_URL}#questions">Research questions →</a>`;
  return (
    sections +
    ({
      motivation: `<h2>From heritage to a testable question</h2><p>Htet Eaindray Kyaw @ Erry began with an interest in traditional textile manufacture. Conventional cotton provides a defined dry mass for comparing water, fuel and dye expenditure without assuming how lotus blends behave. This is independent documentary research. Field measurements and feasibility trials must precede any claim of social benefit.</p><div class="read-on">${questions}${link("roadmap", "Development roadmap")}${link(paths[1], "Heat and fuel")}</div>`,
      "case-study": questions,
      economics: market,
      [paths[2]]:
        link("material-science", "Material chemistry") +
        " · " +
        link(paths[0], "Water balance"),
      [paths[3]]: market,
      [paths[1]]:
        '<a href="#fuel">Fuel investigation →</a> · ' +
        link(paths[3], "Cost modelling"),
      findings: link("validation", "Experimental validation"),
      "trade-offs": `<h2>05 · Lower fuel consumption vs sufficient heating</h2><p>Higher efficiency can cut fuel while delivering the same useful heat. A lower target changes the treatment itself. Compare both trials below and log the temperature throughout the vessel.</p><h2>06 · Lower production cost vs material quality</h2><p>A cheaper batch can cost more per accepted kilogram if strength or shade fails inspection. Vary saleable yield in ${link(paths[3], "production costs")} and measure rejects before ranking recipes. Optimisation requires physical, chemical, financial and quality constraints.</p>`,
      impact: `<div class="twins"><div>${link("process-engineering", "SDG 9 · Process innovation")}<p>Map equipment → simulate a heat supply → meter a pilot bath.</p>${link(paths[1], "Compare heating systems")}</div><div>${link(paths[0], "SDG 12 · Resource management")}<p>Balance water → weigh waste → cost the accepted output.</p>${link(paths[2], "Chemical dosage")} · ${link(paths[3], "Unit economics")}</div></div>${timeline(["Scientific investigation", "Experimental validation", "Technical improvement", "Industrial feasibility", "Potential socioeconomic benefits"], "Proposed pathway")}`,
      roadmap:
        "<p>Process dynamics and control could relate heater response to the measured temperature history. These are prospective competencies. Exact Thammasat course titles, supervision and facilities remain unconfirmed.</p>",
      evidence: `<h2>Evidence and scope</h2><p>Documentary leads await verification. Established balances and literature properties support the equations. Prices, yields and efficiencies are illustrative assumptions. Calculated outputs describe conventional Inle cotton wet processing only. Local conditions, implementation, quality and socioeconomic benefits remain unverified. Lotus fibre and blends are excluded.</p>${link("references", "Sources and documentary review")}`,
      references: `<a href="${import.meta.env.BASE_URL}documentary/manifest.json">Photography attribution and review records</a>`,
    }[route] || "")
  );
}
