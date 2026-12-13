import { equations } from "./equations";
import { docs, sources, status } from "./docs";
import { groups } from "./inputs";
export const grid = (list) =>
  '<div class="rows">' +
  list
    .map(([a, b]) => `<article><h3>${a}</h3><div>${b}</div></article>`)
    .join("") +
  "</div>";
export const table = (headers, rows) =>
  `<div class="scroll"><table><thead><tr>${headers.map((x) => "<th>" + x + "</th>").join("")}</tr></thead><tbody>${rows.map((row) => "<tr>" + row.map((x) => "<td>" + x + "</td>").join("") + "</tr>").join("")}</tbody></table></div>`;
const videos = ["knhXQdmseXs", "8qSS44OZ2-U", "--toxFDWLsM"];
const experiments = [
  [
    "Does a lower ratio reduce metered freshwater?",
    "At fixed rinse volume, withdrawal falls with ratio",
    "L/kg",
    "Calibrated inlet flow total (L), separate drain and wet carryover measurements",
    "Dry mass, bath count, no return",
  ],
  [
    "How does wash fastness change?",
    "Shorter treatment increases colour transfer during washing",
    "Hold minutes",
    "Compare staining of adjacent cloth and shade change on grey scales after a standardized wash",
    "Dye charge, wash cycle, adjacent cloth",
  ],
  [
    "Does liquor ratio change uniformity?",
    "Higher ratios reduce spatial colour variation",
    "L/kg",
    "Spectrophotometer · within-sample ΔE",
    "OWF and agitation protocol",
  ],
  [
    "Does heat change uptake?",
    "Higher temperature accelerates early bath depletion",
    "°C",
    "Calibrated bath absorbance vs time, corrected for volume and blank losses",
    "Bath ratio and sampling times",
  ],
  [
    "Does dosage change repeatability?",
    "Higher dose increases between-batch colour spread",
    "% OWF",
    "Replicate ΔE from reference",
    "Ratio and thermal profile",
  ],
  [
    "Does heating scale with volume?",
    "Sensible energy rises linearly with fill",
    "L",
    "Power meter integral in kWh and logged temperatures",
    "Vessel and temperature rise",
  ],
  [
    "Does treatment affect fabric integrity?",
    "Longer exposure increases shrinkage and reduces breaking force",
    "Hold minutes",
    "Conditioned strip tensile test (N) and marked length change (%)",
    "Fabric direction and conditioning",
  ],
];
export const pages = {
  "case-study": `<div class="caseIntro"><div><small>Inle Lake, Myanmar</small><p>How much water and heat does it take to prepare a batch of cotton yarn for weaving?</p><p>This case follows conventional cotton through a proposed sequence of wet processing, drying and inspection. Each workshop may follow a different route. Fibre identity, equipment and operating conditions still need local verification.</p><a href="${import.meta.env.BASE_URL}process-engineering/">Trace the proposed process →</a></div><aside class="pull">A smaller dye bath may save water. Will the finished yarn still meet the same standard?</aside></div>
<h2>Engineering hypotheses</h2>${grid([
    [
      "Bath preparation",
      "Large fills may increase withdrawals. Weigh dry yarn and meter every fill. Check variability in measured dye charges and mixing order.",
    ],
    [
      "Heating and control",
      "Manual heating may make fuel use variable. Log temperature and fuel against time, then assess access to affordable sensors.",
    ],
    [
      "Drying and cost",
      "Weather may delay drying and increase labour costs. Pair humidity and drying logs with batch cost records.",
    ],
  ])}
<h2>Documentary research</h2><p>Open a supplied film to review the process. First confirm the material and workshop. Record only visible actions with a timestamp. Establish quantities separately with calibrated instruments.</p><p>Supplied viewing leads. No operation or local observation has been verified.</p>${table(
    [
      "Source",
      "Operation",
      "Observation",
      "Timestamp",
      "Relevance to check",
      "Missing data",
      "Status",
    ],
    videos.map((v, i) => [
      '<a href="https://youtu.be/' + v + '">Film 0' + (i + 1) + "</a>",
      "Unknown",
      "None recorded",
      "—",
      [
        "Filling · How many baths and rinses are used?",
        "Heating · What is the temperature rise?",
        "Mixing · Is dose based on volume or yarn mass?",
      ][i],
      ["Fill volumes", "Temperature logs", "Dye weights"][i],
      "Review pending",
    ]),
  )}`,
  "material-science": `<p>Literature-supported · [3]</p><h2>From cellulose to wetting</h2><p>Cotton is predominantly cellulose, a linear chain of β(1→4)-linked anhydroglucose units. Hydroxyl groups form hydrogen bonds within and between chains. They also interact with water, especially in accessible, less ordered regions where swelling can occur. Surface waxes and pectins may obstruct wetting.</p>
<svg viewBox="0 0 600 135" aria-label="Schematic of water hydrogen bonding to accessible cellulose hydroxyl sites" role="img">${[0, 1, 2, 3].map((i) => `<g transform="translate(${i * 145 + 12},0)" fill="var(--crimson)"><text x="40" y="20">H₂O</text><path d="M55 26v25" stroke="currentColor" stroke-dasharray="3"/><text x="42" y="68">OH</text><rect y="77" width="110" height="45" rx="15"/><text x="24" y="105" fill="white">C₆H₁₀O₅</text>${i < 3 ? '<path d="M110 99h35" stroke="currentColor"/>' : ""}</g>`).join("")}</svg><small>Repeat units and selected OH sites · dotted lines indicate hydrogen bonding, schematic only.</small>
${grid([
  [
    "Adsorption and diffusion",
    "Dye may accumulate at surfaces by physical attraction. A concentration gradient can drive diffusion into accessible pores. Neither mechanism alone implies chemical fixation.",
  ],
  [
    "Chemistry and origin",
    "Natural dyes include plant colorants. Synthetic dyes include many direct and reactive products. Origin differs from application class. Direct dyes rely mainly on noncovalent attraction, while reactive groups can form covalent bonds with cellulose.",
  ],
  [
    "Bath conditions",
    "Heat transfer raises bath temperature and can accelerate transport and reactions, including unwanted hydrolysis. pH changes ionization and reactivity. Dye concentration affects driving force, while salt can screen electrostatic repulsion. Equilibrium uptake need not increase with temperature.",
  ],
  [
    "Future investigation",
    "Evaluate enzyme-assisted scouring against a reference for wetting and strength. Durability, handle and strength benefits remain unknown.",
  ],
])}`,
  validation: `<p>Mathematical verification checks arithmetic against analytical examples. Physical validation compares predictions with independent measurements. All studies below are proposed.</p>${table(["Question", "Hypothesis", "Vary", "Measure", "Hold fixed"], experiments)}
<h2>Experimental design</h2><p>Use a documented baseline recipe for each comparison and untreated controls for fabric properties. Randomize at least three independent batches per level as a pilot, then estimate sample size from variance. Keep cotton lot, dye class, water chemistry, pH and all other non-test settings fixed.</p>
<p>Calibrate meters against standards. Record resolution, calibration uncertainty and replicate spread. Propagate measurement uncertainties through balances. Fit efficiency and heat losses on calibration runs, freeze parameters and assess bias and RMSE on held-out batches against predefined tolerances. Bath depletion alone cannot establish fixation.</p>
<h2>Blank run sheet</h2>${table(["Study / batch", "Reference", "Level & unit", "Replicate", "Response & unit", "Uncertainty", "Residual"], Array(3).fill(Array(7).fill("&nbsp;")))}`,
  roadmap:
    "<h2>Development stages</h2>" +
    grid([
      [
        "01 · Current prototype",
        "Literature review, conceptual process design, mathematical resource balances and preliminary economics.",
      ],
      [
        "02 · Foundations",
        "Use organic chemistry and biochemistry to examine cellulose and enzyme selectivity. Chemical thermodynamics and material characterization can test how equilibrium changes with bath conditions.",
      ],
      [
        "03 · Transport",
        "Extend material and energy balances with heat transfer to capture the temperature ramp. Couple mass transfer and chemical reaction engineering in process simulation to distinguish diffusion from fixation.",
      ],
      [
        "04 · Pilot development",
        "Use process control to maintain repeatable conditions. Experimental optimization must constrain quality before chemical process and plant design. Size industrial waste treatment from measured flow and pollutant loads.",
      ],
      [
        "05 · Implementation",
        "Use engineering economics to compare capital costs against uncertain savings. Engineering management connects production planning, training and feasibility with implementation.",
      ],
      [
        "Academic context",
        "Thammasat University’s Chemical Engineering and Management programme is a prospective study interest because this work requires both transport modelling and production decisions. Official curriculum verification is pending. No affiliation, endorsement, laboratory access or supervision is implied.",
      ],
    ]),
  impact:
    "<h2>Sustainable development goals</h2>" +
    grid([
      [
        "SDG 9 · Industry, Innovation and Infrastructure",
        "Investigate affordable monitoring and process design for rural textile enterprises.",
      ],
      [
        "SDG 12 · Responsible Consumption and Production",
        "Compare chemical charges and energy per kilogram before testing candidate recipes.",
      ],
      [
        "SDG 6 · Clean Water and Sanitation",
        "Measure withdrawals separately from discharge. Water volume alone cannot establish effluent safety.",
      ],
      [
        "Long-term objectives",
        "SDG 8 · Decent Work and Economic Growth, SDG 5 · Gender Equality and SDG 1 · No Poverty guide future consultation on artisan livelihoods, women’s economic participation and affordable production. Vocational exchanges could support local teaching and cultural heritage preservation. These social outcomes require independent evidence.",
      ],
    ]),
  references:
    "<p>" +
    status +
    "</p><h2>Model equations and assumptions</h2>" +
    grid(docs.map(([, b], i) => [groups[i][0], equations[i] + b])) +
    sources +
    `<h2>Photograph source review</h2><p>The owner identifies <a href="https://commons.wikimedia.org/wiki/File:Traditional_textile_work.jpg">Traditional textile work</a> as a photograph by Mg Myo Minn Aung under <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. Independent verification of the file and fibre type is pending. No licence is inferred for other works.</p><a href="${import.meta.env.BASE_URL}documentary/manifest.json" download="manifest.json">Download the candidate source register (JSON)</a>`,
};
