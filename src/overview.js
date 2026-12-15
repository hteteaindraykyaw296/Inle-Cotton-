import "./tour.css";
import {
  brief,
  link,
  url,
  question,
  headline,
  tanks,
  start,
  comparison,
} from "./figures";
import { processView } from "./process";
import { inlineMath } from "./equations";
import { subjects, paths } from "./diagrams";

const chapters = [
  ["Context", "Industrial context and research motivation"],
  ["Questions", "Research questions"],
  ["Process", "Process engineering"],
  ["Laboratory", "Computational laboratory"],
  ["Findings", "Research findings"],
  ["Impact", "Future research and impact"],
];
const more = (title, body) =>
  `<details><summary>${title}</summary>${body}</details>`;
const links = (...items) =>
  `<div class="read-on">${items.map(([path, label]) => link(path, label)).join("")}</div>`;
const chain = (...labels) =>
  `<ol class="tour-chain">${labels.map((label) => `<li>${label}</li>`).join("")}</ol>`;
const target = (i) => "#chapter-" + (i + 1);

export function overview(root, illustration) {
  const content = [
    `<div class="duet"><div><p>For Myanmar’s traditional textile producers, heating dye baths costs fuel. Can Inle cotton makers use less water and still achieve an even shade?</p>
${links(["case-study", "Industrial case study"], ["motivation", "Research motivation"])}
<a href="${url("case-study")}#market">Market analysis →</a>
${more(
  "Documentary photograph sources",
  `<p>Wikimedia Commons candidates awaiting verification. Fibre type and workshop practices remain unconfirmed.</p>${[
    "Traditional textile work",
    "Weaving Inle 1",
    "Weaving Inle 2",
  ]
    .map((name) => ({
      description: name,
      source:
        "https://commons.wikimedia.org/wiki/File:" +
        name.replaceAll(" ", "_") +
        ".jpg",
    }))
    .map((p) => `<a href="${p.source}">${p.description}</a><br>`)
    .join("")}`,
)}
</div>${illustration}</div>`,
    `<p>Liquor ratio means litres of bath per kilogram of dry cotton. A smaller bath takes less heat and changes how much dye a per-litre recipe needs.</p>
${chain(...subjects.map(([name, q], i) => link(paths[i], name) + "<br>" + q))}
${more("Explore the science", `<p>${question}</p><p>Change the ratio R (L/kg) while holding dry mass m (kg) fixed. Bath volume V (L) follows ${inlineMath("V=mR")}. At fixed concentration C (g/L), dye charge in grams follows ${inlineMath("D=CV")}. At fixed temperature rise and heater efficiency, less water requires less fuel. Unit prices translate these changes into expenditure.</p>${link("evidence", "Investigate the evidence")}`)}
<a href="${import.meta.env.BASE_URL}#questions">Central research question →</a>`,
    `<p>Follow the yarn from preparation to inspection. Select a unit to see its inputs and outputs using your laboratory’s scenario A.</p>
<div id="operations"></div>
${links(["material-science", "Material chemistry"], ["process-engineering", "Chemical process engineering"], [paths[0], "Material and water balance"], [paths[1], "Thermal energy modelling"], [paths[2], "Dye and chemical dosage"])}`,
    `<p>Try a smaller bath for 1 kg of cotton. Switch between dye per litre and dye as a percentage of dry fibre weight (OWF).</p>
<div class="actions"><a class="btn" href="${url("simulation")}">Launch advanced laboratory →</a>${start}</div>
<div id="sample-bath"></div>`,
    `<p>Reducing the bath from 15 to 10 L saves heat. Batch costs fall less because cotton and labour still dominate.</p>
${headline()}<p>Illustrative prices · A uses 30 g of dye. B keeps 2 g/L and uses 20 g. C keeps 30 g. Equal quality remains untested.</p>
${links(["findings", "Research findings"], ["analysis", "Scenario comparison and sensitivity analysis"], ["trade-offs", "Engineering trade-offs"], [paths[3], "Production economics"])}
${more("Compare resource use and costs", comparison(undefined, true))}`,
    `<p>Before recommending changes, test whether savings survive uneven colour, rejected yarn and the cost of equipment.</p>
${chain("Repeat dye trials", "Measure water and fuel", "Test shade and fastness", "Cost each saleable kilogram")}
${links(["roadmap", "Research and development roadmap"], ["validation", "Experimental framework"], ["impact", "Sustainability and SDGs"], ["about", "Meet the researcher"])}
${more("Research limits and curriculum relevance", `<p>Metered trials and producer interviews could test whether resource savings support responsible production (SDG 12) and whether lower operating costs improve livelihoods. The model alone establishes neither outcome. Mass balances and heat transfer connect this independent study to chemical engineering coursework.</p>${link("roadmap", "Explore the Thammasat curriculum connection")} ${link("references", "Technical documentation")}`)}`,
  ];
  root.insertAdjacentHTML(
    "beforeend",
    `<div class="tour" id="chapters"><p>About 60 seconds to skim · Choose any chapter or follow the yarn through all six.</p>
<div class="index-links">${chapters.map(([label], i) => `<a href="${target(i)}">0${i + 1} · ${label}</a>`).join("")}</div>${brief}
${content
  .map(
    (
      body,
      i,
    ) => `<section id="chapter-${i + 1}" tabindex="-1" aria-labelledby="title-${i}"><div class="kicker">Chapter 0${i + 1} / 06 · ≈10 sec</div><h2 id="title-${i}">${chapters[i][1]}</h2>${body}
<div class="turn"><a href="#chapters">All chapters ↑</a><a href="${target((i + 1) % 6)}">${i === 5 ? "Return to" : "Next ·"} ${chapters[(i + 1) % 6][0]} →</a></div></section>`,
  )
  .join("")}</div>`,
  );
  processView(root.querySelector("#operations"), true);
  tanks(root.querySelector("#sample-bath"));
}
