# Cotton Nexus V2.0 verification

## Calculation record

One kilogram of conventional dry cotton, one fully heated bath, no rinse water or treated return, 25 to 55 °C, 70% efficiency. Assume 1 kg/L, no vessel or fabric heating and no holding demand. Net discharge is unknown. The isolated example schedules rinsing time without charging water and has no dyeing hold. It is an arithmetic example, not an operating recipe.

| Quantity | A · reference | B · fixed concentration | C · fixed dye per kg |
|---|---:|---:|---:|
| Bath, L | 15 | 10 | 10 |
| Sensible heat, kJ | 1883.7 | 1255.8 | 1255.8 |
| Purchased heat, kWh | 0.7475 | 0.498333 | 0.498333 |
| Dye, g/L | 2 | 2 | 3 |
| Dye, g | 30 | 20 | 30 |
| Dye, % on weight of fibre | 3 | 2 | 3 |
| Batch cost, MMK | 3382.25 | 3304.8333 | 3354.8333 |
| Saleable kg | 0.95 | 0.95 | 0.95 |
| Unit cost, MMK/kg | 3560.2632 | 3478.7719 | 3531.4035 |
| Savings, MMK | — | 77.4167 | 27.4167 |
| Savings, % | — | 2.29 | 0.81 |

Multiply water mass by 4.186 kJ/kg·K and 30 K, then divide the sensible heat by 3600 and 0.70. Fixed charges are 2000 for cotton, 1000 for labour, 100 for equipment and 50 for overhead. Add 0.50 MMK/L, 100 MMK/kWh and 5 MMK/g of dye. Divide by saleable mass for unit cost. At unchanged volume and yield between B and C, 10 g extra dye accounts for the 50 MMK difference.

## Reproduction

Use Node 24, npm ci, npm run lint, npm test and npm run build. The numerical suite uses absolute tolerances for floating point identities. It covers recipe invariants, budget allocation, water closure, unknown discharge, payback, cycle planning, invalid inputs, sensitivity and zero denominators.

Follow README.md to run browser_check.py against a production build. It checks all 22 canonical routes, menu links, process stages, simulations, persistence, comparisons, exports, guided isolation, trade-offs and the brief download. The existing Pages workflow runs it against the deployed site.

Local review additionally checked page widths from 320 to 1920 px, scanned canonical routes with axe-core, rendered both A4 pages and decoded the QR code to https://hteteaindraykyaw296.github.io/Inle-Cotton-/overview/. The PDF is a snapshot of the published recipe. Recheck its numbers if defaults change.

Arithmetic and browser checks cannot determine wetting, dye uptake, finished shade, fastness, equipment feasibility, actual tariffs or environmental impact. These require independent evidence.
