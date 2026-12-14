import "./fonts.css";
import "./style.css";
import "./research.css";
import { createIcons, ChevronDown, Menu, FlaskConical } from "lucide";
import { displayBrand } from "./brand";
import { pages } from "./pages";
import { processView } from "./process";
import { lab } from "./lab";
import { paths, chemistry } from "./diagrams";
import { home, story, modulesMenu, roadmap } from "./home";
import { names, aliases } from "./routes";
import { research, films, goals } from "./research";
import { brief, start } from "./figures";
import "./portfolio.css";
const groups = {
  Research: [
    "motivation",
    "case-study",
    "material-science",
    "process-engineering",
    "trade-offs",
  ],
  Findings: ["findings", "analysis", "economics", "validation", "impact"],
  Laboratory: [...paths],
  Documentation: ["evidence", "references", "roadmap"],
};
const pathname = document.documentElement.hasAttribute("data-preview")
  ? new URLSearchParams(location.search).get("page") || ""
  : location.pathname
      .slice(import.meta.env.BASE_URL.length)
      .replace(/index\.html$/, "");
const requested = pathname.replace(/^\/+|\/+$/g, "");
const route = Object.hasOwn(aliases, requested)
  ? aliases[requested]
  : requested;
const order = Object.keys(names);
const title = order.includes(route) ? names[route] : "Page unavailable";
const link = (path, label = names[path]) =>
  `<a href="${import.meta.env.BASE_URL}${path ? path + "/" : ""}" ${route === path ? 'aria-current="page"' : ""}>${label}</a>`;
const short = {
  motivation: "Why Cotton Nexus?",

  analysis: "Scenario comparison",
  "case-study": "Industrial case study",
  "process-engineering": "Process engineering",
  roadmap: "Research roadmap",
  impact: "Sustainability and impact",
};
const current = Object.keys(groups).find((k) => groups[k].includes(route));
document.title = title + " · Cotton Nexus";
document.querySelector("header").innerHTML =
  `<div class="wrap top"><a class="site-name" href="${import.meta.env.BASE_URL}">COTTON NEXUS</a><button id="menu" aria-label="Navigation" aria-controls="primary" aria-expanded="false"><i data-lucide="menu"></i></button><nav id="primary" aria-label="Main">${link("overview", "60-Second Overview")}${Object.entries(
    groups,
  )
    .map(
      ([name, items]) =>
        `<details class="${current === name ? "active" : ""}"><summary>${name}<i data-lucide="chevron-down"></i></summary><div>${items.map((k) => link(k, short[k] || names[k])).join("")}</div></details>`,
    )
    .join(
      "",
    )}${link("about", "About")}${link("simulation/guided", "Start Demo")}</nav>${link("simulation", '<i data-lucide="flask-conical"></i> Open Lab')}</div>`;
displayBrand();
document
  .querySelector("footer")
  .insertAdjacentHTML("beforeend", "<br>" + brief);

if (!route)
  document.querySelector(".site-name").setAttribute("aria-current", "page");
const nav = document.querySelector("nav"),
  toggle = document.querySelector("#menu");
toggle.onclick = () =>
  toggle.setAttribute("aria-expanded", nav.classList.toggle("open"));
function close(target) {
  nav.querySelectorAll("details").forEach((d) => {
    if (!d.contains(target)) d.open = false;
  });
}
document.onclick = (e) => {
  close(e.target);
  if (!e.target.closest("header") && nav.classList.contains("open"))
    toggle.click();
};
document.onkeydown = (e) => {
  if (e.key === "Escape") {
    nav.querySelector("details[open] summary")?.focus();
    close(null);
    if (nav.classList.contains("open")) {
      toggle.click();
      toggle.focus();
    }
  }
};
const root = document.querySelector("main");
root.dataset.page = route;
if (!route) home(root);
else {
  root.className = "wrap inner";
  const idx = order.indexOf(route),
    model = paths.indexOf(route);
  root.innerHTML = `<div class="crumb" aria-label="Breadcrumb">${link("")} / ${model >= 0 ? link("simulation") : current || "Research"} / ${title}</div><h1>${title}</h1>`;
  if (
    [
      "overview",
      "about",
      "simulation/guided",
      "trade-offs",
      "findings",
      "evidence",
    ].includes(route)
  )
    research(root, route);
  else if (route === "process-engineering") processView(root);
  else if (
    model >= 0 ||
    ["simulation", "analysis", "economics"].includes(route)
  ) {
    if (route === "simulation")
      root.innerHTML +=
        start +
        "<p>Edit the batch below or choose a module. Valid edits save locally.</p>" +
        modulesMenu();
    lab(
      root,
      route === "economics" ? 4 : Math.max(0, model),
      route === "analysis" || route === "economics",
      model,
    );
  } else
    root.innerHTML +=
      route === "motivation"
        ? story
        : (route === "roadmap" ? roadmap : "") +
          (pages[route] || link("")) +
          (route === "material-science" ? chemistry : "");
  if (route === "references") films(root);
  if (route === "impact") root.insertAdjacentHTML("beforeend", goals);
  const related =
    {
      motivation: "case-study",
      "case-study": "process-engineering",
      "material-science": paths[2],
      "process-engineering": "simulation",
      validation: "analysis",
      roadmap: "validation",
      impact: "case-study",
      references: "simulation",
      analysis: "economics",
      economics: paths[3],
      simulation: "analysis",
    }[route] || "analysis";
  root.insertAdjacentHTML(
    "beforeend",
    `<div class="trail">${link(order[idx - 1] || "", "← Previous · " + names[order[idx - 1] || ""])}${link(related, "Related · " + names[related])}${link(order[idx + 1] || "", "Next · " + names[order[idx + 1] || ""] + " →")}</div>`,
  );
}
if (location.hash)
  requestAnimationFrame(() =>
    document.getElementById(location.hash.slice(1))?.scrollIntoView(),
  );
createIcons({ icons: { ChevronDown, Menu, FlaskConical } });
