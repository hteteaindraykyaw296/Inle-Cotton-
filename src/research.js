import {
  question,
  who,
  role,
  headline,
  comparison,
  allocation,
  tanks,
  link,
  brief,
  start,
  vessel,
} from "./figures";
import { example, num, cost } from "./study";
import { calculate } from "./model";
import { grid, table, videos } from "./pages";
import { register } from "./register";
const { A } = example();
const actions = `<div class="actions">${start}${link("simulation", "Open Advanced Laboratory")}${brief}</div>`;
export const illustration = `<figure class="plate"><img src="${import.meta.env.BASE_URL}loom.svg" alt="Original drawing of a shuttle carrying weft across parallel warp yarns" width="600" height="500"><figcaption>Fig. 01 &nbsp; / &nbsp; Cotton yarn at the loom · Conceptual illustration</figcaption></figure>`;
export const opening = `<section class="front wrap"><div><div class="kicker">Cotton Nexus &nbsp; / &nbsp; Research · V2.0</div><i>Engineering Beyond Craftsmanship</i><h1>Traditional Materials.<br><em>Modern Engineering Questions.</em></h1><p>What happens when a model Inle cotton dye bath shrinks from 15 litres to 10? Explore water, heat and the price of a consistent shade in Myanmar’s textile industry.</p><div class="actions">${start}${link("overview", "60-Second Overview")}</div><div class="actions">${link("simulation", "Open Advanced Laboratory")}${brief}</div><small>Independent computational research · Experimental validation pending</small></div>${illustration}</section>
<section class="statement" id="questions"><div class="wrap"><div class="kicker">Central research question</div><h2>${question}</h2></div></section>
<div class="wrap"><h2>01 · Five questions for one dye bath</h2>${[
  [
    "Water and uniformity",
    "Can less freshwater still wet every strand evenly?",
    "trade-offs",
  ],
  [
    "Temperature and dye uptake",
    "Could lower heat demand mean a longer treatment?",
    "simulation/energy",
  ],
  [
    "Chemical dosage",
    "Does a fixed concentration give the same dose per kilogram?",
    "simulation/dye",
  ],
  [
    "Engineering economics",
    "Why do large resource savings barely move batch cost?",
    "findings",
  ],
  [
    "Experimental validation",
    "Which recipes should we test side by side first?",
    "validation",
  ],
]
  .map(
    ([title, q, path], i) =>
      `<a class="rq" href="${import.meta.env.BASE_URL}${path}/"><small>RQ 0${i + 1}</small><b>${title}</b><span>${q}</span>→</a>`,
  )
  .join("")}
<h2>What the calculations show</h2>${headline()}<p>At 1 kg dry cotton, B keeps the dye concentration constant. C keeps the dye mass constant. Neither recipe has passed a quality trial. ${link("findings", "Review the evidence")}</p></div>`;
const terms = `<p>Grams per litre (g/L) fix dye concentration. Percentage on weight of fibre (% OWF) fixes dye mass relative to dry cotton. Equal dye mass cannot establish equal shade.</p>`;
const method = `<div class="sequence">Industrial context → Engineering question → Mathematical model → Computational comparison → Sensitivity analysis → Proposed validation</div>`;
const overview = `<div class="duet"><div><h2>01 · The problem</h2>Myanmar’s traditional cotton producers must balance scarce resources, production costs and consistent colour. Cotton Nexus studies the water and energy needed to heat a single dye bath for conventional Inle cotton.<h2>02 · The research question</h2>${question}</div>${illustration}</div>
<h2>03 · The method</h2>${method}<h2>04 · The findings</h2>${headline()}<p>For 1 kg of cotton, reducing the bath from 15 to 10 litres cuts the heating load. B holds concentration at 2 g/L, so less dye enters the bath. C restores the original 30 g charge. Cotton and labour costs dominate both illustrative budgets.</p>
<h2>05 · The limitation</h2>Equivalent textile quality has yet to be established experimentally. Prices are hypothetical.
<h2>06 · The researcher</h2>${link("about", who)}<br>${role}
<h2>07 · The next step</h2>Run replicated dye trials and seek collaboration with textile producers to compare metered inputs, shade, fastness and saleable yield.${actions}${link("findings", "Explore Research Findings")} · ${link("about", "Meet the Researcher")}`;
const about = `<div class="profile"><img width="126" height="115" src="${new URL("./brand/emblem.webp", import.meta.url).href}" alt=""><div><h2>${who}</h2>${role}</div></div><div class="duet"><div><h2>Why I started Cotton Nexus</h2>I started Cotton Nexus to investigate how chemical engineering could contribute to the future of traditional textile manufacturing in Myanmar. My initial interest in Inle cotton developed into questions about water consumption, thermal energy, chemical dosage and the economic constraints faced by small-scale producers.</div><div><h2>What I have investigated</h2>Through this project, I am learning how to translate industrial questions into mathematical models, evaluate their limitations and identify what needs to be tested experimentally. I compared two ways of dosing a smaller bath to see which savings depend on changing the recipe.</div></div>${method}
<h2>My contributions</h2>${table(
  ["Area", "My direction and the work involved"],
  [
    [
      "Research direction",
      "I chose conventional Inle cotton and the question of resource use under quality constraints.",
    ],
    [
      "Literature investigation",
      "I collected documentary sources. Technical references inform the balances. Detailed video review remains open.",
    ],
    [
      "Mathematical modelling",
      "I focused the analysis on bath, energy and cost balances. Code and equation implementation received AI assistance.",
    ],
    [
      "Selection of assumptions",
      "I retained a reproducible illustrative recipe. Workshop prices and yields need checking.",
    ],
    [
      "Scenario design",
      "I specified the reference, fixed concentration and fixed fibre-based dose comparisons.",
    ],
    [
      "Computational implementation",
      "AI-assisted coding of the model interface, graphs and exports.",
    ],
    [
      "Website design",
      "I directed the research narrative, visual identity and guided experience. Frontend development was assisted.",
    ],
    [
      "Verification",
      "Automated numerical and browser checks with AI assistance. Physical validation remains outstanding.",
    ],
    [
      "AI-assisted development",
      "Code, technical illustrations, editing and testing support. No generated workshop evidence.",
    ],
    [
      "Interpretation",
      "I distinguish resource savings from commercial feasibility and product equivalence.",
    ],
    [
      "Future research planning",
      "I propose controlled experiments and future consultation with producers.",
    ],
  ],
)}
<h2>What I have learned</h2>Reducing water consumption does not necessarily produce a proportionate reduction in production cost. The result depends on the cost structure, chemical dosing method and assumptions about product quality.
<h2>Why Chemical Engineering and Management</h2>Material and energy balances let me account for each batch. Thermodynamics, transport phenomena and textile chemistry could help me understand how heat and dye reach fibres. I want to connect process design with engineering economics and production management to investigate sustainable manufacturing.
<p>My long-term ambition is to explore engineering approaches that improve resource efficiency while respecting traditional knowledge, textile quality and the economic realities of Myanmar’s artisan communities.</p>${link("roadmap", "Academic direction and future development")}`;
const findings = `<h2>01 · Less water to heat</h2>${headline()}<p>With one full bath and the same temperature rise, sensible heat scales with volume. Meter the heater to check the assumed efficiency. ${link("trade-offs", "Vary the bath")}</p>
<h2>02 · The recipe changes the comparison</h2>${terms}${comparison(example(), true)}<p>B saves 10 g of dye. C spends that saving to restore the reference charge. Measure exhaustion for both recipes. ${link("simulation/guided", "Repeat the example")}</p>
<h2>03 · Savings depend on the cost structure</h2>${allocation()}<p>At hypothetical prices, a smaller bath leaves most charges untouched. Collect local tariffs and test yield sensitivity. ${link("analysis", "Recalculate costs")}</p>
<h2>04 · Cotton and labour dominate</h2><p>Labour is fixed at two paid hours. Would a producer adopt this change if extra mixing time, equipment or rejects consumed the saving? Time each run and estimate payback against actual investment. ${link("economics", "Test economic assumptions")}</p>
<h2>05 · A quality decision is still open</h2>${table(
  ["A, B and C", "Current evidence", "Next measurement"],
  [
    ["Shade", "Unknown", "Colour difference across yarn samples"],
    ["Durability", "Unknown", "Wash and rub fastness"],
    ["Yield", "95% assumed", "Weigh accepted dry output"],
  ],
)}${link("validation", "Design a controlled trial")}${actions}`;
function temperature(root) {
  const values = [40, 55, 70, 85];
  root.innerHTML = `<label>Target temperature · °C<select>${values.map((t) => `<option ${t === 55 ? "selected" : ""}>${t}</option>`).join("")}</select></label><div aria-live="polite"></div>`;
  root.onchange = () => {
    const selected = Number(root.querySelector("select").value);
    root.querySelector("div").innerHTML =
      `<p>15 L water · 25 °C start · 70% efficiency · 100 MMK/kWh · no hold. Differences relative to 55 °C.</p>${values
        .map((t) => {
          const p = { ...A, target: t },
            energy = (x) => calculate(x)[1]["Input · kWh"];
          return `<div class="temp ${selected === t ? "marked" : ""}">${selected === t ? "◆ " : ""}${t} °C · ${num(energy(p), 4)} kWh <div class="scale"><i style="width:${(100 * (t - 25)) / 60}%"></i></div>Δ ${num(energy(p) - energy(A), 4)} kWh · ${num(cost(p) - cost(A))} MMK</div>`;
        })
        .join("")}`;
  };
  root.onchange();
}
function guided(root) {
  let step = 0,
    ratio = 15;
  const titles = [
    "Meet the process",
    "Change the water volume",
    "Discover the chemical dosage problem",
    "Investigate the economics",
    "Think like an engineer",
  ];
  const panel = document.createElement("section");
  root.append(panel);
  function draw() {
    panel.innerHTML = `<small>Independent example · Step ${step + 1} / 5</small><progress max="5" value="${step + 1}" aria-label="Demonstration progress"></progress><h2 tabindex="-1">${titles[step]}</h2>${
      [
        `<div class="duet"><div><p>Start with 1 kg of dry cotton. Liquor ratio means litres of bath per kilogram of dry fibre. Heat a 15 L bath from 25 to 55 °C at 70% efficiency.</p><div class="sequence">Prepare yarn → Dye → Rinse → Dry → Inspect</div><p>Only the dye bath is costed for water and heat here.</p></div>${vessel(A, "Reference")}</div>`,
        '<div id="experiment"></div>',
        terms +
          "<p>For a controlled comparison, return to the published 10 L alternatives. At 2 g/L the smaller bath carries less dye. At 3% OWF the same mass is more concentrated.</p>" +
          comparison(example(), true),
        headline() + allocation(),
        `<h3>Can we conclude that the reduced-water process is suitable for industrial adoption?</h3><p>No. Verify equivalent quality, circulation and local costs in replicated trials before proposing adoption.</p><div class="actions">${link("simulation", "Explore Advanced Laboratory")}${brief}</div>${link("findings", "Review Engineering Findings")} · ${link("validation", "View Proposed Experiments")}`,
      ][step]
    }<div class="actions"><button data-step="${step - 1}" ${!step ? "disabled" : ""}>Previous</button>${step < 4 ? `<button data-step="${step + 1}">Next →</button><button data-step="4">Skip to results</button>` : ""}<button data-step="0">${step === 4 ? "Restart Demonstration" : "Reset"}</button></div>`;
    if (step === 1) tanks(panel.querySelector("#experiment"), ratio);
  }
  panel.onclick = (e) => {
    if (!e.target.matches("button[data-step]")) return;
    ratio = panel.querySelector("input")?.valueAsNumber ?? ratio;
    step = Number(e.target.dataset.step);
    if (!step) ratio = 15;
    draw();
    panel.querySelector("h2").focus();
    panel.scrollIntoView();
  };
  draw();
}
export function research(root, route) {
  if (route === "simulation/guided") guided(root);
  if (route === "evidence") register(root);
  if (route === "trade-offs") {
    root.innerHTML += `<h2>01 · Lower water consumption vs dye uniformity</h2>${terms}<div id="experiment"></div><p>Measure wetting time, distribution of shade across yarn, fastness and fibre strength before accepting a smaller bath.</p>
 <h2>02 · Lower temperature vs dye uptake</h2><div class="duet"><div id="temperature"></div><div><div class="sequence">Bath → Fibre surface → Diffusion into fibre</div><h3>Dye uptake data required.</h3><p>Less heating saves energy but diffusion may slow. Equilibrium uptake depends on dye chemistry, fibre, time, temperature and pH. A higher temperature need not improve uptake.</p><p>Future trial · compare dye exhaustion, colour strength, shade difference, treatment time and metered energy at each temperature.</p></div></div>
 <h2>03 · Lower chemical cost vs colour quality</h2>${terms}<a href="#experiment">Switch dosing methods above ↑</a>${comparison(example(), true)}
 <h2>04 · Resource efficiency vs economic feasibility</h2>${allocation()}<p>Test price and yield ranges before considering capital spending. Payback requires positive savings at equal saleable mass. ${link("analysis", "Sensitivity and uncertainty")} · ${link("economics", "Calculate simple payback")}</p>`;
    tanks(root.querySelector("#experiment"));
    temperature(root.querySelector("#temperature"));
  }
  root.insertAdjacentHTML(
    "beforeend",
    { overview, about, findings }[route] || "",
  );
}
export function films(root) {
  root.insertAdjacentHTML(
    "beforeend",
    `<h2 id="films">Documentary and Industrial Observations</h2><p>Public footage and published accounts guide questions about traditional textile manufacturing in Myanmar. No interviews, site visits or measurements are claimed. Titles, dates, creators, locations, timestamps and observations await source review. Local validation remains future work.</p><div class="triples">${videos.map((id, i) => `<article class="film"><small>Documentary source 0${i + 1}</small><h3>${["How many fills?", "What temperature rise?", "How is dye weighed?"][i]}</h3><p>Researcher question only · review pending</p><a href="https://youtu.be/${id}">Original video ↗</a><button data-film="${id}">Load YouTube player</button></article>`).join("")}</div><h2>Mathematical verification</h2><p>For 15 L of water heated by 30 K, 15 × 4.186 × 30 gives 1,883.7 kJ. Dividing by 3,600 and 0.70 gives 0.7475 kWh. The test suite checks this reference, the smaller baths, balance closure, invalid inputs and cost accounting. These checks establish arithmetic only.</p><a href="https://github.com/hteteaindraykyaw296/Inle-Cotton-/blob/main/VERIFICATION.md">Verification records ↗</a><h2>Downloads</h2>${brief} · ${link("evidence", "Parameter register and CSV")}`,
  );
  root.querySelectorAll("[data-film]").forEach(
    (b) =>
      (b.onclick = () => {
        b.outerHTML = `<iframe title="Documentary source ${b.dataset.film}" src="https://www.youtube-nocookie.com/embed/${b.dataset.film}" allowfullscreen></iframe>`;
      }),
  );
}
export const goals = grid([
  [
    "SDG 9 · Industry, Innovation and Infrastructure",
    "Accessible process models let producers explore equipment changes before trials. Compare throughput and cost per kilogram with workshop records before claiming benefits.",
  ],
  [
    "SDG 12 · Responsible Consumption and Production",
    "Compare litres, heating kWh and chemical grams per kilogram. Meter withdrawals and weigh rejects to check yield and waste. Discharge safety needs separate analysis.",
  ],
]);
