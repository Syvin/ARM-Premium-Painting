export type Area = {
  slug: string;
  name: string;
  kind: 'city' | 'county';
  county: string;
  zips: string[];
  h1: string;
  metaTitle: string;
  metaDescription: string;
  driveTime: string;
  summary: string;
  intro: string[];
  housingNote: string;
  neighborhoods: string[];
  topServices: string[];
};

const t = (name: string) => `House Painters in ${name}, MD | Interior & Exterior | ARM`;

export const areas: Area[] = [
  {
    slug: 'upper-marlboro',
    name: 'Upper Marlboro',
    kind: 'city',
    county: "Prince George's County",
    zips: ['20772', '20774'],
    h1: 'House painters in Upper Marlboro, MD',
    metaTitle: t('Upper Marlboro'),
    metaDescription:
      'Local house painters in Upper Marlboro, MD. Interior, exterior, cabinets, drywall and flooring. Licensed MHIC #136627, 3-year warranty. Free quote: (240) 981-4472.',
    driveTime: 'This is home — we are usually on site within the day',
    summary: 'Our home town and the base we work out of every morning.',
    intro: [
      'Upper Marlboro is where ARM Premium Painting is based, where Cris grew up, and where most of our crew lives. When we say local, we mean that the van does not get on a highway to reach you — and that if something needs a second look after the job, we are ten minutes away rather than an hour.',
      "As the seat of Prince George's County, Upper Marlboro spans an unusual range of housing: two-hundred-year-old properties around the historic town centre, mid-century homes along the older roads, and the large newer developments out toward Marlboro Ridge and Beechtree. Each needs a different approach, and after years of working here we know which is which before we pull up.",
    ],
    housingNote:
      'Historic town-centre properties often carry older coatings and repair-worthy trim; the newer subdivisions out toward Marlboro Ridge and Beechtree are typically builder-grade interiors that have never been repainted since handover and are ready for a proper finish.',
    neighborhoods: ['Marlboro Ridge', 'Beechtree', 'Villages of Marlborough', 'Croom', 'Rosaryville', 'Historic Upper Marlboro'],
    topServices: ['interior-painting', 'exterior-painting', 'cabinet-painting'],
  },
  {
    slug: 'bowie',
    name: 'Bowie',
    kind: 'city',
    county: "Prince George's County",
    zips: ['20715', '20716', '20720', '20721'],
    h1: 'House painters in Bowie, MD',
    metaTitle: t('Bowie'),
    metaDescription:
      'Painting contractor serving Bowie, MD — interior, exterior, cabinets and drywall. Belair, Fairwood and Woodmore. Free quote: (240) 981-4472.',
    driveTime: 'About 20 minutes from our Upper Marlboro base',
    summary: "The largest city in Prince George's County, and one of the areas we work in most often.",
    intro: [
      'Bowie is one of our busiest service areas, largely because of what was built here. The Belair at Bowie development put thousands of Levitt-built ranchers and split-levels on the ground in the late 1950s and 1960s, and a great many of them are now on their second or third repaint — with the original trim, the original doors, and sixty years of accumulated coating on both.',
      'That is work we know well. We also do a lot in the newer eastern developments — Fairwood, Woodmore, and the neighbourhoods around Bowie Town Center — where the job is more often a builder-grade interior that has never been properly finished than a restoration.',
    ],
    housingNote:
      'Belair-era split-levels and ranchers typically need trim de-glossing, careful prep on layered old coatings, and often some drywall repair before painting. The newer eastern subdivisions are usually straight repaints over flat builder coatings.',
    neighborhoods: ['Belair at Bowie', 'Fairwood', 'Woodmore', 'Old Town Bowie', 'Saddlebrook', 'Pointer Ridge'],
    topServices: ['interior-painting', 'exterior-painting', 'drywall-install-repair'],
  },
  {
    slug: 'crofton',
    name: 'Crofton',
    kind: 'city',
    county: 'Anne Arundel County',
    zips: ['21114'],
    h1: 'House painters in Crofton, MD',
    metaTitle: t('Crofton'),
    metaDescription:
      'Interior and exterior painting in Crofton, MD. Colonials, split-levels and mature-tree lots. Licensed and insured. Free quote: (240) 981-4472.',
    driveTime: 'About 30 minutes from our Upper Marlboro base',
    summary: 'A planned community of mature colonials and split-levels, most now well into repaint territory.',
    intro: [
      'Crofton was laid out as a planned community in the 1960s and 70s, and it shows in the best way — mature tree cover, consistent streetscapes, and a housing stock of colonials and split-levels that has aged into genuine character. It also means a lot of the town reached repaint age at roughly the same time.',
      'The tree cover is worth mentioning. Heavy canopy keeps north and east elevations damp longer after rain, which is exactly where mildew growth and premature coating failure show up first. We wash and treat those elevations rather than painting over them.',
    ],
    housingNote:
      'Mature canopy means shaded elevations hold moisture and grow mildew — those faces need washing and treatment, not just a topcoat. Original 1970s trim often benefits from repair before repainting.',
    neighborhoods: ['Crofton Village', 'Crofton Country Club', 'Walden', 'Crofton Meadows', 'Nantucket'],
    topServices: ['exterior-painting', 'interior-painting', 'cabinet-painting'],
  },
  {
    slug: 'odenton',
    name: 'Odenton',
    kind: 'city',
    county: 'Anne Arundel County',
    zips: ['21113'],
    h1: 'House painters in Odenton, MD',
    metaTitle: t('Odenton'),
    metaDescription:
      'Painters serving Odenton, MD — Piney Orchard, Seven Oaks and the Fort Meade corridor. Fast, tidy, on schedule. Free quote: (240) 981-4472.',
    driveTime: 'About 35 minutes from our Upper Marlboro base',
    summary: 'Newer townhomes and single-family homes serving the Fort Meade corridor.',
    intro: [
      'Odenton has grown quickly around the Fort Meade and NSA corridor and the MARC station, and the housing reflects that: a lot of townhomes and newer single-family homes in developments like Piney Orchard and Seven Oaks, often owned by people who move on a posting cycle rather than a thirty-year mortgage.',
      'That shapes the work. A large share of what we do here is turnaround painting — getting a home looking right before a sale or a rental listing, on a firm deadline, without drama. We are used to working to a closing date.',
    ],
    housingNote:
      'Predominantly newer construction with builder-grade flat coatings that mark easily. Townhome interiors with tall stairwells are common, and those need proper access equipment rather than a ladder wedged on a step.',
    neighborhoods: ['Piney Orchard', 'Seven Oaks', 'Odenton Town Center', 'Chapel Grove', 'Two Rivers'],
    topServices: ['interior-painting', 'drywall-install-repair', 'luxury-vinyl-plank'],
  },
  {
    slug: 'crownsville',
    name: 'Crownsville',
    kind: 'city',
    county: 'Anne Arundel County',
    zips: ['21032'],
    h1: 'House painters in Crownsville, MD',
    metaTitle: t('Crownsville'),
    metaDescription:
      'Exterior and interior painting in Crownsville, MD — wooded lots, larger homes, custom finishes. Free quote: (240) 981-4472.',
    driveTime: 'About 35 minutes from our Upper Marlboro base',
    summary: 'Wooded, larger-lot properties between Annapolis and the Severn.',
    intro: [
      'Crownsville sits in the semi-rural belt between Annapolis and the Severn River — bigger lots, heavy tree cover, and a lot of custom and semi-custom homes with more exterior detail than a standard subdivision property.',
      'Two things follow from the trees. Shaded elevations stay damp and grow mildew, and pollen season coats everything in a film that paint will not bond through. Both are handled at the washing stage, and both are why an exterior here should never be quoted without someone walking the property first.',
    ],
    housingNote:
      'Wooded lots mean heavier mildew and pollen loading on siding and trim. Larger custom homes often have significant fascia, soffit and railing detail that adds real time to an exterior scope.',
    neighborhoods: ['Herald Harbor', 'Sunrise Beach', 'Bay Highlands', 'Crownsville Estates'],
    topServices: ['exterior-painting', 'interior-painting', 'drywall-install-repair'],
  },
  {
    slug: 'millersville',
    name: 'Millersville',
    kind: 'city',
    county: 'Anne Arundel County',
    zips: ['21108'],
    h1: 'House painters in Millersville, MD',
    metaTitle: t('Millersville'),
    metaDescription:
      'Interior, exterior and cabinet painting in Millersville, MD. Licensed MHIC #136627, 3-year workmanship warranty. Free quote: (240) 981-4472.',
    driveTime: 'About 35 minutes from our Upper Marlboro base',
    summary: 'A settled mix of ranchers, split-levels and newer colonials.',
    intro: [
      'Millersville is one of those Anne Arundel communities that has grown in layers — original ranchers and split-levels sitting alongside colonials from the 1990s and infill built since. On the same street you can find a house that has never been repainted and one finished three years ago.',
      'For us that means no assumptions. We walk the property, look at what is actually on the walls and siding, and quote the work in front of us rather than a standard package.',
    ],
    housingNote:
      'A genuine mix of eras. Older ranchers commonly need trim repair and de-glossing; 1990s colonials are usually straightforward repaints; kitchen cabinet refinishing is a frequent request in the older stock.',
    neighborhoods: ['Shipley’s Choice', 'Severn Run', 'Old Mill', 'Chartwell', 'Benfield'],
    topServices: ['interior-painting', 'cabinet-painting', 'exterior-painting'],
  },
  {
    slug: 'annapolis',
    name: 'Annapolis',
    kind: 'city',
    county: 'Anne Arundel County',
    zips: ['21401', '21403', '21409'],
    h1: 'House painters in Annapolis, MD',
    metaTitle: t('Annapolis'),
    metaDescription:
      'Painting contractor serving Annapolis, MD — historic district, Eastport and waterfront homes. Salt-air-rated exterior systems. Free quote: (240) 981-4472.',
    driveTime: 'About 40 minutes from our Upper Marlboro base',
    summary: 'Historic and waterfront properties where salt air and exposure change the specification.',
    intro: [
      'Annapolis is the most demanding exterior environment we work in. Salt-laden air off the Bay and the Severn accelerates coating breakdown and corrodes fasteners and flashing; wind exposure on the waterfront does the rest. An exterior system that lasts a decade inland will not last that long in Eastport.',
      'The historic district adds a second layer. Properties within it can be subject to review of exterior changes including colour, so it is worth confirming what is permitted before ordering paint. We are happy to work to an approved palette and to whatever documentation the process requires.',
    ],
    housingNote:
      'Waterfront and near-water properties need salt-tolerant coatings, thorough washing to remove salt deposits, and attention to corroding fasteners. Historic-district properties may require approval for exterior colour changes.',
    neighborhoods: ['Eastport', 'Murray Hill', 'West Annapolis', 'Historic District', 'Admiral Heights', 'Hillsmere'],
    topServices: ['exterior-painting', 'interior-painting', 'cabinet-painting'],
  },
  {
    slug: 'brandywine',
    name: 'Brandywine',
    kind: 'city',
    county: "Prince George's County",
    zips: ['20613'],
    h1: 'House painters in Brandywine, MD',
    metaTitle: t('Brandywine'),
    metaDescription:
      'Painters serving Brandywine, MD — new-build interiors, exteriors, flooring and drywall. Local and nearby. Free quote: (240) 981-4472.',
    driveTime: 'About 20 minutes from our Upper Marlboro base',
    summary: 'Fast-growing southern Prince George’s County, largely newer construction.',
    intro: [
      'Brandywine has changed enormously in the last fifteen years. What was farmland is now subdivision, and much of what we do here is finishing new-build interiors that arrived with a single thin coat of builder flat — the sort of surface that marks if you look at it and cannot be cleaned without leaving a shiny patch.',
      'It is also close to us. Brandywine is a short run down from Upper Marlboro, which keeps our scheduling flexible and makes it easy to swing back if you want something looked at.',
    ],
    housingNote:
      'Predominantly newer construction. Builder-grade flat coatings that scuff easily are the norm, and an upgrade to a washable finish in hallways, kids’ rooms and stairwells is usually the single best-value change.',
    neighborhoods: ['Brandywine Crossing', 'Chaddsford', 'Timothy Branch', 'Cheltenham'],
    topServices: ['interior-painting', 'luxury-vinyl-plank', 'drywall-install-repair'],
  },
  {
    slug: 'waldorf',
    name: 'Waldorf',
    kind: 'city',
    county: 'Charles County',
    zips: ['20601', '20602', '20603'],
    h1: 'House painters in Waldorf, MD',
    metaTitle: t('Waldorf'),
    metaDescription:
      'Interior and exterior painting in Waldorf, MD — St. Charles and surrounding neighbourhoods. Licensed and insured. Free quote: (240) 981-4472.',
    driveTime: 'About 30 minutes from our Upper Marlboro base',
    summary: 'Charles County’s largest community, with a deep stock of 1980s–2000s homes now due for repaint.',
    intro: [
      'Waldorf grew around the St. Charles planned community and kept growing, and the result is a very large number of homes built between the 1980s and the 2000s. A great many of them are now on original or first-repaint coatings, which is precisely the point at which exterior trim starts to fail and interior walls stop cleaning up.',
      'It is also a market where a lot of homes change hands. We do a steady volume of pre-sale interior repaints here — neutral, clean, finished on a schedule that works with a listing date.',
    ],
    housingNote:
      'A large stock of 1980s–2000s homes hitting second-repaint age. Exterior trim, fascia and shutters are the usual failure points; interiors often need drywall repair before painting.',
    neighborhoods: ['St. Charles', 'Smallwood Village', 'Westlake', 'Fieldside', 'Piney Reach'],
    topServices: ['interior-painting', 'exterior-painting', 'drywall-install-repair'],
  },
  {
    slug: 'chesapeake-beach',
    name: 'Chesapeake Beach',
    kind: 'city',
    county: 'Calvert County',
    zips: ['20732'],
    h1: 'House painters in Chesapeake Beach, MD',
    metaTitle: t('Chesapeake Beach'),
    metaDescription:
      'Exterior painting in Chesapeake Beach, MD built for bayfront exposure — salt, wind and sun. Free quote: (240) 981-4472.',
    driveTime: 'About 35 minutes from our Upper Marlboro base',
    summary: 'Bayfront property where wind, salt and sun set the specification.',
    intro: [
      'Chesapeake Beach is a genuinely tough exterior environment. Properties facing the Bay take wind-driven rain, salt spray and unshaded sun on the same elevation, and a standard exterior specification will chalk and fail on that face years before it fails on the sheltered side of the same house.',
      'We treat exposed and sheltered elevations as different jobs, because they are. That usually means more thorough washing to remove salt, closer attention to caulk joints that wind-driven rain will find, and coatings chosen for UV stability rather than price.',
    ],
    housingNote:
      'Bay-facing elevations need salt removal before coating and UV-stable products; the sheltered sides of the same property often need far less. Decks, railings and exterior timber weather quickly here and need regular sealing.',
    neighborhoods: ['Bayside', 'Richfield Station', 'Windward Key', 'Fishing Creek'],
    topServices: ['exterior-painting', 'interior-painting', 'epoxy-flooring'],
  },
  {
    slug: 'dunkirk',
    name: 'Dunkirk',
    kind: 'city',
    county: 'Calvert County',
    zips: ['20754'],
    h1: 'House painters in Dunkirk, MD',
    metaTitle: t('Dunkirk'),
    metaDescription:
      'Interior, exterior and cabinet painting in Dunkirk, MD. Licensed MHIC #136627, 3-year workmanship warranty. Free quote: (240) 981-4472.',
    driveTime: 'About 25 minutes from our Upper Marlboro base',
    summary: 'Northern Calvert County — larger lots and settled family homes.',
    intro: [
      'Dunkirk sits at the northern end of Calvert County and functions largely as a commuter community, with generous lots and homes that have been lived in by the same families for a long time. That last part matters more than it sounds: the work here is often about a house someone intends to stay in, not stage and sell.',
      'It changes the conversation. When you are going to look at the finish every day for the next fifteen years, it is worth spending the extra half-day on prep and the extra few dollars a gallon on the coating. We will make that case where it applies and tell you where it does not.',
    ],
    housingNote:
      'Larger, longer-held family homes. Kitchen cabinet refinishing and full-interior repaints are frequent; exterior work often includes significant trim, porch and railing detail.',
    neighborhoods: ['Dunkirk Town Center', 'Ferry Landing', 'Mt. Harmony', 'Chesapeake Station'],
    topServices: ['interior-painting', 'cabinet-painting', 'exterior-painting'],
  },
  {
    slug: 'huntingtown',
    name: 'Huntingtown',
    kind: 'city',
    county: 'Calvert County',
    zips: ['20639'],
    h1: 'House painters in Huntingtown, MD',
    metaTitle: t('Huntingtown'),
    metaDescription:
      'Painting contractor serving Huntingtown, MD — exteriors, interiors, decks and drywall on larger Calvert County properties. Free quote: (240) 981-4472.',
    driveTime: 'About 35 minutes from our Upper Marlboro base',
    summary: 'Rural-suburban Calvert County with wooded lots and larger properties.',
    intro: [
      'Huntingtown is the greener, more spread-out part of Calvert County — larger properties, a lot of tree cover, and homes with more exterior surface area than a comparable subdivision house.',
      'Tree cover is the recurring factor. Shaded siding stays damp, mildew takes hold on north elevations, and overhanging limbs deposit debris and sap that has to come off before anything is applied. We build that into the wash stage rather than discovering it on the day.',
    ],
    housingNote:
      'Wooded, larger lots mean heavier mildew and organic loading on siding, plus more exterior square footage than the house footprint suggests. Detached garages and outbuildings are commonly part of the scope.',
    neighborhoods: ['Huntingtown Town Center', 'Plum Point', 'Old Town', 'Cox Road corridor'],
    topServices: ['exterior-painting', 'interior-painting', 'epoxy-flooring'],
  },
  {
    slug: 'lothian',
    name: 'Lothian',
    kind: 'city',
    county: 'Anne Arundel County',
    zips: ['20711'],
    h1: 'House painters in Lothian, MD',
    metaTitle: t('Lothian'),
    metaDescription:
      'House painting in Lothian, MD — rural south Anne Arundel properties, farmhouses and outbuildings. Free quote: (240) 981-4472.',
    driveTime: 'About 20 minutes from our Upper Marlboro base',
    summary: 'Rural south Anne Arundel County — farmhouses, acreage and outbuildings.',
    intro: [
      'Lothian is rural south county: farmland, acreage, older farmhouses, and a fair number of barns, garages and outbuildings that need coating as much as the house does. It is also close to us, sitting just across from Upper Marlboro on the far side of the Patuxent.',
      'Older rural properties tend to bring older problems — layered coatings on original timber, weathered siding, and trim that needs repair before it needs paint. We would rather find that at the walkthrough and price it honestly than discover it with the scaffolding up.',
    ],
    housingNote:
      'Older farmhouses and rural properties with original timber siding and trim, often carrying multiple layers of previous coatings. Outbuildings, barns and detached garages are frequently part of the scope.',
    neighborhoods: ['Jug Bay', 'Bristol', 'Mount Zion', 'Wayson’s Corner'],
    topServices: ['exterior-painting', 'interior-painting', 'drywall-install-repair'],
  },
  {
    slug: 'owings',
    name: 'Owings',
    kind: 'city',
    county: 'Calvert County',
    zips: ['20736'],
    h1: 'House painters in Owings, MD',
    metaTitle: t('Owings'),
    metaDescription:
      'Interior and exterior painting in Owings, MD. Licensed, insured and local to Southern Maryland. Free quote: (240) 981-4472.',
    driveTime: 'About 30 minutes from our Upper Marlboro base',
    summary: 'Northern Calvert County, between the Route 4 corridor and the Bay.',
    intro: [
      'Owings sits in northern Calvert between the Route 4 corridor and the Bay — close enough to the water for exposure to matter on some properties, far enough inland that most are a standard exterior. Which one you have depends on your elevation and tree line, and that is something we look at rather than assume.',
      'Most of what we do here is straightforward, well-executed residential work: full interior repaints, exterior refreshes, cabinets, and the drywall repair that turns up once you start looking at walls properly.',
    ],
    housingNote:
      'A mix of settled family homes and newer construction. Exposure varies significantly by elevation and tree line, so exterior specification is decided on site rather than by postcode.',
    neighborhoods: ['Owings Town Center', 'Chaneyville', 'Mount Harmony', 'Lyons Creek'],
    topServices: ['interior-painting', 'exterior-painting', 'cabinet-painting'],
  },
  {
    slug: 'calvert-md',
    name: 'Calvert County',
    kind: 'county',
    county: 'Calvert County',
    zips: ['20678', '20732', '20736', '20754', '20639', '20657'],
    h1: 'House painters in Calvert County, MD',
    metaTitle: t('Calvert County'),
    metaDescription:
      'Painting contractor serving all of Calvert County, MD — Prince Frederick, Solomons, Lusby, Dunkirk, Owings and the Bay communities. Free quote: (240) 981-4472.',
    driveTime: 'Serving the whole county, typically 25–50 minutes from our base',
    summary: 'The full county — from the Route 4 corridor down the peninsula to Solomons.',
    intro: [
      'Calvert County runs the length of a narrow peninsula with the Chesapeake on one side and the Patuxent on the other, which means almost nowhere in it is far from water. That shapes exterior work across the whole county: more moisture, more wind exposure, and more salt the closer you get to the Bay.',
      'We cover Calvert end to end — Dunkirk and Owings in the north, Prince Frederick and Huntingtown in the middle, and down through Lusby and Solomons. Exterior specification changes as you move, and we quote it property by property.',
    ],
    housingNote:
      'Water on both sides of the county means elevated moisture loading nearly everywhere and genuine salt exposure near the Bay. Decks, railings and exterior timber need sealing on a shorter cycle than inland Maryland.',
    neighborhoods: ['Prince Frederick', 'Solomons', 'Lusby', 'North Beach', 'St. Leonard', 'Port Republic'],
    topServices: ['exterior-painting', 'interior-painting', 'epoxy-flooring'],
  },
  {
    slug: 'anne-arundel-county-md',
    name: 'Anne Arundel County',
    kind: 'county',
    county: 'Anne Arundel County',
    zips: ['21401', '21114', '21113', '21108', '21032', '20711'],
    h1: 'House painters in Anne Arundel County, MD',
    metaTitle: t('Anne Arundel County'),
    metaDescription:
      'Painters serving Anne Arundel County, MD — Annapolis, Crofton, Odenton, Severna Park, Millersville and south county. Free quote: (240) 981-4472.',
    driveTime: 'Serving the whole county, typically 20–45 minutes from our base',
    summary: 'From the Annapolis waterfront to the rural south county farmland.',
    intro: [
      'Anne Arundel is the most varied county we serve. In forty minutes you can go from a salt-exposed waterfront property in Eastport, to a 1970s colonial under heavy canopy in Crofton, to a farmhouse on acreage in Lothian — three completely different exterior specifications.',
      'We work the whole county and treat it that way. What goes on your house is decided by your exposure, your substrate and your tree line, not by a standard package applied countywide.',
    ],
    housingNote:
      'Enormous range: salt-exposed waterfront in and around Annapolis, mature shaded canopy in the planned communities, newer construction along the Fort Meade corridor, and older rural stock in south county.',
    neighborhoods: ['Annapolis', 'Crofton', 'Odenton', 'Severna Park', 'Millersville', 'Crownsville', 'Pasadena', 'Arnold'],
    topServices: ['exterior-painting', 'interior-painting', 'cabinet-painting'],
  },
  {
    slug: 'prince-georges-md',
    name: "Prince George's County",
    kind: 'county',
    county: "Prince George's County",
    zips: ['20772', '20774', '20715', '20613', '20735', '20744'],
    h1: "House painters in Prince George's County, MD",
    metaTitle: t("Prince George's County"),
    metaDescription:
      "Painting contractor serving Prince George's County, MD — Upper Marlboro, Bowie, Largo, Clinton, Fort Washington and Brandywine. Free quote: (240) 981-4472.",
    driveTime: 'Our home county — usually the same or next day for a walkthrough',
    summary: 'Our home county, and where the majority of our work happens.',
    intro: [
      "Prince George's County is home. We are based in Upper Marlboro, the county seat, and the majority of our projects are within a half-hour of the shop. That proximity is worth something practical: faster walkthroughs, easier scheduling, and no reluctance to come back if you want something looked at.",
      "The county's housing runs from mid-century inside the Beltway through the Levitt-era stock in Bowie to the new subdivisions going up around Brandywine and Upper Marlboro. We work across all of it.",
    ],
    housingNote:
      'Three broad eras: mid-century homes closer to the Beltway, the very large 1950s–1960s Levitt stock around Bowie, and rapidly expanding new construction in the south of the county around Brandywine and Upper Marlboro.',
    neighborhoods: ['Upper Marlboro', 'Bowie', 'Largo', 'Clinton', 'Fort Washington', 'Brandywine', 'Accokeek', 'Laurel'],
    topServices: ['interior-painting', 'exterior-painting', 'drywall-install-repair'],
  },
];

export const areaBySlug = (slug: string) => areas.find((a) => a.slug === slug);
export const areaSlugs = areas.map((a) => a.slug);
export const cityAreas = areas.filter((a) => a.kind === 'city');
export const countyAreas = areas.filter((a) => a.kind === 'county');
