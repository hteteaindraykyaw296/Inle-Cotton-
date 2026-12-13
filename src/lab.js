import { subjects, diagram } from "./diagrams";
import { equations } from "./equations";
import { groups, fields } from "./inputs";
import { docs, status } from "./docs";
import { load, save } from "./state";
import { calculate, compare, change } from "./model";
import { bars, charts, fmt } from "./charts";
import { table } from "./pages";
function balance(title, x, left, y, right) {
  const total = x + y;
  return `<div class="balance"><b>${title}</b><div><span>${left} ${fmt(x)}</span><span>${right} ${fmt(y)}</span></div><div class="track" aria-hidden="true"><div style="width:${total ? (100 * x) / total : 0}%"></div></div></div>`;
}
export function lab(root, focus, analysis, model = -1) {
  const pair = load();
  let side = analysis ? "B" : "A";
  if (model >= 0) {
    const [, question, principle, needs] = subjects[model];
    root.innerHTML += `<section class="question"><div><h2>${question}</h2><p>${principle}</p><small>Literature-Supported · <a href="${import.meta.env.BASE_URL}references/">Sources and notation [1–3]</a></small></div><div>${equations[model]}<details><summary>Variables, assumptions and limits</summary>${docs[model][1]}</details><p><a href="${import.meta.env.BASE_URL}validation/">Future measurements →</a> ${needs}</p></div></section>`;
  }
  root.innerHTML += `<p>${status}</p><div class="tools"><a href="#plots">Sensitivity graphs ↓</a><a href="#comparison">Compare A/B ↓</a><select aria-label="Edit scenario" id="side"><option value="A">A · Reference</option><option value="B">B · Alternative</option></select><button id="save">Save both</button><button id="csv">Export CSV</button><button id="report">Download report</button></div><details><summary>Currency conversion · optional</summary>All inputs and exports remain in MMK. Enter a hypothetical exchange rate for the cost comparison below.<div class="inputs"><label>Display currency<select id="currency"><option>MMK</option><option>USD</option><option>THB</option></select></label><label>MMK per foreign unit<input id="rate" type="number" min="0.0001" step="any"></label></div></details><p role="status" id="message"></p><div id="summary" aria-live="polite"></div><div class="lab"><aside aria-label="Scenario inputs"></aside><div id="output"></div></div><div id="plots"></div>`;
  const el = (id) => document.getElementById(id);
  const aside = root.querySelector("aside");
  function editor() {
    el("side").value = side;
    aside.innerHTML = groups
      .map(
        ([title, items], i) =>
          `<details ${i === focus ? "open" : ""}><summary>${title}</summary><div class="inputs">${Object.entries(
            items,
          )
            .map(
              ([k, [name, , min]]) =>
                `<label>${name}${Array.isArray(min) ? `<select name="${k}">${min.map((v) => "<option>" + v + "</option>").join("")}</select>` : `<input name="${k}" type="number" step="any">`}</label>`,
            )
            .join("")}</div></details>`,
      )
      .join("");
    for (let node of aside.querySelectorAll("[name]"))
      node.value = pair[side][node.name];
    render();
  }
  function render() {
    const p = pair[side];
    let out = el("output");
    for (const k of ["evap", "retained"])
      aside.querySelector('[name="' + k + '"]').disabled =
        p.boundary !== "Specified";
    el("message").textContent = "";
    el("plots").innerHTML = "";
    el("summary").innerHTML = "";
    try {
      const results = calculate(p),
        delta = compare(pair.A, pair.B);
      const a = calculate(pair.A),
        b = calculate(pair.B);
      const currency = el("currency").value;
      const rate = currency === "MMK" ? 1 : el("rate").valueAsNumber;
      el("rate").disabled = currency === "MMK";
      el("summary").innerHTML = [
        "Freshwater · L",
        "Input · kWh",
        "Batch dye · g",
        "Unit · MMK/kg",
      ]
        .map(
          (k, i) =>
            "<span>" + k + "<strong>" + fmt(results[i][k]) + "</strong></span>",
        )
        .join("");
      const openSections = [...out.querySelectorAll("details")].map(
        (node) => node.open,
      );
      out.innerHTML =
        (model >= 0 ? diagram(p, model) : "") +
        `<div class="panel balances"><h2 class="section-title">Material & energy balance</h2>
${balance("Water · L", results[0]["Freshwater · L"], "Fresh", results[0]["Return · L"], "Treated return")}
${balance("Energy · kWh", results[1]["Useful · kJ"] / 3600, "Useful", results[1]["Input · kWh"] * (1 - p.eff / 100), "Conversion loss")}
</div><div class="panel"><small>Unit cost comparison · ${currency}/kg</small>
${rate >= 0.0001 && rate <= 1e9 ? bars({ "Reference A": a[3]["Unit · MMK/kg"] / rate, "Alternative B": b[3]["Unit · MMK/kg"] / rate }) : "<p>Enter an exchange rate between 0.0001 and 1 billion.</p>"}</div><div class="panel"><small>Scenario ${side} · Live results</small>${[
          focus,
          ...[0, 1, 2, 3, 4].filter((i) => model < 0 && i !== focus),
        ]
          .map(
            (i) =>
              `<h2 class="section-title">${groups[i][0]}</h2><div class="metrics">${Object.entries(
                results[i],
              )
                .map(([k, v]) => `<div>${k}<strong>${fmt(v)}</strong></div>`)
                .join(
                  "",
                )}</div><details><summary>Equation & assumptions</summary>${equations[i]}${docs[i][1]}</details>`,
          )
          .join("")}</div>
${model < 0 || model === 3 ? `<h2>Allocation · MMK</h2>${bars(results[5])}` : ""}
${
  model < 0
    ? `
<h2>Sequential cycle · min</h2>${bars(results[6])}<p>Longest stage: ${Object.keys(results[6]).sort((a, b) => results[6][b] - results[6][a])[0]}. Check queues at drying and weaving before assuming faster dyeing improves throughput.</p>`
    : ""
}
<h2 id="comparison">Scenario comparison</h2>${table(
          ["Measure", "A", "B", "B − A", "Δ %"],
          a
            .slice(0, 5)
            .flatMap((obj, i) =>
              model >= 0 && model !== i
                ? []
                : Object.keys(obj).map((k) => [
                    k,
                    fmt(obj[k]),
                    fmt(b[i][k]),
                    fmt(change(obj[k], b[i][k]).absolute),
                    fmt(change(obj[k], b[i][k]).percent),
                  ]),
            ),
        )}<p>Freshwater change: ${fmt(delta.water)}% · Input saved: ${fmt(delta.energy)} kWh · Batch savings: ${fmt(delta.savings)} MMK · Simple payback: ${fmt(delta.payback)} years. Dashes indicate unconfirmed losses or an undefined comparison, including percentage change from zero.</p>
<h3>Quality constraints · Pending validation</h3>Colour consistency, fastness, tensile strength retention, wettability, dimensional stability and surface quality remain unverified. Lower demand or cost identifies a candidate only.
<p><a href="${import.meta.env.BASE_URL}analysis/">Sensitivity analysis</a> · Save both scenarios locally before switching pages. Check treatment suitability before reuse and adjust energy price when changing source.</p>`;
      out
        .querySelectorAll("details")
        .forEach((node, i) => (node.open = !!openSections[i]));
      el("plots").innerHTML =
        analysis || model < 0
          ? charts(p)
          : `<h2>Model sensitivity</h2><p>One variable changes at a time. Gaps indicate inconsistent inputs. Change the scenario above to recalculate.</p>${charts(p, model)}`;
      if (analysis && focus === 0) {
        const heading = out.querySelector("#comparison");
        const table = heading.nextElementSibling;
        const card = out.querySelector(".balances");
        card.after(heading, table, table.nextElementSibling);
      }
      if (model >= 0)
        out
          .querySelector(".balances")
          .insertAdjacentHTML(
            "afterend",
            '<a class="jump" href="#plots">Inspect model graphs ↓</a>',
          );
      for (let id of ["save", "report", "csv", "side"]) el(id).disabled = false;
    } catch (e) {
      out.innerHTML = "";
      el("message").textContent = e.message;
      for (let id of ["save", "report", "csv", "side"]) el(id).disabled = true;
    }
  }
  el("plots").onclick = (e) => {
    const button = e.target.closest("[data-x]");
    if (!button) return;
    const field = aside.querySelector('[name="' + button.dataset.x + '"]');
    field.closest("details").open = true;
    field.focus();
    field.scrollIntoView({ block: "center" });
  };
  el("rate").oninput = el("currency").onchange = render;
  aside.oninput = (e) => {
    const node = e.target;
    pair[side][node.name] =
      node.tagName === "INPUT" ? node.valueAsNumber : node.value;

    render();
  };
  el("side").onchange = (e) => {
    side = e.target.value;
    editor();
  };
  el("save").onclick = () => {
    try {
      save(pair);
      el("message").textContent = "A and B saved in this browser.";
    } catch {
      el("message").textContent =
        "Browser storage unavailable. Export a report instead.";
    }
  };
  function download(csv) {
    const rows = [["Scenario", "Section", "Measure", "Value"]];
    for (let s of ["A", "B"]) {
      for (let k in fields) rows.push([s, "Inputs", fields[k][0], pair[s][k]]);
      calculate(pair[s]).forEach((obj, i) =>
        Object.entries(obj).forEach(([k, v]) =>
          rows.push([
            s,
            groups[i]?.[0] || ["Costs MMK", "Time min"][i - 5],
            k,
            v ?? "N/A",
          ]),
        ),
      );
    }
    for (const [k, v] of Object.entries(compare(pair.A, pair.B)))
      rows.push([
        "B vs A",
        "Comparison",
        {
          water: "Freshwater change %",
          energy: "Energy saved kWh",
          savings: "Savings MMK",
          payback: "Payback years",
        }[k],
        v ?? "N/A",
      ]);
    const before = calculate(pair.A),
      after = calculate(pair.B);
    before.slice(0, 5).forEach((block, i) =>
      Object.entries(block).forEach(([key, v]) => {
        const delta = change(v, after[i][key]);
        rows.push(
          ["B vs A", "Absolute", key, delta.absolute ?? "N/A"],
          ["B vs A", "Percent", key, delta.percent ?? "N/A"],
        );
      }),
    );
    const data = rows.map((row) => row.join(csv ? "," : " | ")).join("\r\n");
    const blob = new Blob(
      [
        csv
          ? data
          : [
              "Cotton Nexus",
              status,
              data,
              ...docs.flat(),
              "Sources [1–3] · " +
                (document.documentElement.hasAttribute("data-preview")
                  ? "References and Technical Documentation"
                  : location.origin + import.meta.env.BASE_URL + "references/"),
            ].join("\n\n"),
      ],
      { type: csv ? "text/csv" : "text/plain" },
    );
    let link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "cotton-nexus." + (csv ? "csv" : "txt");
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  }
  el("csv").onclick = () => download(true);
  el("report").onclick = () => download(false);
  editor();
}
