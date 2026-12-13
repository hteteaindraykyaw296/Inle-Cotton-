import { inlineMath } from "./equations";
import { paths, subjects, symbol, weave, timeline } from "./diagrams";
import { calculate } from "./model";
import { defaults } from "./inputs";
import { fmt } from "./charts";
import { processView } from "./process";
export const motivation = `<p>The founder’s starting question was how to study the technical limits of Myanmar’s traditional textile manufacturing while respecting generations of material knowledge.</p><p>Consider a single dye bath. Reducing the fill could save water and heating energy. Would the same dye recipe still work? These are questions for measurements and controlled comparisons.</p>`;
const aim = `<p>Conventional Inle cotton is the first case study. Lotus fibre and lotus-cotton blends are outside this model. The long-term aim is to test approaches that artisans can afford and use while maintaining textile quality and traditional identity.</p>`;
export const story = `<div class="editorial"><div>${motivation}<aside class="pull">Would the yarn still wet evenly?</aside>${aim}</div>${weave()}</div><h2>Why start with a model?</h2><p>Chemical engineering balances let us isolate the effects of bath size, temperature and dosage before proposing changes. Preliminary cost comparisons indicate which resource prices need better evidence. Workshop records, physical trials and artisan evaluation are still needed.</p><a href="${import.meta.env.BASE_URL}case-study/">Investigate the Inle case →</a>`;
export const modulesMenu = () =>
  `<div class="moduleList">${subjects.map(([name], i) => `<a href="${import.meta.env.BASE_URL}${paths[i]}/"><small>0${i + 1}</small> ${name} →</a>`).join("")}</div>`;
export const roadmap = timeline(
  [
    "Computation",
    "Validation",
    "Optimization",
    "Plant design",
    "Pilot trials",
    "Industrial application",
  ],
  "Proposed research stages",
);
export function home(root) {
  const section = (number, title, html, id = "") =>
    `<section class="chapter" ${id ? 'id="' + id + '"' : ""}><h2><small>${number}</small>${title}</h2>${html}</section>`;
  root.innerHTML = `<section class="cover wrap">
<div class="identity"><b>COTTON NEXUS</b><i>Engineering Beyond Craftsmanship</i></div>
<h1>Traditional Materials.<br><em>Modern Engineering Questions.</em></h1>${weave()}
<div class="lead"><p>Cotton Nexus is an independent computational engineering initiative investigating the material chemistry, resource consumption, thermal energy requirements and production economics of traditional cotton manufacturing in Myanmar.</p>
<div class="actions"><a class="btn" href="${import.meta.env.BASE_URL}simulation/">Launch Computational Laboratory →</a><a href="#why">Discover Why Cotton Nexus Exists ↓</a></div>
<div class="status">Computational Prototype V1.0 — Experimental Validation Pending</div></div></section>
<div class="wrap">
${section("02", "Why Cotton Nexus exists", `<div class="editorial"><div>${motivation}<a href="${import.meta.env.BASE_URL}motivation/">Read the founder’s motivation →</a></div><div>${timeline(["Material knowledge", "Process questions", "Testable models"], "Research approach")}${aim}<a href="${import.meta.env.BASE_URL}case-study/">Inle case study →</a></div></div>`, "why")}
${section("03", "Industrial problems", `<p>Proposed research questions · Local workshop practices remain unverified.</p>${subjects.map(([name, q, principle, need, , formula], i) => `<article class="problem"><div>${symbol(i)}${inlineMath(formula)}</div><div><h3>${q}</h3>${principle}<br><a href="${import.meta.env.BASE_URL}${paths[i]}/">${name} →</a></div><div><small>Validation data</small><br>${need}</div></article>`).join("")}`)}
${section("04", "Mission, vision and objectives", `<div class="editorial"><div class="purpose"><h3>Mission</h3>To investigate scientifically grounded, resource-efficient and economically feasible cotton processing strategies through chemical engineering, computational modelling and systematic process analysis.<h3>Vision</h3>To establish an accessible engineering framework connecting traditional textile manufacturing with modern chemical process design, experimental research and industrial development.</div><ol>${["Quantify treatment-bath water requirements.", "Model thermal energy and fuel consumption.", "Investigate dye dosage under different operating conditions.", "Evaluate resource expenditure and production costs.", "Compare alternative operating scenarios.", "Identify future experimental requirements."].map((v) => "<li>" + v + "</li>").join("")}</ol></div>`)}
${section("05", "Interactive manufacturing process", `<div id="process"></div><a href="${import.meta.env.BASE_URL}process-engineering/">Inspect the process model →</a>`)}
${section("06", "Computational laboratory", `<div class="pilot"><label>Illustrative liquor ratio <output id="ratio"></output><input type="range" min="5" max="30" value="15" step="1"></label><p>1 kg cotton · 25 → 55 °C · 70% efficiency · 2 g/L · hypothetical prices. Gold bars show the 15 L/kg reference. The marker follows your selection.</p><div id="examples"></div></div>`)}
${section("07", "Engineering analysis", `<div id="trade"></div><p>At fixed concentration, reducing the liquor ratio lowers dye use. At fixed % OWF the charge stays constant. A cheaper recipe remains a candidate until tests establish equivalent wetting, colour and strength.</p><a href="${import.meta.env.BASE_URL}analysis/">Compare saved scenarios and explore sensitivity →</a>`)}
${section("08", "Research methodology and limitations", timeline(["Industrial observation", "Scientific question", "Process model", "Mathematical calculation", "Sensitivity analysis", "Economic evaluation", "Experimental validation"], "Investigation sequence") + `<p>Literature-Supported · Physical principles inform the conceptual model. Mathematical checks, sensitivity sweeps and illustrative economics are available. Local observations, calibration and independent textile trials remain outstanding.</p><a href="${import.meta.env.BASE_URL}validation/">Explore proposed experiments →</a>`)}
${section("09", "Future development", roadmap + `<p>Only computation is underway. Chemical engineering education can connect transport mechanisms with equipment design and economics. This is why Thammasat’s Chemical Engineering and Management programme is of interest to the founder. Cotton Nexus is independent.</p><a href="${import.meta.env.BASE_URL}roadmap/">View the research roadmap →</a>`)}
${section("10", "SDGs and socioeconomic impact", `<p>SDGs 9 and 12 guide innovation and responsible production. SDG 6 frames water management. SDGs 1, 5 and 8 inform longer-term ambitions for artisan livelihoods, women’s economic participation and the preservation of traditional knowledge. These outcomes have yet to be evaluated.</p><a href="${import.meta.env.BASE_URL}impact/">Explore impact questions →</a>`)}</div>`;
  processView(root.querySelector("#process"), true);
  const slider = root.querySelector("input[type=range]");
  const sample = (ratio) => calculate({ ...defaults, ratio });
  slider.oninput = () => {
    const x = slider.valueAsNumber,
      r = sample(x),
      base = sample(15);
    root.querySelector("#ratio").textContent = x + " L/kg";
    root.querySelector("#examples").innerHTML = subjects
      .map(([title, , , , key], i) => {
        const values = [5, 10, 15, 20, 25, 30].map((v) => sample(v)[i][key]);
        return `<a href="${import.meta.env.BASE_URL}${paths[i]}/"><small>0${i + 1} / ${title} →</small><strong>${fmt(r[i][key])}</strong>${key}<div class="spark" style="--marker:${(x - 5) * 4}%" role="img" aria-label="${values.map((v, j) => 5 + j * 5 + " L/kg gives " + fmt(v)).join(". ")}">${values.map((v, j) => `<i style="height:${(100 * v) / Math.max(...values)}%" title="${5 + j * 5} L/kg · ${fmt(v)}"></i>`).join("")}</div><small>5 → 30 L/kg · steps of 5</small></a>`;
      })
      .join("");
    root.querySelector("#trade").innerHTML =
      `<p>Reference 15 L/kg vs selected ${x} L/kg · Mathematically Calculated</p>` +
      subjects
        .map(
          ([, , , , key], i) =>
            `<div class="compareLine"><span>${key}</span><span>${fmt(base[i][key])} → ${fmt(r[i][key])}</span><b>${fmt(100 * (r[i][key] / base[i][key] - 1))}%</b></div>`,
        )
        .join("");
  };
  slider.oninput();
}
