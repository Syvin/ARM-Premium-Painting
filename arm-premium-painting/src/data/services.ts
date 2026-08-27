export type Service = {
  slug: string;
  name: string;
  /**
   * Exact option string in the GoHighLevel custom field
   * "What service do you need?" (id pEh6hgWwSs7LGrR0Je5p).
   * Must match character for character or the workflow drops the value.
   */
  ghlValue: string;
  navLabel: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  category: 'residential' | 'commercial' | 'both';
  summary: string;
  intro: string[];
  highlights: { title: string; body: string }[];
  includes: string[];
  faqs: { q: string; a: string }[];
  related: string[];
  shots: string[];
};

export const services: Service[] = [
  {
    slug: 'interior-painting',
    ghlValue: 'Interior Painting',
    name: 'Interior Painting',
    navLabel: 'Interior Painting',
    h1: 'Interior painting in Upper Marlboro, MD',
    metaTitle: 'Interior Painting Upper Marlboro MD | ARM Premium Painting',
    metaDescription:
      'Interior house painting in Upper Marlboro and Southern Maryland. Careful prep, crisp lines, clean worksites, 3-year workmanship warranty. Free quote: (240) 981-4472.',
    category: 'residential',
    summary:
      'Walls, ceilings, trim and doors finished properly — with the prep work and dust control that keeps your home liveable while we work.',
    intro: [
      'A room repaints in a weekend. A room repainted properly lasts a decade. The difference is almost entirely in what happens before the first coat: filling the nail pops, sanding the old roller stipple flat, caulking the gap where the trim meets the wall, and masking the edges so the line between wall and ceiling is genuinely straight.',
      'We paint occupied homes across Upper Marlboro and Southern Maryland every week, so we plan around you. Furniture gets moved and covered, floors get protected, and the space gets tidied at the end of each day rather than at the end of the job.',
    ],
    highlights: [
      { title: 'Real surface prep', body: 'Nail pops filled, cracks bridged, glossy trim de-glossed and sanded, and everything spot-primed before topcoats.' },
      { title: 'Straight lines, every edge', body: 'Cut-in by hand where it matters. Wall-to-ceiling, wall-to-trim and colour-change lines that hold up to close inspection.' },
      { title: 'Low-odour, low-VOC options', body: 'Coatings that let you use the room the same evening — worth asking about if there are children, pets or anyone sensitive at home.' },
      { title: 'Dust and mess control', body: 'Floors covered, furniture wrapped, vacuum sanding where practical, and a full clean before we hand the room back.' },
    ],
    includes: [
      'Walls, ceilings and accent walls',
      'Trim, baseboards, crown moulding and window casings',
      'Interior doors and door frames',
      'Stairwells, hallways and high-ceiling entryways',
      'Drywall patching and repair before painting',
      'Colour consultation and sample drawdowns',
    ],
    faqs: [
      { q: 'Do I need to move out while you paint?', a: 'Almost never. We work room by room so you keep the rest of the house, and we use low-odour coatings where you would rather not smell the work. Most of our interior clients stay in the home for the whole project.' },
      { q: 'How long does a typical interior repaint take?', a: 'A single room is usually one day. A full main floor is commonly three to five days depending on trim work and how much repair the walls need. You get a specific timeline in your written quote, and we hold to it.' },
      { q: 'Do you move the furniture?', a: 'Yes. We move and cover furniture as part of the job and put it back when we are done. If there is anything fragile or irreplaceable, we will ask you to set it aside before we start.' },
      { q: 'Can you help me pick colours?', a: 'We can. We will talk through how a colour reads in your light, at your ceiling height, next to your floors — and we can put sample patches up before you commit. Choosing off a chip in a shop is how people end up repainting twice.' },
    ],
    related: ['cabinet-painting', 'drywall-install-repair', 'exterior-painting'],
    shots: [
      'Freshly painted living room, natural daylight, furniture back in place',
      'Close crop of a crisp wall-to-ceiling cut line',
      'Crew masking and prepping a room with floors fully protected',
    ],
  },
  {
    slug: 'exterior-painting',
    ghlValue: 'Exterior Painting',
    name: 'Exterior Painting',
    navLabel: 'Exterior Painting',
    h1: 'Exterior painting in Upper Marlboro, MD',
    metaTitle: 'Exterior House Painting Upper Marlboro MD | ARM Premium Painting',
    metaDescription:
      'Exterior painting built for Maryland weather — washing, scraping, priming and premium coatings on siding, trim and doors. Free quote: (240) 981-4472.',
    category: 'residential',
    summary:
      'Siding, trim, soffits, shutters and doors — prepped for Maryland humidity and finished with coatings that survive the freeze-thaw cycle.',
    intro: [
      'Maryland is hard on an exterior. Humid summers, a genuine freeze-thaw winter, and enough sun on a south elevation to chalk a cheap coating in three years. An exterior repaint that skips the washing and scraping will look fine in October and be peeling by the second spring.',
      'We wash, scrape back to sound material, spot-prime bare wood, re-caulk the joints that have opened, and then apply coatings rated for this climate. The work you can see is the last ten percent of it.',
    ],
    highlights: [
      { title: 'Wash, scrape, prime', body: 'Every surface is cleaned and dulled, loose coating is removed back to sound material, and bare spots are primed before topcoat.' },
      { title: 'Caulking and joint repair', body: 'Opened seams, failed caulk lines and gaps around windows and trim get sealed — that is where water gets in.' },
      { title: 'Rot and substrate checks', body: 'We flag soft trim, damaged fascia and failing sills before we paint over them, and we can repair or replace them.' },
      { title: 'Weather-planned scheduling', body: 'We watch dew point and rain windows rather than pushing a coat on because the van is already loaded.' },
    ],
    includes: [
      'Siding — wood, fibre cement, vinyl, aluminium and stucco',
      'Trim, fascia, soffits and gutters',
      'Front doors, garage doors and shutters',
      'Decks, railings, porches and pergolas',
      'Power washing and surface preparation',
      'Wood repair and trim replacement',
    ],
    faqs: [
      { q: 'What time of year is best for exterior painting in Maryland?', a: 'Late spring through early autumn is the widest window, but we paint well into the shoulder seasons using coatings rated for lower temperatures. What actually matters is surface temperature and dew point on the day, and we plan around both.' },
      { q: 'Do you power wash before painting?', a: 'Yes, on essentially every exterior. Paint does not bond to chalk, pollen, mildew or dirt. Washing is included in the scope, not an upsell.' },
      { q: 'Can you paint vinyl siding?', a: 'We can, using coatings formulated for vinyl that will not cause the panels to warp. There are colour limits — going much darker than the original can absorb enough heat to distort the siding — and we will walk you through that before you choose.' },
      { q: 'How long will an exterior repaint last?', a: 'With proper prep and quality coatings, typically 8 to 12 years on siding and somewhat less on high-exposure trim and doors. Our workmanship warranty runs 3 years.' },
    ],
    related: ['interior-painting', 'commercial-and-residential', 'drywall-install-repair'],
    shots: [
      'Full house exterior, finished, shot in late-afternoon light',
      'Before and after of the same elevation',
      'Detail of freshly painted trim and a newly caulked window joint',
    ],
  },
  {
    slug: 'cabinet-painting',
    ghlValue: 'Cabinet Painting',
    name: 'Cabinet Painting',
    navLabel: 'Cabinet Painting',
    h1: 'Cabinet painting and refinishing in Upper Marlboro, MD',
    metaTitle: 'Cabinet Painting & Refinishing Upper Marlboro MD | ARM Premium Painting',
    metaDescription:
      'Kitchen cabinet painting and refinishing in Southern Maryland — degrease, sand, prime and spray for a factory-smooth finish. Free quote: (240) 981-4472.',
    category: 'residential',
    summary:
      'A new kitchen look for a fraction of a replacement — degreased, sanded, primed and sprayed to a hard, factory-smooth finish.',
    intro: [
      'Replacing kitchen cabinets is one of the most expensive things you can do to a house. Refinishing solid, well-built boxes gets you most of the visual change for a small share of the cost — provided it is done as a refinishing job and not as a painting job.',
      'That means degreasing properly (kitchen cabinets carry years of cooking film), scuff-sanding every face, using a bonding primer, and spraying rather than brushing so there is no brush texture on a surface your hands touch daily.',
    ],
    highlights: [
      { title: 'Degrease before anything else', body: 'Cabinet doors carry cooking residue that will reject any coating. We clean them down before a single abrasive touches them.' },
      { title: 'Sprayed, not brushed', body: 'Doors and drawer fronts come off and get sprayed flat for a smooth, even finish with no brush marks and no sags.' },
      { title: 'Hard-wearing cabinet coatings', body: 'We use coatings formulated to cure hard on cabinetry, so they stand up to fingernails, cleaning products and daily use.' },
      { title: 'Labelled and reassembled', body: 'Every door, drawer and hinge is labelled so it goes back exactly where it came from and closes the way it did before.' },
    ],
    includes: [
      'Kitchen cabinet doors, drawer fronts and boxes',
      'Bathroom vanities',
      'Built-in shelving and bookcases',
      'Islands and kitchen peninsulas',
      'Hardware removal, replacement and re-drilling',
      'Colour matching to countertops and flooring',
    ],
    faqs: [
      { q: 'How long is my kitchen out of action?', a: 'Typically three to five days for a standard kitchen. The boxes stay in place so you keep your storage; it is the doors and drawer fronts that leave for spraying and come back at the end.' },
      { q: 'Will the finish chip?', a: 'Not if the prep is right and the coating is a genuine cabinet coating. The failures people describe usually come from wall paint applied over greasy, unsanded doors. Our cabinet work carries the same 3-year workmanship warranty.' },
      { q: 'Can you paint oak cabinets without the grain showing?', a: 'Yes, but it takes extra steps — a grain filler and additional sanding between coats. We will tell you honestly what your doors will look like before you commit, and price both options.' },
      { q: 'Is refinishing really cheaper than replacing?', a: 'Substantially, in most kitchens, as long as the cabinet boxes are structurally sound. If your boxes are failing, we will say so rather than paint over a problem.' },
    ],
    related: ['interior-painting', 'luxury-vinyl-plank', 'drywall-install-repair'],
    shots: [
      'Finished white kitchen cabinets with new hardware',
      'Doors laid out in the spray setup',
      'Before and after of the same kitchen, matched angle',
    ],
  },
  {
    slug: 'commercial-and-residential',
    ghlValue: 'Commercial Project',
    name: 'Commercial & Residential Painting',
    navLabel: 'Commercial & Residential',
    h1: 'Commercial and residential painting in Southern Maryland',
    metaTitle: 'Commercial & Residential Painting Southern MD | ARM Premium Painting',
    metaDescription:
      'Commercial and residential painting across Southern Maryland — offices, retail, multi-unit and homes. After-hours scheduling available. Free quote: (240) 981-4472.',
    category: 'both',
    summary:
      'Offices, retail units, common areas and homes — scheduled around your operations, with crews who understand they are guests on your site.',
    intro: [
      'A commercial repaint is judged on two things: how it looks, and how little it cost you in disruption. We schedule around trading hours, work after hours and at weekends where that is what the site needs, and stage the work so the parts of your building that must stay open, stay open.',
      'On the residential side the same principles apply at a different scale — clear communication, a crew you are comfortable having in the house, and a finish that holds up.',
    ],
    highlights: [
      { title: 'Work around your hours', body: 'Evenings, weekends and phased schedules so trading, tenants and staff are not disrupted.' },
      { title: 'Licensed and insured', body: `MHIC #136627, fully insured, and comfortable with property-manager documentation requirements.` },
      { title: 'Durable commercial coatings', body: 'Scrubbable, high-traffic finishes for corridors, lobbies and back-of-house where a residential paint would not survive a year.' },
      { title: 'One point of contact', body: 'You deal with one person from walkthrough to final sign-off, not a rotating cast.' },
    ],
    includes: [
      'Offices, suites and conference rooms',
      'Retail units and showrooms',
      'Apartment and condo common areas',
      'Warehouses, workshops and back-of-house',
      'Churches, schools and community buildings',
      'Property-management turnover and make-ready',
    ],
    faqs: [
      { q: 'Can you work outside business hours?', a: 'Yes. A large share of our commercial work happens in the evening or over a weekend precisely so the space is usable during trading hours. Say so at the walkthrough and we will price it that way.' },
      { q: 'Are you insured for commercial sites?', a: `Yes — licensed under MHIC #136627 and fully insured. We can supply certificates of insurance and any documentation your property manager or landlord requires.` },
      { q: 'Do you handle multi-unit turnovers?', a: 'We do. Make-ready and turnover work between tenancies is well suited to our scheduling, and we can work to a fixed per-unit spec.' },
      { q: 'How do you keep dust and fumes down in an occupied building?', a: 'Containment, low-VOC coatings, and phasing the work so occupied zones are separated from active ones. We will walk the building with you and agree the staging before we start.' },
    ],
    related: ['interior-painting', 'epoxy-flooring', 'exterior-painting'],
    shots: [
      'Finished commercial office interior',
      'Retail unit or lobby with fresh paint',
      'Crew working after hours in an empty commercial space',
    ],
  },
  {
    slug: 'drywall-install-repair',
    ghlValue: 'Drywall Install / Repair',
    name: 'Drywall Install & Repair',
    navLabel: 'Drywall Install & Repair',
    h1: 'Drywall installation and repair in Upper Marlboro, MD',
    metaTitle: 'Drywall Repair & Installation Upper Marlboro MD | ARM Premium Painting',
    metaDescription:
      'Drywall installation, patching, water-damage repair and texture matching across Southern Maryland. Finished and painted. Free quote: (240) 981-4472.',
    category: 'both',
    summary:
      'Holes, cracks, water damage and full installs — taped, floated, sanded and textured so the repair disappears under paint.',
    intro: [
      'A drywall repair is only successful if you cannot find it afterwards. That means feathering the compound wide enough, sanding it genuinely flat, and matching the existing texture — a patch that is perfectly smooth in the middle of an orange-peel wall is just as obvious as a hole.',
      'We do repairs as a step inside a paint project and as standalone work: settlement cracks, doorknob holes, water damage after a leak, ceiling repairs, and full hang-and-finish on additions and basements.',
    ],
    highlights: [
      { title: 'Texture matching', body: 'Orange peel, knockdown, skip trowel or smooth — we match what is already on your wall so the patch reads as original.' },
      { title: 'Water damage done properly', body: 'We cut back to dry, sound material rather than skimming over a stain that will bleed straight back through.' },
      { title: 'Level 5 finish available', body: 'For walls in raking light — long hallways, stairwells, anywhere a low sun angle shows every imperfection.' },
      { title: 'Finished and painted', body: 'Repair, prime and paint handled by the same crew, so nobody is blaming anybody else for the final look.' },
    ],
    includes: [
      'Nail pops, cracks and doorknob holes',
      'Water and leak damage repair',
      'Ceiling repair and popcorn-ceiling removal',
      'New drywall hang and finish',
      'Basement and addition build-out',
      'Texture matching and skim coating',
    ],
    faqs: [
      { q: 'Can you match my existing wall texture?', a: 'In the large majority of cases, yes. Orange peel and knockdown are routine. We will look at the wall and tell you honestly if a full-wall skim is the better result.' },
      { q: 'My ceiling stained after a leak — can you just paint over it?', a: 'Only if the leak is fixed and the material is dry and sound. If it is not, the stain will bleed back through and the board may be compromised. We will check before recommending anything.' },
      { q: 'Do you remove popcorn ceilings?', a: 'Yes. Bear in mind that ceilings applied before the 1980s may contain asbestos and should be tested before removal — we will tell you when testing is worth doing.' },
      { q: 'Is the repair painted as part of the job?', a: 'It can be. Most clients have us prime and paint the repair so it blends properly. We can quote repair-only if you prefer.' },
    ],
    related: ['interior-painting', 'cabinet-painting', 'commercial-and-residential'],
    shots: [
      'Repaired and repainted ceiling after water damage',
      'Taping and floating work in progress',
      'Before and after of a large wall patch',
    ],
  },
  {
    slug: 'luxury-vinyl-plank',
    ghlValue: 'Luxury Vinyl Plank (LVP) Flooring',
    name: 'Luxury Vinyl Plank Flooring',
    navLabel: 'Luxury Vinyl Plank',
    h1: 'Luxury vinyl plank flooring in Upper Marlboro, MD',
    metaTitle: 'Luxury Vinyl Plank Flooring Upper Marlboro MD | ARM Premium Painting',
    metaDescription:
      'LVP flooring installation across Southern Maryland — subfloor prep, waterproof planks, clean transitions and trim. Free quote: (240) 981-4472.',
    category: 'residential',
    summary:
      'Waterproof, hard-wearing plank flooring installed over a properly prepared subfloor — with the transitions and trim details done right.',
    intro: [
      'Luxury vinyl plank has become the default for kitchens, basements and busy family floors for good reason: it is genuinely waterproof, it takes a beating, and modern products look convincingly like timber. What separates a good LVP installation from a bad one is almost never the plank — it is the subfloor.',
      'We check flatness, address the high and low spots, allow the material to acclimatise, plan the layout so you are not left with a two-inch sliver against the most visible wall, and finish the perimeter and transitions properly.',
    ],
    highlights: [
      { title: 'Subfloor prep first', body: 'Flatness checked and corrected before a plank goes down. Ridges and dips telegraph straight through the finished floor.' },
      { title: 'Planned layout', body: 'We set out the run so plank widths at the walls are balanced and seams fall where they are least visible.' },
      { title: 'Proper transitions', body: 'Thresholds, stair noses and reducers fitted and colour-matched, not covered with a strip of contrasting metal.' },
      { title: 'Trim reinstated', body: 'Baseboard and quarter round removed, refitted and touched up so the floor edge looks built-in rather than added.' },
    ],
    includes: [
      'Whole-home and single-room LVP installation',
      'Kitchens, bathrooms and basements',
      'Subfloor preparation and levelling',
      'Old flooring removal and disposal',
      'Baseboard, quarter round and transition strips',
      'Stair treads and landings',
    ],
    faqs: [
      { q: 'Is LVP genuinely waterproof?', a: 'The plank itself is, which is why it works in basements, kitchens and bathrooms. Standing water can still reach the subfloor through the perimeter over time, so it is not a substitute for fixing a leak.' },
      { q: 'Can you install over my existing floor?', a: 'Sometimes — over sound, flat tile or vinyl it can be viable. Over anything soft, uneven or failing, it is a false economy. We check and tell you which situation you are in.' },
      { q: 'How long does a room take?', a: 'A typical room is a day including prep and trim. A main floor is usually two to four days depending on removal, subfloor work and transitions.' },
      { q: 'Do you move the furniture?', a: 'Yes, that is included. Very heavy items — a full gun safe, a slate pool table — we will discuss in advance.' },
    ],
    related: ['epoxy-flooring', 'interior-painting', 'cabinet-painting'],
    shots: [
      'Finished LVP floor running through an open-plan living space',
      'Detail of a stair nose or threshold transition',
      'Subfloor preparation in progress',
    ],
  },
  {
    slug: 'epoxy-flooring',
    ghlValue: 'Epoxy Floor Coating',
    name: 'Epoxy Floor Coating',
    navLabel: 'Epoxy Flooring',
    h1: 'Epoxy floor coating in Upper Marlboro, MD',
    metaTitle: 'Epoxy Garage & Floor Coating Upper Marlboro MD | ARM Premium Painting',
    metaDescription:
      'Epoxy floor coatings for garages, basements and commercial floors in Southern Maryland. Ground, primed and sealed. Free quote: (240) 981-4472.',
    category: 'both',
    summary:
      'Garage, basement and commercial concrete floors coated to resist oil, salt, hot tyres and traffic — properly ground and primed first.',
    intro: [
      'Epoxy fails for one reason above all others: it was rolled onto concrete that was not mechanically prepared. A coating bonded to laitance and old sealer will lift in sheets the first winter, usually where the car tyres sit.',
      'We grind or shot-blast the slab to open the surface, deal with moisture and any oil contamination, fill the cracks and pits, then build the system up in coats. The result is a floor you can wash with a hose and that shrugs off road salt through a Maryland winter.',
    ],
    highlights: [
      { title: 'Mechanically prepared slab', body: 'Diamond grinding or shot blasting, not an acid wash and hope. This is the single biggest determinant of whether the coating lasts.' },
      { title: 'Moisture and contamination checks', body: 'We test for slab moisture and treat oil-soaked areas before coating rather than sealing the problem in.' },
      { title: 'Crack and pit repair', body: 'Control joints, spalling and pitting filled and levelled so the finished floor is smooth and easy to clean.' },
      { title: 'Finish options', body: 'Solid colour, decorative flake or a clear topcoat, with an anti-slip additive where the floor gets wet.' },
    ],
    includes: [
      'Residential garage floors',
      'Basement and utility room floors',
      'Workshops and commercial back-of-house',
      'Concrete grinding and surface preparation',
      'Crack, joint and spall repair',
      'Decorative flake and anti-slip finishes',
    ],
    faqs: [
      { q: 'How long before I can park on it?', a: 'Foot traffic is usually next day; vehicle traffic typically needs the full cure, commonly around five to seven days depending on the system and temperature. We give you exact dates in the quote.' },
      { q: 'Will hot tyres lift the coating?', a: 'Not with a properly prepared and correctly specified system. Hot-tyre pickup is the classic failure of a big-box DIY kit rolled onto unground concrete.' },
      { q: 'Can you coat a floor with existing oil stains?', a: 'Yes, but the contaminated areas need degreasing and often grinding out first. We assess the slab before quoting rather than after.' },
      { q: 'Does it work in a damp basement?', a: 'Only after moisture testing. If the slab is passing significant vapour, a standard epoxy will fail — there are moisture-mitigating primers for that, and we will tell you if you need one.' },
    ],
    related: ['luxury-vinyl-plank', 'commercial-and-residential', 'drywall-install-repair'],
    shots: [
      'Finished garage floor with decorative flake',
      'Grinding the slab in preparation',
      'Before and after of a stained garage floor',
    ],
  },
];

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug);
export const serviceSlugs = services.map((s) => s.slug);
