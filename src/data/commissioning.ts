/**
 * Commissioning: one source for the words shared by the home page, the commissioning hub and its sub-pages.
 * Wording follows the commissioning white paper (boundaries B1–B6, gates G1–G4) and the service overview deck.
 * Rules: evidence names and test categories only, never acceptance values; no partner, product or price names.
 */
export const gateCols: [string, string][] = [['G1', 'Before shipment'], ['G2', 'Before fill'], ['G3', 'Before production'], ['G4', 'Before handover']];

/** Evidence index by boundary and gate, after the white paper's Appendix E. 'y' a record is expected, 'r' the responsible party's record is referenced, 'o' outside the core scope, 'p' as agreed for the project. */
export const matrix: [string, string, string[]][] = [
  ['B1', 'Facility water', ['r', 'y', 'y', 'y']],
  ['B2', 'Heat rejection and heat reuse', ['o', 'r', 'p', 'p']],
  ['B3', 'CDU and secondary loop', ['y', 'y', 'y', 'y']],
  ['B4', 'Rack manifold and QDs', ['y', 'y', 'y', 'y']],
  ['B5', 'Hoses and fittings', ['y', 'y', 'y', 'p']],
  ['B6', 'Cold plates', ['y', 'y', 'y', 'p']],
];
export const markText: Record<string, string> = { y: 'Record', r: 'Referenced from the responsible party', o: 'Outside core scope; the responsible party\'s records are cited', p: 'As agreed' };

export const gates = [
  { g: 'G1', t: 'Before shipment', q: 'Is the equipment ready to ship in the agreed condition?', items: ['Pressure test of every prefabricated assembly, with serials', 'Cleanliness release of wetted surfaces, verified by sample', 'Torque record for every threaded and flanged joint', 'Quick-disconnect register opened'] },
  { g: 'G2', t: 'Before fill', q: 'Is the wetted path ready for the operating fluid?', items: ['Segmented pressure test, zone by zone, with the pressure–time record', 'Flush to a stated end point, measured rather than observed', 'CDU readiness verified under the approved connection path', 'Operating-fluid product, lot and concentration basis confirmed before fill'] },
  { g: 'G3', t: 'Before production', q: 'Has this batch shown the capability its operating envelope requires?', items: ['For each batch, representative leak-detection points and the agreed isolation sequence verified by approved fault injection, triggered physically at least once under field conditions', 'After venting, flow measured and balanced at every rack; differential pressure and temperature recorded at the points the test plan specifies', 'Where the design includes standby or switchover, switchover and remaining capacity verified under the approved load, standby configuration and fault scenario', 'Leak, low-flow and high-temperature alarms reaching both the BMS and the actual duty endpoint, and acknowledged by on-duty staff'] },
  { g: 'G4', t: 'Before handover', q: 'Can operations take over with complete records and assigned responsibilities?', items: ['Turnover package indexed by boundary and gate', 'Operating baselines recorded at a stated load', 'Eligible open items documented and accepted in writing by the owner', 'Warranty boundary written per interface'] },
];

export const moments = [
  { n: 'New build', t: 'Before the purchase order', d: 'Specify the CDU guarantee points before ordering, so that site tests can verify the supplier\'s commitments. We bring the method and the acceptance criteria for the owner\'s engineer to approve, then take the work through the gates one by one.' },
  { n: 'Built by others', t: 'A system we did not supply', d: 'Bring us a loop somebody else built and we will tell you what it can prove: written criteria, a test plan, the tests and a turnover package.' },
  { n: 'Already in service', t: 'Records that have to be rebuilt', d: 'We start with a records audit and a fluid sample, and tell the owner which boundaries can be proven and which can only be described.' },
];

export const boundaries = [
  { b: 'B1', t: 'Facility water', s: 'Interface', d: 'Conditions recorded at the CDU: temperature, flow, pressure and fluid.' },
  { b: 'B2', t: 'Heat rejection', s: 'Outside', d: 'Commissioned by others. An interface only where the commissioning plan calls for it.' },
  { b: 'B3', t: 'CDU and secondary loop', s: 'Core scope', d: 'Row manifolds, branches, valves and the CDU connection.' },
  { b: 'B4', t: 'Rack manifold and quick disconnects', s: 'Interface', d: 'The rack hose inlet valve is a hard boundary.' },
  { b: 'B5', t: 'Hoses and fittings', s: 'Interface', d: 'OEM hoses are excluded from row-pipe flushing.' },
  { b: 'B6', t: 'Cold plates and chips', s: 'Interface', d: 'Inlet fluid quality and connection conditions.' },
];

/** Signed hold points between the gates. */
export const holds: [string, string, string][] = [
  ['H0', 'All', 'Methods, flushing plan and project parameters approved'],
  ['FAT', 'G1', 'Factory evidence reviewed per serial number'],
  ['H1', 'G2', 'Receipt, temporary equipment and source water, and pressure integrity'],
  ['H2', 'G2', 'Cleaning evidence, and passivation evidence where required'],
  ['H3', 'G2', 'Final flush and residuals accepted; re-release after preservation where applicable'],
  ['H3a', 'G2', 'CDU readiness verified before fill, under the approved connection path'],
  ['H4', 'G3', 'Fill accepted'],
  ['H4b', 'G3', 'IT batch connection checks and post-connection re-test accepted'],
  ['H5', 'G4', 'Functional verification and operating baseline recorded'],
];

export const prefillSteps = ['Pressure integrity', 'Coarse flush', 'Clean as needed', 'Passivate where required', 'Final flush', 'CDU readiness'];
export const prefillRules: [string, string][] = [
  ['No stagnation', 'Test water goes straight into circulation. Idle periods are time-limited and protected.'],
  ['Results, not time', 'Staged filtration, released on measured, repeatable results rather than hours or passes.'],
  ['Clean before glycol', 'Cleaning agents, biocides and treated water are removed and verified before the fluid goes in.'],
  ['Protect sensitive parts', 'OEM hoses, quick disconnects and cold plates are excluded from row-pipe flushing. Sensitive CDU components are isolated as the approved connection path requires. Any exception requires written OEM approval and an approved project procedure.'],
  ['Materials on record', 'A wetted-materials matrix with default red flags. An OEM\'s written prohibition always wins.'],
  ['One fluid, controlled', 'The same product end to end. Dilution from residual water is planned and measured.'],
];

export const satFunctional = ['Sequences of operation and CDU control loops', 'Leak, low-flow and high-temperature alarms reaching both the BMS and the actual duty endpoint, and acknowledged by on-duty staff', 'For each batch, representative leak-detection points and the agreed isolation sequence verified by approved fault injection, triggered physically at least once under field conditions', 'IT power-down path, timed end to end', 'Per-rack flow proven and balanced', 'CDU screen, BMS and IT readings cross-checked'];
export const satIntegrated = ['Stepped load to the approved test load', 'Loading and unloading steps tested separately, with the step records co-signed by cooling, electrical and IT', 'Where the design includes standby or switchover, switchover and remaining capacity verified under the approved load, standby configuration and fault scenario', 'Loss of facility water, as its own scenario', 'Cooling response to power transfer', 'Drills physically triggered and witnessed: a leak, a pump failure or low flow, and power loss and restoration'];

/** Who releases, witnesses and executes. Simplified; the project inspection and test plan names the individuals. */
export const roles: [string, string, string, string][] = [
  ['Method, criteria and test plans (H0)', 'Owner\'s engineer approves the criteria; the owner approves the plan', 'Commissioning authority (CxA), or as the test plan names', 'NextGenergy, design engineer'],
  ['Factory evidence (G1)', 'NextGenergy, where authorized in the test plan', 'Commissioning authority (CxA), or as the test plan names', 'CDU and module makers'],
  ['Pressure, cleaning, flushing (G2)', 'NextGenergy, where authorized; pressure-test records signed by the licensed executing party', 'Commissioning authority (CxA), or as the test plan names', 'Licensed trades, cleaning contractor'],
  ['Commissioning permit (G3)', 'Owner\'s authorized IT representative, electrical representative, rack integrator or OEM-authorized representative, and NextGenergy technical lead, as named in the test plan', 'As the test plan names', 'Electrical lead, integrator'],
  ['Functional and integrated tests (G3)', 'NextGenergy, where authorized', 'As named in the test plan; cooling, electrical and IT co-sign the step records', 'Licensed trades, CDU maker'],
  ['Handover (G4)', 'Owner accepts', 'Commissioning authority (CxA), or as the test plan names', 'NextGenergy'],
];

export const handover: [string, string][] = [
  ['Turnover package', 'Systems manual, signed releases, gate certificates, raw data, and the issue log with its corrective actions and re-tests.'],
  ['Measured operating baseline', 'Measured values with the test conditions and the as-built configuration. Where a calibrated model is handed over with it, its assumptions, applicable range and unresolved deviations are documented.'],
  ['Monitoring plan', 'Fluid chemistry, filters, flows and heat-exchanger approach, sampled by risk.'],
  ['Trained operators', 'Operators receive the applicable emergency response cards and take part in the required drills. The training and drill records go into the turnover package.'],
];

export const engage: [string, string, string][] = [
  ['A', 'Factory witness', 'Gate 1 at the manufacturer: review and witness of pressure, cleanliness, torque and connector records.'],
  ['B', 'Commissioning and site acceptance', 'Gates 2 to 4: we plan, coordinate and witness. Licensed trades execute.'],
  ['C', 'Test planning', 'Written test plans and acceptance criteria for the owner\'s engineer to approve.'],
  ['D', 'Records review', 'A gap review or a rebuilt turnover package for a system already in service.'],
  ['E', 'Pilot', 'A shadow test alongside your current commissioning, on one hall or one pod.'],
];

export const needs: [string, string][] = [
  ['Design data', 'P&IDs, design flows and pressures, and the wetted-materials list.'],
  ['OEM requirements', 'Servers, cold plates, CDU, quick disconnects and fluid, in writing.'],
  ['Purchase specification', 'CDU guarantee values and factory criteria, before the order.'],
  ['Named people', 'An IT test representative and an electrical lead for G3.'],
];
