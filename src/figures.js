import { calculate, change } from "./model";
import { example, metrics, num, cost, saving, reduction } from "./study";
import { table } from "./pages";
export const url = (path) => import.meta.env.BASE_URL + path + "/";
export const link = (path, text) => `<a href="${url(path)}">${text} →</a>`;
export const brief = `<a download href="${import.meta.env.BASE_URL}Cotton-Nexus-Research-Brief.pdf">Download Research Brief ↓</a>`;
export const start = `<a class="btn" href="${url("simulation/guided")}">Start Guided Demonstration →</a>`;
export const question =
  "How can liquor ratio, heating conditions and chemical dosage be adjusted to reduce freshwater consumption, thermal energy demand and production costs in traditional Inle cotton processing while maintaining acceptable textile quality?";
export const who = "Htet Eaindray Kyaw @ Erry";
export const role =
  "Independent Student Researcher and Founder of Cotton Nexus";
export function headline() {
  const { A, B, C } = example();
  const cut = num(100 * (1 - B.ratio / A.ratio), 1);
  const heat = num(
    100 * (1 - calculate(B)[1]["Input · kWh"] / calculate(A)[1]["Input · kWh"]),
    1,
  );
  return `<div class="highlights"><div><strong>${cut}%</strong>less bath water</div><div><strong>${heat}%</strong>less bath heating input</div><div><strong>${num(reduction(A, B))}% vs ${num(reduction(A, C))}%</strong>lower batch cost · B vs C relative to A</div></div>`;
}
export function comparison(pair = example(), published = false) {
  const rows = ["A", "B", "C"].map((k) => metrics(pair[k]));
  const series = Object.keys(rows[0]).map((k) => [k, ...rows.map((r) => r[k])]);
  return `<p>${published ? "A · Reference &nbsp; B · Constant concentration &nbsp; C · Constant dye mass per kg" : "Current scenarios · Compare the values below"}. Myanmar kyat (MMK) prices are illustrative. Quality equivalence is untested.</p>
 <p>${Object.entries(pair)
   .map(([k, v]) => k + " · " + v.dose + " " + v.mode)
   .join(" &nbsp; / &nbsp; ")}</p>
 <div class="triples">${series
   .filter((_, i) => [2, 4, 7, 8, 9, 3].includes(i))
   .map(
     ([name, ...values]) =>
       `<div><b>${name}</b>${values.map((v, i) => `<div class="series">${"ABC"[i]}<i style="width:${(100 * v) / (Math.max(...values) || 1)}%"></i><span>${num(v, name.includes("kWh") ? 4 : 2)}</span></div>`).join("")}</div>`,
   )
   .join("")}</div>
 ${table(
   ["Measure", "A", "B", "C", "B vs A %", "C vs A %"],
   series.map(([k, a, b, c]) => [
     k,
     ...[a, b, c].map((v) => num(v, k.includes("kWh") ? 4 : 2)),
     ...[b, c].map((v) => num(change(a, v).percent)),
   ]),
 )}
 <p>Batch savings against A · B <b>${num(saving(pair.A, pair.B))} MMK</b> · C <b>${num(saving(pair.A, pair.C))} MMK</b>. A dash means no percentage is defined.</p>${published ? `<p>At 10 L/kg the bath and sensible heat fall by one third. B saves ${num(reduction(pair.A, pair.B))}% because the dye charge also drops. Keeping 30 g of dye in C leaves just ${num(reduction(pair.A, pair.C))}% savings.</p>` : ""}`;
}
export function allocation(pair = example()) {
  const costs = calculate(pair.A)[5],
    total = cost(pair.A);
  let end = total;
  const other = calculate(pair.B)[5];
  return `<div class="duet"><div><h3>A · Batch cost allocation</h3>${Object.entries(
    costs,
  )
    .sort((a, b) => b[1] - a[1])
    .map(
      ([k, v]) =>
        `<div class="ledger"><span>${k}</span>${num(v)} MMK · ${num((100 * v) / total, 1)}%</div><div class="scale"><i style="width:${(100 * v) / total}%"></i></div>`,
    )
    .join(
      "",
    )}</div><div><h3>A → B · Savings waterfall</h3><p>Running cost in MMK as each changed charge replaces its reference value.</p>${Object.entries(
    costs,
  )
    .filter(([k, v]) => v !== other[k])
    .map(([k, v]) => {
      const from = end;
      end += other[k] - v;
      const min = cost(pair.B),
        range = total - min || 1;
      return `<div class="ledger"><span>${k} ${num(other[k] - v)}</span>${num(end)}</div><div class="scale"><i style="margin-left:${(100 * (end - min)) / range}%;width:${(100 * (from - end)) / range}%"></i></div>`;
    })
    .join(
      "",
    )}<small>Scale · ${num(cost(pair.B))} to ${num(total)} MMK</small><p>Cotton and labour account for <b>${num(((costs.Cotton + costs.Labour) * 100) / total, 1)}%</b> of A. Neither changes with bath volume in this example.</p></div></div>`;
}
export function vessel(p, label) {
  const r = metrics(p),
    y = 172 - p.ratio * 7;
  return `<div><h3>${label}</h3><svg class="tank" viewBox="0 0 260 203" role="img" aria-label="${p.ratio} litres with one kilogram of yarn"><path d="M39 ${y}H211V158Q211 176 193 176H57Q39 176 39 158Z" fill="#a54358"/><path d="M35 22V160Q35 180 55 180H195Q215 180 215 160V22M35 29H215M125 5V55M99 52l26 3 26-3M72 180v12M182 180v12" fill="none" stroke="#44252a" stroke-width="3"/>
 ${Array.from({ length: 14 }, (_, i) => `<ellipse cx="${83 + i * 6.5}" cy="143" rx="23" ry="17" fill="none" stroke="#ffdfaa" stroke-width="2"/>`).join("")}
 ${[5, 10, 15, 20].map((t) => `<path d="M205 ${172 - t * 7}h16" stroke="#44252a"/><text x="225" y="${176 - t * 7}" font-size="12">${t} L</text>`).join("")}
 <path d="M50 ${y + 9}h138l-7 -4m7 4-7 4" stroke="white" fill="none"/></svg>
 <strong>${p.ratio} L bath · 1 kg cotton</strong><br>${r["Freshwater · L"]} L fresh · ${num(r["Bath heating input · kWh"], 4)} kWh<br>${r["Batch dye · g"]} g dye · ${num(cost(p))} MMK</div>`;
}
export function tanks(root, ratio = 10) {
  root.innerHTML = `<label>Alternative liquor ratio · <output></output><input type="range" min="10" max="15" value="${ratio}"></label><label>Dye basis<select><option>2 g/L</option><option>3% OWF</option></select></label><div aria-live="polite"></div>`;
  const slider = root.querySelector("input"),
    basis = root.querySelector("select");
  root.oninput = () => {
    const r = slider.valueAsNumber,
      { A, B, C } = example(r),
      p = basis.selectedIndex ? C : B;
    root.querySelector("output").textContent = r + " L/kg";
    root.querySelector("div").innerHTML =
      `<div class="duet">${vessel(A, "A · Reference")}${vessel(p, basis.selectedIndex ? "C · Fixed OWF" : "B · Fixed g/L")}</div><p>Calculated at 25 → 55 °C and 70% efficiency. Water and heating fall by ${num(100 * (1 - r / 15), 1)}%. Less room for circulation may affect wetting. The arrows show a hypothesis only.</p>`;
  };
  root.oninput();
}
