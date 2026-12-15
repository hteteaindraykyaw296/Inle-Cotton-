import { paths, subjects } from "./diagrams.js";
export const names = {
  "": "Home",
  motivation: "Research Motivation",
  "case-study": "Myanmar Textile Industry and Inle Case Study",
  "material-science": "Material Chemistry",
  "process-engineering": "Interactive Process Engineering",
  overview: "60-Second Overview",
  "simulation/guided": "Guided Demonstration",
  simulation: "Computational Laboratory",
  "trade-offs": "Engineering Trade-Offs",
  findings: "Research Findings",
  evidence: "Parameter and Evidence Register",
  about: "About the Researcher",
  ...Object.fromEntries(paths.map((v, i) => [v, subjects[i][0]])),
  analysis: "Scenario Comparison and Sensitivity Analysis",
  economics: "Engineering Economics",
  validation: "Experimental Framework",
  roadmap: "Research and Development Roadmap",
  impact: "Sustainability and SDGs",
  references: "References and Technical Documentation",
};
export const aliases = {
  water: paths[0],
  thermal: paths[1],
  chemicals: paths[2],
  cost: paths[3],
};
export const routes = [
  ...Object.keys(names).filter(Boolean),
  ...Object.keys(aliases),
];
