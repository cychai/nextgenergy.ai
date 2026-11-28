/**
 * GEO content: definition blocks and FAQ items, keyed by page path.
 * Rules (from the GEO framework, section 1): a definition starts with the term itself, contains one number or
 * range, avoids "we", and means the same thing as its Chinese twin on tsingchain.ai. An answer gives the
 * conclusion in 2–3 sentences; every number carries its condition.
 */
import type { Definition, FaqItem } from '@/lib/ld';

export const definitions: Record<string, Definition> = {
  '/approach/thermal-path': {
    term: 'The whole thermal path',
    alt: ['thermal path', '整条热通路'],
    text: 'The whole thermal path is the route heat takes in a liquid-cooled data centre, drawn as six boundaries numbered from the facility inward: B1 facility water interface, B2 heat rejection and reuse, B3 CDU and secondary loop, B4 rack manifold and quick disconnects, B5 hoses and fittings, B6 cold plate and chip. Each boundary has a maker, a test, an acceptance criterion and a record owner.',
  },
  '/approach/return-water': {
    term: 'Return-water grade',
    alt: ['回水品位'],
    text: 'Return-water grade is the temperature at which a liquid-cooling loop hands its heat over at the data-centre boundary. Before load profile, distance or price, it decides which off-takers can use the heat without a heat pump: greenhouses and low-temperature district heating typically need 45 °C or more; pools and heat-pump sources can take less.',
  },
  '/approach/three-clocks': {
    term: 'The three clocks',
    alt: ['three clocks of liquid-cooling leaks', '三个时钟'],
    text: 'The three clocks are the three timelines on which a liquid-cooling leak is created: manufacturing (a defect that leaves the factory), commissioning (a joint disturbed or left untested during installation) and service life (hoses, elastomers and fluid chemistry that age out). Each clock has a different owner and leaves different evidence, so a leak sensor reports where liquid arrived, not who created the risk.',
  },
  '/evidence/leak-points': {
    term: 'The ten leak points',
    alt: ['ten leak points', '十大漏点'],
    text: 'The ten leak points are the ten places a liquid-cooling loop can leak, listed in the order the coolant travels from chip to facility: cold-plate joints, quick disconnects, hose crimps, manifold branches, elastomeric seals, threaded and compression fittings, CDU internal boundaries, field welds, balancing and isolation valves, and fill, drain, vent and sample ports. For each, a turnover package should say whether it was tested, against which criterion, and where the record is.',
  },
  '/evidence/turnover': {
    term: 'The turnover package',
    alt: ['turnover package', '交付资料包'],
    text: 'The turnover package is the set of records handed over with a liquid-cooling system at commissioning, indexed by six boundaries and four release gates. In its minimum form it answers three questions for each of the ten leak points, thirty answers in all: was the point tested, against what acceptance criterion, and where is the record. It also carries the metering boundary drawing, fluid chemistry at fill, flow balance per branch and the CDU approach at a stated load.',
  },
  '/evidence/commissioning': {
    term: 'Commissioning and acceptance criteria',
    alt: ['liquid-cooling commissioning', '调试与验收准则'],
    text: 'Commissioning and acceptance criteria are the tests and pass/fail thresholds agreed in writing before a liquid-cooling system is built, then checked at four gates: factory release, before the loop is filled, before production, and before handover. A criterion agreed after the test only describes what happened; one agreed before the work is a specification.',
  },
};

export const faqs: Record<string, FaqItem[]> = {
  '/evidence/canada-principles': [
    { q: 'What do Canada\'s Responsible Data Centre Development Principles require on water and heat?', a: 'Principle 3 asks projects to prioritize closed-loop or high-efficiency water technologies, waste heat recovery and low-emission energy, and to measure and report water use and environmental impacts to recognized standards. Principle 4 asks for independently verifiable information on local impacts, including power and water use. The principles are voluntary; 23 companies signed on 3 September 2026.', href: '/evidence/turnover', label: 'What our turnover package records' },
    { q: 'How can a municipality verify a data centre\'s water and heat claims?', a: 'Ask for measured values at a stated boundary, not design values: annual water withdrawn and consumed, WUE in litres per kWh of IT, heat delivered in MWh to a named receiver, and PUE over the year, each signed by a party independent of the proponent. Write the list into the development agreement so every proponent answers the same questions.', href: '/evidence/commissioning', label: 'Who signs, and when' },
    { q: 'Does closed-loop cooling mean a data centre uses no water?', a: 'No. Closed loops still take make-up water for leaks, sampling and fluid replacement, and some designs add evaporative assist on the hottest days. Ask for make-up volume, peak-day withdrawal and the days per year any evaporative assist runs, and ask for the electricity that dry cooling uses instead of water.', href: '/approach/return-water', label: 'Why the loop temperature matters' },
  ],
  '/commissioning': [
    { q: 'What is liquid-cooling commissioning?', a: 'It is the work of proving, before production, that a liquid-cooled hall can carry its load, ride through a fault and be taken over by an operator. The thermal path is divided into six boundaries and the work passes four release gates: before shipment, before fill, before production and before handover. The criteria for each gate are approved before the work, and each gate closes with a signed record.', href: '/commissioning/scope#gates', label: 'The four release gates' },
    { q: 'When should a liquid-cooling commissioning specialist be engaged?', a: 'Before the purchase order. The CDU guarantee points, tolerances and test method belong in the purchase specification before ordering, so that site tests can verify the supplier\'s commitments. A specialist can also be engaged later, for a single gate, for a system built by others, or to rebuild the records of a system already in service.', href: '/commissioning#engage', label: 'Ways to engage' },
    { q: 'Is powering on the servers the same as being released for production?', a: 'No. Load equipment and IT are energized for testing under a controlled commissioning permit that names the batch, the load limit, the protections in force and the abort criteria. Testing under permit is not production. The owner authorizes production only after the third gate, when the functional and integrated tests are closed, the permit is closed and the production configuration is restored.', href: '/commissioning/site-acceptance', label: 'Site acceptance under load' },
    { q: 'Who signs off liquid-cooling commissioning?', a: 'The owner\'s engineer approves the acceptance criteria. The owner approves the plan, authorizes production and accepts the handover. The project inspection and test plan names who signs and who witnesses. Where it authorizes it, the commissioning specialist issues the technical release against the approved criteria. The commissioning authority witnesses the tests and releases assigned to it in the plan. Regulated work, meaning pressure testing, electrical work and professional engineering, is done and signed by licensed parties.', href: '/commissioning/scope#roles', label: 'Who signs at each gate' },
    { q: 'Can a liquid-cooling system be commissioned by someone who did not supply it?', a: 'Yes, and a multi-vendor site is the one that most needs it. Each supplier can prove its own segment, and the interfaces between them often remain untested unless responsibility for each one is assigned. The work starts from written criteria and a test plan, or, for a loop already in service, from a records audit and a fluid sample.', href: '/commissioning/scope', label: 'Scope: six boundaries' },
  ],
  '/approach/return-water': [
    { q: 'Who can buy data-centre waste heat, and what temperature do they need?', a: 'Buyers are sorted by the supply temperature they need, not by how much heat you have. Greenhouses and fourth-generation district heating typically need 45 °C or more (4GDH is defined around 50–60 °C supply, up to 70 °C in winter); swimming pools, aquaculture and heat-pump sources can take less. A cold-plate loop returning around 55 °C at rated IT load can serve the lower end of that window directly, once the export heat-exchanger approach is subtracted and if the network runs at fourth-generation temperatures; warmer networks and the winter end of the range need a heat pump for the last few kelvin. A 30 °C loop needs a heat pump for almost all of them.', href: '/tools/return-water', label: 'Check your own return temperature' },
    { q: 'Why can heat recovery make PUE worse?', a: 'PUE counts the export pump and heat exchanger as facility energy but gives no credit for the heat delivered, so a site that starts selling heat can see its PUE rise while its total energy system improves. Report the Energy Reuse Factor (ERF, ISO/IEC 30134-6) next to PUE and state the metering boundary for both.', href: '/evidence/standards', label: 'Which metrics and standards apply' },
    { q: 'What does a 45 °C inlet liquid-cooled data centre mean?', a: 'It means the coolant entering the servers may be as warm as 45 °C, so the facility can reject heat with dry coolers in most climates for most of the year and the loop returns water warm enough to sell. The figure is the OEM\'s stated inlet limit at rated load; the return temperature is higher by the loop\'s temperature rise across the servers, which the OEM states for its rated flow.', href: '/insights/45c-inlet-water-another-milestone', label: 'Read the 45 °C article' },
  ],
  '/approach/thermal-path': [
    { q: 'How do you choose between cold-plate and immersion liquid cooling?', a: 'Start from the chip\'s stated inlet limit and the return-water grade you want to sell, then from the serviceability the operator can live with. Cold plates keep servers air-serviceable and return roughly 45–60 °C under OEM inlet limits; single-phase immersion removes the fan and hose-crimp leak points but changes every service procedure; two-phase can return above 60 °C but ties the site to the fluid\'s saturation temperature. The choice is a system decision across all six boundaries, not a rack-level one.', href: '/solutions', label: 'Solutions by deployment type' },
    { q: 'Where is reused heat measured?', a: 'At the data-centre boundary where the heat is handed off for use outside, not at the chip and not from the IT load. Commission Delegated Regulation (EU) 2024/1364 requires this for EU data centres with at least 500 kW installed IT demand; outside the EU it is still the only boundary a heat buyer will pay against.', href: '/approach/return-water', label: 'Return-water grade' },
    { q: 'Who is responsible for each boundary of a liquid-cooling system?', a: 'Each of the six boundaries is usually made by a different party: the facility mechanical contractor, the heat-rejection or heat-buyer side, the CDU maker, the rack integrator and quick-disconnect supplier, the hose assembler, and the cold-plate maker or server OEM. Responsibility stops at each vendor\'s flange unless the contract names one party for the whole path and one turnover package for all ten leak points.', href: '/evidence/turnover', label: 'The turnover package' },
  ],
  '/approach/three-clocks': [
    { q: 'How is liquid-cooling leak risk classified, and who is responsible?', a: 'By the clock on which the risk was created. Manufacturing leaks (a void in a braze, a crimp out of tolerance) belong to the factory and its acceptance-test records; commissioning leaks (a quick disconnect disturbed during install, a weld never passivated) belong to the integrator and commissioning authority; service-life leaks (aged hoses, hardened elastomers, depleted inhibitor) belong to the operator and its trend data.', href: '/evidence/leak-points', label: 'Ten leak points' },
    { q: 'What does a leak sensor actually tell you?', a: 'That liquid has arrived at the sensor. It cannot tell you which of the three clocks created the risk, so the evidence for that has to exist before the leak: factory test records traceable to serial numbers, a connection log for every joint disturbed on site, and fluid-quality trends in service.', href: '/evidence/commissioning', label: 'Commissioning and acceptance criteria' },
    { q: 'What evidence should exist for each clock?', a: 'Clock one: factory leak-test records per serial, crimp process parameters and material certificates. Clock two: a connection log for every joint made or disturbed, flush and passivation records, and a pressure test of the assembled loop. Clock three: fluid-chemistry trends, performance trends against commissioning baselines, and a service log per boundary.', href: '/evidence/turnover', label: 'What the turnover package contains' },
  ],
  '/evidence/leak-points': [
    { q: 'What records should a liquid-cooled room hand over at turnover?', a: 'At minimum, an answer to three questions for each of the ten leak points: was it tested, against what acceptance criterion, and where is the record. Add IT and facility sub-metering, supply and return temperature and flow per loop, the CDU approach at a stated load, and the isolation-procedure test record.', href: '/evidence/turnover', label: 'The turnover package' },
    { q: 'Are the ten leak points a ranking?', a: 'No. They are listed in the order the coolant travels from chip to facility, so a commissioning team can walk the path and score each one. Which point matters most on a given site depends on how often it is disturbed: quick disconnects and manifold branches are touched at every server swap, field welds usually only once.', href: '/tools/leak-checklist', label: 'Score your last project' },
    { q: 'Which leak point is disturbed most often?', a: 'Quick disconnects, because they are the highest-count removable joint in the rack and are separated every time a server is replaced. A disconnected quick disconnect is not automatically a sealed one, so each mate and de-mate after fill belongs in the connection log.', href: '/approach/three-clocks', label: 'Why commissioning is its own clock' },
  ],
  '/evidence/turnover': [
    { q: 'What should a liquid-cooling turnover package contain?', a: 'For each of the ten leak points: the test that was done, the acceptance criterion it was judged against, and where the record lives. Plus the single-line diagram with the metering boundary signed, fluid chemistry at fill, flow balance per branch, the CDU approach at a stated load, and the connection log closed out for every disturbance since fill.', href: '/tools/leak-checklist', label: 'Self-check your package' },
    { q: 'How is a turnover package scored?', a: 'Three questions for each of ten leak points gives a maximum of 30 points. Count only what could be handed to an auditor today, not what is believed to have been done. A leak point that was tested but has no retrievable record scores one, not three.', href: '/tools/leak-checklist', label: 'Turnover self-check tool' },
    { q: 'What if a boundary was tested but the record is missing?', a: 'A missing required record is logged as an open item and cannot support a pass. It is resolved before the applicable first, second or third gate. At the fourth gate, only documented items eligible for deferral may remain open, with the owner\'s written acceptance. Items involving safety, regulatory or OEM compliance, impaired safeguards or unfinished core tests must be resolved.', href: '/evidence/commissioning', label: 'How the acceptance criteria are written' },
  ],
  '/evidence/commissioning': [
    { q: 'When is a liquid-cooled hall ready to carry an AI training run?', a: 'A batch is ready for production when its third-gate criteria, agreed before the work, have been tested and passed and the owner authorizes operation within the approved envelope. Handover is a separate, fourth decision. Powered-on and walked-through is not the same as AI-ready; the difference is a set of numbers in the contract and the records that show they were met.', href: '/commissioning', label: 'Commissioning as a service' },
    { q: 'What are the four commissioning gates for liquid cooling?', a: 'Gate 1, before release from the factory: pressure and leak tests per skid and CDU, cleanliness class verified by sample, material certificates against the named fluid. Gate 2, before fill: weld map complete, flushing confirmed against the approved cleanliness criterion, with any required passivation verified separately, all ports capped and logged. Gate 3, before production: fluid accepted after fill, flow balance per branch, alarms, isolation and switchover tested under load. Gate 4, before handover: baselines recorded at a stated load and the turnover package assembled.', href: '/evidence/turnover', label: 'The turnover package the gates produce' },
    { q: 'Who sets the acceptance criteria, and when?', a: 'They are brought to the project before the work, drawn from OCP, ASHRAE and the equipment makers\' written requirements, and approved by the owner\'s engineer. Factory criteria go into the purchase specification. A criterion agreed after a test only describes what happened; one agreed before is a specification that a supplier can be held to.', href: '/approach/thermal-path', label: 'The whole thermal path' },
  ],
  '/evidence/standards': [
    { q: 'Which standards apply to liquid-cooling heat reuse and metering?', a: 'The Energy Reuse Factor (ERF) in ISO/IEC 30134-6 and EN 50600-4-6, the Energy Reuse Effectiveness (ERE) from The Green Grid, and the metering-boundary requirement in Commission Delegated Regulation (EU) 2024/1364 for EU data centres with at least 500 kW installed IT demand. For the thermal environment itself, ASHRAE\'s W-classes give the facility-water temperature envelopes.', href: '/approach/return-water', label: 'Return-water grade' },
    { q: 'Is there an open specification for liquid-cooling commissioning evidence?', a: 'Not in the public documents we have read. The Open Compute Project\'s Cooling Environments workstream publishes drafts on rack, CDU and facility interfaces and white papers on liquid-cooling integration, and has received Google\'s Project Deschutes CDU specification (v1.0 released February 2026), but none of the public documents we have read fully specifies what a turnover package must contain. The record structure this site uses, three questions for each of ten leak points, supplements them; applicable standards, OEM documents and the project\'s acceptance criteria govern.', href: '/evidence/turnover', label: 'The turnover package' },
  ],
  '/tools/return-water': [
    { q: 'What supply temperature does each kind of heat buyer need?', a: 'Fourth-generation district heating typically wants 45–70 °C supply and legacy networks 70–95 °C; greenhouses 35–60 °C depending on the emitter; aquaculture, pools and low-temperature building heating a 30–55 °C source; a heat pump can use almost any grade above 10 °C. The tool compares the temperature you can deliver after the heat exchanger with each buyer\'s window.', href: '/approach/return-water', label: 'Why return-water grade comes first' },
    { q: 'Does the tool account for the heat-exchanger approach?', a: 'Yes. You enter the approach across the export heat exchanger, and the tool subtracts it from your return temperature before comparing with each buyer\'s supply window. A 55 °C return with a 5 K approach delivers 50 °C, which is why a few kelvin of approach can move a buyer from direct to heat-pump lift.' },
    { q: 'If the temperature matches, will a heat buyer sign?', a: 'Not on temperature alone. Temperature is the first screen; whether a contract closes depends on load profile and seasonality, distance and pumping cost, availability and back-up, and the commercial terms. The tool tells you which buyers are physically possible so those conversations start with the right ones.', href: '/solutions/heat-reuse', label: 'Heat-reuse solutions' },
  ],
  '/tools/approach-temp': [
    { q: 'How much does CDU approach temperature affect free-cooling hours?', a: 'Every kelvin of approach across the CDU, and every kelvin across the dry cooler, lowers the outdoor temperature at which the site can free-cool by about one kelvin. How many hours that costs depends on the local climate curve, which is why the tool shows the change against a stated climate profile rather than a single number.', href: '/approach/thermal-path', label: 'Where the CDU sits on the thermal path' },
    { q: 'What CDU approach temperature is the industry benchmark?', a: 'Published targets cluster at 3–4 K. Google\'s Project Deschutes CDU specification lists 3 K at a 2,000 kW thermal load with 500 gpm on both loops; KAORI cites 4 K or less as a common design target for the heat exchanger and AVC states its CDUs are designed to 4 K, both manufacturer statements (OCP APAC Summit 2026 presentations). Compare a quoted approach only when the load fraction, both flows and the fluid are stated, then enter it in the tool to see what it costs in free-cooling hours.', href: '/platform/cdu', label: 'How we specify the CDU' },
    { q: 'What are the ASHRAE W-classes?', a: 'ASHRAE liquid-cooling classes for IT equipment, W17, W27, W32, W40, W45 and W+, named for the maximum facility-water supply temperature in °C the equipment is declared for. A class is an operating envelope the equipment tolerates, not a set-point to run at.' },
    { q: 'Why does the tool call its climate data illustrative?', a: 'Because it uses a normalised 8,760-hour temperature distribution for each climate type, not a measured file for your site. Use it to see the direction and rough size of the effect, then rerun the calculation with a TMY file for the actual location before sizing equipment.' },
  ],
  '/tools/leak-checklist': [
    { q: 'Where does my score go?', a: 'Nowhere outside your browser. Your ticks are saved in this browser\'s local storage so they survive a reload; nothing is sent to NextGenergy or anyone else. Use Reset to clear them. They do not sync across devices. Export CSV saves a file to your own computer only.' },
    { q: 'What counts as a record?', a: 'Something you could hand to an auditor today: a test sheet with a date, a technician and a result, a factory certificate indexed to a serial number, a connection log entry. A verbal assurance or a line in a schedule saying the test was planned does not count.', href: '/evidence/turnover', label: 'The turnover package, boundary by boundary' },
  ],
};

/** Core pages listed in /llms.txt, grouped by section, each with a one-line summary. */
export const corePages: { section: string; pages: [string, string, string][] }[] = [
  { section: 'Approach', pages: [
    ['/approach/thermal-path', 'The whole thermal path', 'Six boundaries from facility water interface to chip, who makes each and the question its record must answer.'],
    ['/approach/return-water', 'Return-water grade', 'Why the temperature a loop returns at, not PUE, decides whether waste heat has a buyer.'],
    ['/approach/three-clocks', 'Three clocks', 'Leak risk as three failures on three timelines: manufacturing, commissioning, service life.'],
  ] },
  { section: 'Evidence', pages: [
    ['/evidence/leak-points', 'Ten leak points', 'The ten places a loop can leak, in coolant order, with the record each should have.'],
    ['/evidence/turnover', 'The turnover package', 'Three questions for each of ten leak points: tested, against what, where is the record.'],
    ['/evidence/commissioning', 'Commissioning and acceptance criteria', 'Four gates from factory release to handover, with criteria written before the work.'],
    ['/resources/commissioning-white-paper', 'White paper: Liquid Cooling Commissioning and Site Acceptance', 'Method paper for single-phase cold-plate systems: six functional boundaries (B1–B6), four release gates (G1–G4), a controlled commissioning permit, four kinds of determination and the limits of simulation; free PDF after registration.'],
    ['/evidence/standards', 'Standards we follow', 'ERF, ERE, EU 2024/1364, ASHRAE W-classes and OCP drafts, and what is asked of them.'],
    ['/evidence/canada-principles', 'The numbers Canada\'s principles ask for', 'Principles 3 and 4 ask developers for measured, verifiable water, heat and power figures; what the supplier measures, where, and who signs.'],
  ] },
  { section: 'Tools', pages: [
    ['https://sim.nextgenergy.ai/', 'Liquid cooling simulator (sim.nextgenergy.ai)', 'Transient model of the whole loop from chip junction to heat rejection: rack platform, climate, pipework, load steps, pump loss and fouling; concept model, not for acceptance or performance claims.'],
    ['/tools/return-water', 'Return-water grade → heat buyers', 'Enter return temperature and heat-exchanger approach; see which off-takers can use the heat directly.'],
    ['/tools/approach-temp', 'CDU approach and free-cooling estimator', 'How CDU and dry-cooler approach move the facility supply temperature and free-cooling hours.'],
    ['/tools/leak-checklist', 'Turnover self-check', 'Score a turnover package out of 30 in the browser; nothing is uploaded.'],
  ] },
  { section: 'Company', pages: [
    ['/resources', 'Resources', 'Hub for the approach pages, evidence pages, planning tools and latest articles.'],
    ['/solutions', 'Solutions', 'Liquid cooling by deployment type, from retrofit halls to greenfield AI factories, and heat reuse.'],
    ['/platform', 'Products', 'Four product families delivered as a coordinated package: prefabricated skids, ORv3 racks, CDUs and cooling equipment; plus the manifolds, cold plates and coolants specified with them.'],
    ['/services/field', 'Field testing, verification and operations (North America)', 'Four commissioning gates and a three-tier operations programme for the liquid cooling loop, on systems we supplied and on systems we did not; regulated site work is performed by licensed and insured partner companies.'],
    ['/commissioning', 'Commissioning and site acceptance', 'Six boundaries, four release gates, pre-fill cleaning and flushing, tests under load, and a turnover package indexed by boundary and gate.'],
    ['/commissioning/scope', 'Commissioning scope and release gates', 'Six boundaries, the mapping to commissioning levels L0 to L6, the four release gates, the hold points and who signs.'],
    ['/commissioning/pre-fill', 'Before fill: cleaning, flushing and fill', 'Receipt, pressure integrity, cleaning as needed, passivation, final flush, CDU release, fill and batch connection.'],
    ['/commissioning/site-acceptance', 'Site acceptance and handover', 'The commissioning permit, functional and integrated tests under load, readiness, and the evidence index and baseline handed over.'],
    ['/services', 'Services', 'Thermal design and selection, integration, commissioning and long-term support.'],
    ['/company/about', 'About NextGenergy', 'Toronto-based; plans and designs liquid-cooled AI data centres, delivers them as prefabricated skids, CDUs, ORv3 racks and cooling plant, and provides field testing, commissioning and operations for the liquid loop across North America.'],
    ['/company/track-record', 'Track record', 'Representative projects delivered by the founding team before NextGenergy: immersion and cold-plate liquid cooling with heat reused for residential, commercial and aquaculture heating; nearly 1,000 MW cumulative to Q1 2026.'],
    ['/company/leadership', 'Leadership', 'Jim (Junming) Li, Founder & CEO; Chenli Wang, Chief Strategy Officer; Richard Li, Chief Business Development Officer.'],
    ['/company/news', 'News', 'Company announcements with dates: events (GDCC Canada 2026, booth A20), the liquid cooling simulator, the Liquid Cooling Academy and published guidance.'],
    ['/insights', 'Insights', 'Articles from Every Watt Counts on liquid cooling, heat reuse and commissioning.'],
  ] },
];
