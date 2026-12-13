# Cotton Nexus editorial typography

The shared declarations and fluid scale live in [fonts.css](src/fonts.css). [style.css](src/style.css) defines the common page layout. [research.css](src/research.css) applies page-specific rules for the hero, editorial passages, data tables, lab and process diagrams.

| Family | Use | Weights and fallback |
|---|---|---|
| Cormorant Garamond | Titles, mission, vision, quotations, italic second headline and *Engineering Beyond Craftsmanship* | Variable roman and italic 500–700, then Georgia and Times New Roman |
| Source Sans 3 | Prose, navigation, controls, captions, accessible labels, references and table descriptions | Variable 400–700, then Segoe UI and Arial |
| IBM Plex Mono | Results, technical symbols, units, identifiers and aligned financial figures | Regular 400, then system monospace |
| KaTeX | Inline and display equations with HTML and MathML output | Bundled KaTeX faces |
| Noto Sans Myanmar | Burmese passages marked with `lang="my"` | Regular 400, Myanmar Unicode ranges only |

Fontsource supplies the five local WOFF2 files for text. Each uses font-display swap. The Latin and Myanmar subsets load as needed. KaTeX supplies its own stylesheet and equation fonts. The build copies [font and library licences](public/licenses) to the site.

## Scale and composition

At the default root size the hero ranges from 38 to 46 px on phones and reaches 80 px on wide screens. Page titles span 34–56 px, sections 28–42 px and subsections 22–28 px. Body copy scales from 16 to 18 px with a line height of 1.68. Keep explanatory text in the prose face even when it sits beside a result.

The home page pairs the headline with a labelled plain-weave schematic. The case study and founder narrative use questions and pull quotations to frame the research. Process details pair equations with equipment diagrams. Laboratory controls stay in sans serif for scanning. The economics tables align amounts independently of descriptions.

The owner-supplied logo and palette are recorded in [README](README.md). Wikimedia Commons is an approved source. File access and independent credit, licence and subject verification remain pending. The schematic is illustrative and provides no evidence about any workshop.

## Verification

Run the commands in the README for model and browser checks. The editorial review used Chromium at 320, 375, 390, 768, 1130 and 1440 CSS pixels for key layouts. It checked family selection, page width, process equations and a temporary Burmese sample (မြန်မာ့ချည်ထည်). The review screenshots use 375 × 1060 and 1440 × 1060 viewports.
