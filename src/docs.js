export const docs = [
  [
    "V = mR · F = nV + rinse − return · discharge = F − retention − evaporation",
    "F is net freshwater in L. Dry mass m (kg) times liquor ratio R (L/kg) gives one bath. Each of n fills uses the same volume. Return is a steady-state fraction of total fills plus rinse, conditional on suitable treatment. Never assume untreated effluent is reusable. Divide freshwater F by m for intensity. Discharge is withheld until you select Specified and confirm all three boundary inputs, including explicit zeros. Return is a hypothetical fraction of gross water even when loss data are unknown. [1]",
  ],
  [
    "Q = n(4.186W + Cᵥ + mc)ΔT · H = Q + 60ntP · E = H/(3600η)",
    "Q is sensible heat and H is total useful heat in kJ. ΔT is target minus initial temperature in K. Heated volume W in litres at 1 kg/L, constant water Cp in kJ/kg K. Vessel capacity Cᵥ and fabric Cp c default to zero. Same temperature rise per fill. Hold t in minutes at loss P kW. Divide sensible Q by total ramp seconds and fractional efficiency η for input kW. Input E in kWh gives fuel kg = 3.6E/LHV (MJ/kg). Set the price per selected unit and supply a verified fuel value. Excludes latent heat, drying, auxiliary loads and gradients. [1,2]",
  ],
  [
    "D = CV or 10m × OWF · auxiliary = nVA",
    "V is bath volume in L, m is dry cotton mass in kg and n counts baths. Auxiliary mass is in g. Per bath dye D in g from C g/L or numeric percent on dry fabric. Divide D by V or 10m for equivalents. Fixed concentration scales with bath size. Fixed OWF holds dye mass constant at fixed cotton mass. Auxiliary A is g/L. Multiply repeated charges by n, then convert g to kg for pricing. Dosage cannot predict uptake, exhaustion, shade or fastness. Future adsorption and diffusion models require measured calibration. [1,3]",
  ],
  [
    "Batch = Σ(quantity × price) + allocations · unit = batch/(m × yield fraction)",
    "B is batch cost, q and p are billed quantities and prices, and Y is fractional yield. Convert L to m³ for water, charge labour on independently estimated processing hours, then add allocated equipment and maintenance with overhead. Calculations use MMK. Simple payback in years = upgrade capital / (positive batch savings × annual batches), for equal saleable mass. No discounting, treatment cost model or quality adjustment. [1]",
  ],
  [
    "Cycle = preparation + n(ramp + hold) + rinse + dry + handling",
    "Sequential minutes without overlap. Floor shift minutes divided by cycle for full runs. Multiply runs by saleable mass for capacity. Utilization divides scheduled busy minutes by shift minutes. Labour hours are independent. No downtime or upstream constraints. [1]",
  ],
];
export const status =
  "Mathematically Calculated · Illustrative Assumption · Experimental Validation Pending. All prices and operating inputs are hypothetical. No measured local performance.";
export const sources = `<h2>Scientific reading</h2>
<p>[1] Felder, Rousseau & Bullard, <i>Elementary Principles of Chemical Processes</i>, 4th ed. Conservation balances and dimensional analysis. Cost and cycle formulas are project bookkeeping assumptions.</p>
<p>[2] <a href="https://webbook.nist.gov/cgi/cbook.cgi?ID=C7732185&Mask=2">NIST Chemistry WebBook · water</a>. Liquid heat capacity varies with temperature. The simulator uses a rounded engineering constant.</p>
<p>[3] Broadbent, <i>Basic Principles of Textile Coloration</i> (2001). Fibre interactions and dye application. See also Klemm et al., <a href="https://doi.org/10.1002/anie.200460587">Cellulose: Fascinating Biopolymer and Sustainable Raw Material</a> (2005).</p>
<h2>Media register</h2><p>All engineering diagrams are original conceptual schematics. No documentary photographs are published. Photographer, source and licence records await permission-cleared assets. See the <a href="${import.meta.env.BASE_URL}case-study/">documentary register</a>.</p>`;
