# Cotton Nexus implementation audit

## Baseline before changes

Inspected the Vite entry, header and footer, route dispatch, page templates, process units, model, validation, state, chart and export code, equation and citation records, stylesheet, public and bundled assets, HTML and build scripts. The working tree began without a commit. The eight existing analytical tests passed. Earlier browser checks used the old single-segment URLs.

| Area | Initial status | Finding |
|---|---|---|
| Option A and palette | Implemented and tested | Original PNG in header, footer and icon. CSS tokens match the owner’s provisional palette. |
| Official motto and founder account | Missing | Motto only inside the artwork. No motivation page. |
| Hero, methodology and narrative | Implemented but incomplete | Botanical AI plate, old copy, no industrial questions or live examples. |
| Documentary media | Missing | No verified photographic library or credits. Three external film links with unreviewed evidence rows. |
| /motivation | Missing | No dispatch or title. |
| /simulation/water, /simulation/energy, /simulation/dye, /simulation/economics | Not functional | Route parsing discarded the second segment. Only /water, /thermal, /chemicals and /cost selected model inputs. |
| /simulation and /economics | Implemented but incomplete | One shared dashboard. Overview lacked a model index. |
| Navigation | Implemented but incomplete | Mobile toggle and two dropdowns, no breadcrumbs, sequence or related navigation. |
| /case-study and /material-science | Implemented but incomplete | Hypotheses and cellulose sites present. Fibre transport and documentary coverage missing. |
| /process-engineering | Implemented but incomplete | Selectable seven units with streams only in detail text. No model links or home process. |
| Water | Implemented but incomplete | Missing gross flow and unknown loss handling. |
| Heat, dosage, cost and batch capacity arithmetic | Implemented and tested | Verified against analytical examples. Dedicated learning and diagram views missing. |
| /analysis and model graphs | Implemented but incomplete | Nine sweeps, heatmap, two scenarios. No mass-water or matched dose sweeps. Percentage change only for water. |
| Export and local storage | Implemented and tested | CSV and text for saved or current inputs. Changes discarded on navigation unless explicitly saved. |
| /validation | Implemented but incomplete | Five study designs and blank sheets. No explicit wash fastness or water metering study. |
| /roadmap, /impact and /references | Implemented but incomplete | Text-only progression, broad competency links, no photo source register. |
| Performance, employment and optimization claims | Deferred pending scientific data | No experimental calibration, measured performance or socioeconomic evidence available. |


## Coverage after correction

The statuses below describe the computational prototype. A successful test is evidence of software behaviour only. The full acceptance criteria remain open for documentary media.

| Feature or route | Current status | Evidence and limits |
|---|---|---|
| Option A, motto, palette | Implemented and tested | Header, footer and icon use identical 1312 × 1199 PNG. Production SHA-256 matches README. Existing six CSS colours retained, with maroon for editorial details. |
| / and /motivation | Implemented but incomplete | Ten ordered sections, founder account, six objectives, linked engineering questions, live 1 kg sweeps and seven selectable units. Conceptual weave replaces the AI plate. Documentary photographs missing. |
| Photo library | Missing | Zero verified photos. public/documentary/manifest.json lists seven candidates and two collections, with unknown fields left null. It is a source register, not a library of licensed copies. |
| /case-study | Implemented but incomplete | Three external video links and evidence register with proposed questions. Source content, metadata and timestamps unverified. No footage reused. |
| /material-science | Implemented and tested | Cellulose sites and hydrogen bonding plus schematic surface adsorption and fibre diffusion. No predicted uptake. |
| /process-engineering | Implemented and tested | Seven unit selectors, directional streams, equations, unknowns, model links. Sequence conceptual. |
| /simulation | Implemented and tested | Index, integrated adjustable batch, balance bars, cycle planning, local scenarios, export and sensitivity views. |
| /simulation/water | Implemented and tested | Gross and net water, treated return, intensity, conditional net discharge. Select Specified to confirm all boundaries. Unknown losses suppress discharge in the diagram, metrics, comparison and exports. |
| /simulation/energy | Implemented and tested | Water, vessel and textile sensible energy, holding loss, conversion losses, power, electricity and LHV-based custom fuel. Excludes latent heat and drying energy. |
| /simulation/dye | Implemented and tested | g/L and % OWF, equivalents, additives, spending and matched single-basis sweeps. No exhaustion prediction. |
| /simulation/economics | Implemented and tested | Eight cost streams, yield, cost per saleable kg, payback for comparable output and positive savings. Estimates use hypothetical MMK. |
| /economics | Implemented and tested | Retained planning page. Sequential cycle and utilization, exposure to cost changes. Longest stage is a bottleneck candidate only. |
| /analysis | Implemented and tested | Two saved scenarios, signed differences and percentage changes, 12 one-variable plots, 36 heatmap cells, resource comparisons, price sensitivity, CSV and report. No percent reported against zero. |
| /validation | Implemented and tested | Seven proposed studies including inlet metering and wash fastness, separate controls, replicates, blank sheets, calibration and hold-out plan. |
| /roadmap | Implemented but incomplete | Staged research diagram and competency gaps provided. Programme relevance described without verified module names or endorsement. |
| /impact | Implemented and tested | Strategic SDGs 9 and 12, environmental SDG 6 and social aims 1, 5 and 8. No measured social outcomes claimed. |
| /references | Implemented but incomplete | Equations, assumptions, technical sources, and downloadable candidate media register. Final photo credits depend on source access. |
| Discoverability and continuity | Implemented and tested | All routes through five expandable groups and Home, breadcrumb and contextual navigation. Old /water, /thermal, /chemicals and /cost still work. Save both before changing routes to share settings. |
| Textile performance, treatment efficacy, process optimization and industrial or social outcomes | Deferred pending scientific data | Need measured local recipes, energy and material balances, properties, price records, and controlled textile trials. No synthetic validation results. |
| Advanced scheduling, equipment sizing, wastewater plant and vocational resources | Deferred pending scientific data | Future work beyond the sequential model. Requires equipment, effluent and local operational evidence. |

### Verification record

- npm run build and npm run lint passed. npm test passed 11 tests. Analytical baseline with no vessel, fabric or holding demand gives 15 L, 1883.7 kJ, 0.7475 kWh (0.748 rounded), 30 g dye and 3% OWF.
- Chromium tested direct entry and refresh for 16 canonical pages at widths 375, 390, 768 and 1440 px. No document-level horizontal overflow. Wide tables use local scrolling. Desktop axe-core scans reported zero violations on initial route states. This is not a complete manual accessibility certification.
- Browser interactions covered all five menus, the home slider, all seven process selectors in both views, model diagrams, chart controls, all 36 numeric fields including blank rejection, selectors, currency, stored A/B settings, updates and both downloads. External film playback and documentary photography could not be tested.
- The single-file preview was checked in Chromium with a simulated document URL through Home → Laboratory → Water and a mass edit. Browser file permissions may affect storage or downloads.
- The network proxy refused CONNECT with HTTP 403 for all nine supplied Commons pages, upload.wikimedia.org, three supplied youtu.be links and www.siit.tu.ac.th, including a separate retry. To finish source verification allow those hosts and the relevant YouTube and Thammasat destinations, or supply files and their original source records. Confirm fibre, creator, location, date, terms and permissible edits before publication. The Mg Myo Minn Aung credit and CC BY-SA 4.0 statement are owner-supplied leads only.

### Implementation files

New files include IMPLEMENTATION_AUDIT.md, browser_check.py, public/documentary/manifest.json, src/home.js, src/diagrams.js and src/research.css. Updated index.html, README.md, model.test.js and src/{main,pages,process,inputs,state,model,lab,charts,docs}.js. Formatting also touched src/brand.js. Original artwork, base styles and KaTeX definitions are preserved. No new runtime dependencies.
