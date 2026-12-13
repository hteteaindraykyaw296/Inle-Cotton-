import katex from "katex";
import "katex/dist/katex.min.css";
const formulas = [
  [
    "V=mR",
    "F=nV+V_{\\rm rinse}-V_{\\rm return}",
    "V_{\\rm discharge}=F-V_{\\rm retained}-V_{\\rm evaporated}",
  ],
  ["Q=n(4.186W+C_v+mc)\\Delta T", "H=Q+60ntP", "E=\\frac{H}{3600\\eta}"],
  ["D=CV\\quad\\text{or}\\quad D=10m\\times\\mathrm{OWF}", "m_{\\rm aux}=nVA"],
  ["B=\\sum_i q_i p_i+C_{\\rm allocated}", "C_{\\rm unit}=\\frac{B}{mY}"],
  [
    "t_{\\rm cycle}=t_{\\rm prep}+n(t_{\\rm ramp}+t_{\\rm hold})",
    "{}+t_{\\rm rinse}+t_{\\rm dry}+t_{\\rm handling}",
  ],
];
export const equations = formulas.map(
  (lines) =>
    '<div class="equation">' +
    lines
      .map((line) => katex.renderToString(line, { displayMode: true }))
      .join("") +
    "</div>",
);

export const inlineMath = (expression) =>
  katex.renderToString(expression, { displayMode: false });
