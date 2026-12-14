import { calculate } from "./model";
import { fields } from "./inputs";
import { num } from "./study";
export function uncertainty(root, p) {
  const keys = [
    "eff",
    "water",
    "price",
    "dyePrice",
    "yieldPct",
    "hold",
    "loss",
  ];
  root.innerHTML = `<h2>Uncertainty · Unit cost intervals</h2><p>Change one input at a time around the selected scenario. These illustrative bounds are user choices, not confidence intervals. Holding loss affects cost only with a positive hold. Paid hours are independent of cycle time.</p><div class="ranges">${keys.map((k) => `<fieldset><legend>${fields[k][0]}</legend>${[0.8, 1, 1.2].map((f, i) => `<label>${["Low", "Central", "High"][i]}<input type="number" step="any" value="${Math.min(["eff", "yieldPct"].includes(k) ? 100 : 1e9, Number((p[k] * f || (i === 2 ? 1 : 0)).toPrecision(7)))}"></label>`).join("")}</fieldset>`).join("")}</div><div aria-live="polite"></div>`;
  root.oninput = () => {
    const output = root.lastElementChild;
    try {
      const values = [...root.querySelectorAll("fieldset")].map((f) =>
        [...f.querySelectorAll("input")].map((el) => el.valueAsNumber),
      );
      const centre = {
        ...p,
        ...Object.fromEntries(keys.map((k, i) => [k, values[i][1]])),
      };
      const data = keys.map((k, i) => {
        const [a, b, c] = values[i];
        if (!(a <= b && b <= c))
          throw Error(
            "Enter ordered low, central and high values for " + fields[k][0],
          );
        return values[i].map(
          (v) => calculate({ ...centre, [k]: v })[3]["Unit · MMK/kg"],
        );
      });
      const min = Math.min(...data.flat()),
        max = Math.max(...data.flat()),
        pos = (v) => (100 * (v - min)) / (max - min || 1);
      output.innerHTML =
        `<p>Unit cost · ${num(min)} to ${num(max)} MMK/kg. Wider spans indicate stronger cost sensitivity over your chosen ranges.</p>` +
        data
          .map((row) => ({ row, i: data.indexOf(row) }))
          .sort(
            (a, b) =>
              Math.abs(b.row[2] - b.row[0]) - Math.abs(a.row[2] - a.row[0]),
          )
          .map(
            ({ row, i }) =>
              `<div>${fields[keys[i]][0]} · ${row.map((v) => num(v)).join(" / ")} MMK/kg<div class="scale"><i style="margin-left:${pos(Math.min(...row))}%;width:${pos(Math.max(...row)) - pos(Math.min(...row))}%"></i></div></div>`,
          )
          .join("");
    } catch (e) {
      output.textContent = e.message;
    }
  };
  root.oninput();
}
