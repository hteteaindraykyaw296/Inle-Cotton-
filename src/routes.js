import { paths, subjects } from "./diagrams.js";
export const names = {
  "": "Home",
  motivation: "Why Cotton Nexus Exists",
  "case-study": "Myanmar Textile Industry and Inle Case Study",
  "material-science": "Material Chemistry",
  "process-engineering": "Interactive Process Engineering",
  simulation: "Computational Laboratory",
  ...Object.fromEntries(paths.map((v, i) => [v, subjects[i][0]])),
  analysis: "Scenario Comparison and Sensitivity Analysis",
  economics: "Engineering Management",
  validation: "Experimental Framework",
  roadmap: "Research Development and Thammasat",
  impact: "Sustainability and Social Impact",
  references: "References and Technical Documentation",
};
export const aliases = {
  water: paths[0],
  thermal: paths[1],
  chemicals: paths[2],
  cost: paths[3],
};
export const routes = [...Object.keys(names).filter(Boolean), ...Object.keys(aliases)];
