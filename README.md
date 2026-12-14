# Cotton Nexus V2.0

Independent preliminary computational engineering prototype for conventional cotton processing. No physical validation or local industrial measurements.

Use Node 24 and npm. Run `npm ci`, then `npm run dev`. Check with `npm test`, `npm run lint` and `npm run build`. Production builds use /Inle-Cotton-/ and generate an index file for each route in src/routes.js. Serve dist at that path. For local production checks run `npx vite preview --base /Inle-Cotton-/` and visit http://localhost:4173/Inle-Cotton-/.

Open /simulation. Edit A, B and C. Valid edits save in cotton2. Legacy cotton1 pairs remain available for migration. The guided example at /simulation/guided/ is isolated. Export CSV for analysis or text for the equations and limits. Start at /analysis for parameter sweeps and /references for assumptions. All prices are hypothetical. Optional conversion affects only the displayed comparison.

Before publishing documentary or curriculum claims, verify primary sources and secure image permissions. The homepage uses a conceptual shuttle and yarn illustration while documentary sources await verification. No external media, telemetry or application backend is required.

## Brand recovery

The owner provided the approved 1312 × 1199 PNG in `cotton-nexus-logo.zip`. The original `cotton-nexus.png` is stored unchanged at `src/brand/cotton-nexus.png`. The header, footer and browser icon use a smaller WebP encoding. The footer links to the full artwork, including the “Engineering Beyond Craftsmanship” tagline.

SHA-256: `71d27c0115e3733711aeb4a1bc98e64a8219111263571d0546b266421207ab09`

The V2 palette in src/portfolio.css is independent of university branding.

| Role | Hex |
|---|---|
| Crimson | #861B32 |
| Gold | #D9A441 |
| Ivory | #FAF8F3 |
| Surface | #FFFFFF |
| Charcoal | #242424 |
| Grey | #535C64 |

Gold is reserved for accents or backgrounds with dark text. See the [typography guide](TYPOGRAPHY.md) for local fonts, responsive sizing and equation rendering.

## Research edition

See [verification](VERIFICATION.md) for the V2 test record and [the earlier audit](IMPLEMENTATION_AUDIT.md) for V1 context. The canonical module paths are /simulation/water, /simulation/energy, /simulation/dye and /simulation/economics. /economics retains the planning interface. /motivation describes the research origin.

For interaction checks, start the production preview with `npx vite preview --base /Inle-Cotton-/ --port 4173`. With Chromium and Python Playwright available, run `PREVIEW_URL=http://localhost:4173/Inle-Cotton- python browser_check.py` from the repository root. PREVIEW_URL overrides the default local base URL.
