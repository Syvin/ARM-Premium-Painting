export type Post = {
  slug: string;
  legacyPath: string; // original WordPress URL — redirected in next.config.mjs
  title: string;
  metaTitle: string;
  metaDescription: string;
  date: string;
  updated: string;
  category: string;
  area?: string;
  service?: string;
  excerpt: string;
  body: { h2: string; paras: string[] }[];
};

export const posts: Post[] = [
  {
    slug: '5-signs-its-time-to-repaint-your-home-in-southern-maryland',
    legacyPath: '/2026/06/16/5-signs-its-time-to-repaint-your-home-in-southern-maryland/',
    title: '5 signs it is time to repaint your home in Southern Maryland',
    metaTitle: '5 Signs It’s Time to Repaint Your Home in Southern Maryland | ARM',
    metaDescription:
      'Chalking, peeling, hairline cracks, faded colour and failing caulk — how to tell when a Southern Maryland home needs repainting, from a licensed contractor.',
    date: '2026-06-16',
    updated: '2026-08-11',
    category: 'Homeowner guides',
    service: 'exterior-painting',
    excerpt:
      'Most homes give you two or three seasons of warning before a coating actually fails. Here is what to look for, and what it means if you leave it.',
    body: [
      {
        h2: 'Chalking on the siding',
        paras: [
          'Run your hand along a sunny elevation. If it comes away with a fine, dusty residue like coloured talc, the binder in the coating has broken down under UV. Chalking is the earliest honest warning you get, and it usually shows on the south and west faces first because they take the most sun.',
          'Chalking on its own is not urgent. It does mean the coating has stopped protecting the substrate as well as it did, and it means the surface must be washed thoroughly before anything new goes on — paint will not bond to chalk.',
        ],
      },
      {
        h2: 'Peeling, blistering or flaking',
        paras: [
          'This is moisture, almost every time. Water is getting behind the coating — through a failed caulk joint, a gap in the trim, a gutter that is overflowing, or up from a wet sill — and pushing the paint off from underneath.',
          'Repainting over it without finding the source guarantees you will be doing it again. When we quote an exterior with active peeling, we look for where the water is coming in before we talk about colour.',
        ],
      },
      {
        h2: 'Hairline cracks in the film',
        paras: [
          'Fine cracking across a painted surface — sometimes called alligatoring when it gets advanced — means the coating has lost its flexibility and can no longer move with the substrate through Maryland’s freeze-thaw cycle. Once it cracks, water gets in, and the peeling follows.',
        ],
      },
      {
        h2: 'Colour that has gone flat and uneven',
        paras: [
          'Compare a sheltered area — under the porch roof, behind a shrub — with an exposed elevation. If there is an obvious difference in depth and tone, UV has taken the pigment. Beyond the look, faded coatings are usually thin coatings, and thin coatings protect less.',
        ],
      },
      {
        h2: 'Caulk lines that have opened up',
        paras: [
          'Look where trim meets siding, around window and door frames, and at any butt joint. Caulk that has shrunk, split or pulled away is an open route for water into the wall. Re-caulking is a routine part of an exterior repaint, and it is one of the highest-value things done on the whole job.',
          'If you are seeing two or more of these on your home, it is worth having someone look at it. We give free written quotes across Upper Marlboro and Southern Maryland — call (240) 981-4472.',
        ],
      },
    ],
  },
  {
    slug: 'painting-and-drywall-faq',
    legacyPath: '/2026/07/30/painting-drywall-faq/',
    title: 'Painting and drywall FAQ: straight answers from a Maryland contractor',
    metaTitle: 'Painting & Drywall FAQ | Upper Marlboro, MD | ARM Premium Painting',
    metaDescription:
      'How long does paint take to dry? Can you match my texture? Do I need primer? Honest answers to the questions Southern Maryland homeowners ask us most.',
    date: '2026-07-30',
    updated: '2026-08-21',
    category: 'Homeowner guides',
    service: 'drywall-install-repair',
    excerpt:
      'The questions we get asked on nearly every walkthrough, answered without the sales gloss.',
    body: [
      {
        h2: 'Do I really need primer?',
        paras: [
          'Sometimes. Over a sound, previously painted surface in a similar colour, a quality paint will do the job on its own. You do need primer over bare drywall, over patches and repairs, over bare or knotty wood, over glossy surfaces, and when covering a strong colour with a much lighter one.',
          'Anyone who tells you primer is always necessary is padding the quote. Anyone who tells you it never is has not repainted enough dark red walls.',
        ],
      },
      {
        h2: 'Can you match my wall texture?',
        paras: [
          'Usually. Orange peel and knockdown are the two most common textures in Maryland homes and both are routinely matchable. Heavier hand-applied textures and skip trowel are harder, and occasionally the honest answer is that skimming and re-texturing the whole wall will look better than trying to blend a patch into it.',
        ],
      },
      {
        h2: 'How long before I can put furniture back?',
        paras: [
          'Dry to the touch and fully cured are different things. Most interior latex coatings are touch-dry within a couple of hours and recoatable the same day, but they continue hardening for a couple of weeks.',
          'Practically: furniture back against the walls after 24 hours, but avoid pushing anything hard against fresh paint or taping to it for the first week or so.',
        ],
      },
      {
        h2: 'Why does my ceiling stain keep coming back?',
        paras: [
          'Because the water is still getting in, or because the stain was painted over with a standard coating instead of being sealed. Tannin and water stains bleed straight through latex. They need a stain-blocking primer over dry, sound material — and the leak needs fixing first.',
        ],
      },
      {
        h2: 'Should I use flat or something with a sheen?',
        paras: [
          'Flat hides surface imperfections better, which is why builders use it and why ceilings are almost always flat. It also cleans badly. In hallways, stairwells, kids’ rooms and kitchens, an eggshell or satin will survive daily life far better and is usually the single best upgrade you can make over builder-grade flat.',
          'Have a question that is not here? Call us on (240) 981-4472 and ask.',
        ],
      },
    ],
  },
  {
    slug: 'interior-painting-upper-marlboro-md',
    legacyPath: '/2026/07/07/interior-painting-in-upper-marlboro-md-a-fresh-flawless-finish/',
    title: 'Interior painting in Upper Marlboro, MD: what a flawless finish takes',
    metaTitle: 'Interior Painting in Upper Marlboro, MD | ARM Premium Painting',
    metaDescription:
      'What actually goes into an interior repaint in Upper Marlboro — prep, protection, cut lines and clean-up. Free quotes: (240) 981-4472.',
    date: '2026-07-07',
    updated: '2026-08-11',
    category: 'Interior painting',
    area: 'upper-marlboro',
    service: 'interior-painting',
    excerpt:
      'The visible part of an interior repaint is the last few hours of it. Here is what happens before that.',
    body: [
      {
        h2: 'Protection comes before anything else',
        paras: [
          'Before a lid comes off, furniture is moved to the centre of the room and wrapped, floors are covered properly — not with a bedsheet — and anything that stays gets masked. In an occupied Upper Marlboro home this is what makes the difference between a project you can live through and one you cannot.',
        ],
      },
      {
        h2: 'Prep is most of the job',
        paras: [
          'Nail pops get set and filled. Hairline cracks get bridged rather than skimmed over. Old glossy trim is de-glossed and sanded so the new coating has something to grip. Patches get spot-primed so they do not flash through the finish as dull spots.',
          'This stage takes longer than painting does. It is also the entire reason one repaint still looks right in ten years and another looks tired in three.',
        ],
      },
      {
        h2: 'The lines are where the craft shows',
        paras: [
          'Wall to ceiling, wall to trim, and any colour change get cut in by hand. On a two-storey stairwell — common in the newer Upper Marlboro developments — that means proper access equipment rather than a ladder balanced on a stair tread.',
        ],
      },
      {
        h2: 'And then it gets cleaned',
        paras: [
          'Furniture goes back where it came from, floors are vacuumed, hardware is refitted, and we walk the rooms with you before we call it finished. Anything you flag gets fixed before we leave.',
          'Planning an interior repaint in Upper Marlboro? Call (240) 981-4472 for a free written quote.',
        ],
      },
    ],
  },
  {
    slug: 'interior-painting-millersville-md',
    legacyPath: '/2026/06/25/interior-painting-millersville-md/',
    title: 'Interior painting in Millersville, MD: choosing finishes that last',
    metaTitle: 'Interior Painting in Millersville, MD | ARM Premium Painting',
    metaDescription:
      'Interior painting in Millersville, MD — how to choose sheens, colours and coatings that survive family life. Free quotes: (240) 981-4472.',
    date: '2026-06-25',
    updated: '2026-08-11',
    category: 'Interior painting',
    area: 'millersville',
    service: 'interior-painting',
    excerpt:
      'Millersville homes span several decades of construction. The right interior specification depends on which one you have.',
    body: [
      {
        h2: 'Older ranchers and split-levels',
        paras: [
          'The original trim in Millersville’s older housing is often oil-based and glossy. Painting straight over it with a modern water-based enamel without de-glossing and sanding is the most common cause of trim paint that peels off in strips a year later.',
          'Done properly — sanded, cleaned, bonding-primed — a modern hybrid enamel gives you a harder, better-looking finish than the original ever had.',
        ],
      },
      {
        h2: 'Nineties colonials',
        paras: [
          'These are usually straightforward, and the main decision is sheen rather than preparation. Builder flat looks good on day one and stops cleaning up by year two. Moving hallways, stairwells and children’s bedrooms to an eggshell or satin is a small cost difference and a large practical one.',
        ],
      },
      {
        h2: 'Choosing colour in a real room',
        paras: [
          'Colour behaves differently depending on your light, your ceiling height and what your floors are doing. A grey that reads warm in a south-facing room can go distinctly blue on a north wall.',
          'Put samples on the actual wall, look at them in the morning and in the evening, and give it a day before deciding. We would rather spend an extra week on that than repaint a room twice.',
        ],
      },
      {
        h2: 'Get a quote',
        paras: [
          'We work throughout Millersville and Anne Arundel County. Call (240) 981-4472 for a free written quote with scope, materials and timeline set out clearly.',
        ],
      },
    ],
  },
  {
    slug: 'exterior-painting-upper-marlboro-md',
    legacyPath: '/2026/06/18/exterior-painting-transformation-upper-marlboro-md/',
    title: 'Exterior painting in Upper Marlboro, MD: preparing for Maryland weather',
    metaTitle: 'Exterior Painting in Upper Marlboro, MD | ARM Premium Painting',
    metaDescription:
      'How to prepare an Upper Marlboro exterior so the finish survives humid summers and freeze-thaw winters. Free quotes: (240) 981-4472.',
    date: '2026-06-18',
    updated: '2026-08-11',
    category: 'Exterior painting',
    area: 'upper-marlboro',
    service: 'exterior-painting',
    excerpt:
      'Maryland gives an exterior humid summers, real freeze-thaw winters and unshaded sun. The preparation has to answer all three.',
    body: [
      {
        h2: 'Wash first, always',
        paras: [
          'Pollen, mildew, chalk and dirt all prevent adhesion. Every exterior we do starts with a thorough wash, and shaded north and east elevations get treated for mildew rather than simply rinsed. A coating applied over an unwashed wall is a coating with a scheduled failure date.',
        ],
      },
      {
        h2: 'Scrape back to sound material',
        paras: [
          'Anything loose comes off. That means back to a firm edge — not feathered over — and bare spots spot-primed before topcoat. This is slow work and it is the part most often skipped by a low quote.',
        ],
      },
      {
        h2: 'Seal the routes water uses',
        paras: [
          'Opened caulk joints around windows, doors and trim are where water gets into a wall, and Maryland gives it plenty of chances. Re-caulking is part of a proper exterior scope, not an extra.',
          'We also flag soft trim, damaged fascia and failing sills at the walkthrough. Painting over rot hides it for exactly one season.',
        ],
      },
      {
        h2: 'Then watch the weather',
        paras: [
          'Surface temperature and dew point decide whether a coat can go on, not the calendar. We plan around them. It occasionally costs a day; it saves a repaint.',
          'Free exterior quotes across Upper Marlboro and Southern Maryland — call (240) 981-4472.',
        ],
      },
    ],
  },
  {
    slug: 'exterior-staining-upper-marlboro-md',
    legacyPath: '/2026/07/23/exterior-staining-upper-marlboro-md/',
    title: 'Exterior staining in Upper Marlboro, MD: stain, sealer or paint?',
    metaTitle: 'Exterior Staining in Upper Marlboro, MD | ARM Premium Painting',
    metaDescription:
      'When to stain, when to seal and when to paint exterior timber in Upper Marlboro, MD. Practical guidance from a licensed contractor.',
    date: '2026-07-23',
    updated: '2026-08-11',
    category: 'Exterior painting',
    area: 'upper-marlboro',
    service: 'exterior-painting',
    excerpt:
      'Three products, three different jobs. Choosing the wrong one is the most common reason exterior timber fails early.',
    body: [
      {
        h2: 'Clear sealer',
        paras: [
          'Protects against moisture but gives you almost nothing against UV. On a shaded fence or a covered porch it can be a reasonable choice. On a full-sun deck it will let the timber grey underneath while still looking sealed.',
        ],
      },
      {
        h2: 'Semi-transparent stain',
        paras: [
          'The usual right answer for decks and exposed timber. It carries enough pigment to block UV while still letting the grain show, and it wears by fading rather than peeling — which means the next maintenance coat is a wash and recoat, not a strip.',
        ],
      },
      {
        h2: 'Solid stain and paint',
        paras: [
          'Solid stain gives the most UV protection and the most colour choice, and it is a good option for fencing, railings and vertical siding like T1-11.',
          'Paint on a horizontal walking surface is where people get into trouble. It sits on top rather than penetrating, traps moisture underneath, and peels. Vertical surfaces are a different conversation; deck boards are not.',
        ],
      },
      {
        h2: 'Preparation decides the outcome',
        paras: [
          'Whichever you choose, the surface has to be clean, brightened and dry. Grey, UV-damaged surface fibres have to come off or the new coat bonds to dead wood and lifts with it.',
          'Not sure which your timber needs? Call (240) 981-4472 and we will come and look at it.',
        ],
      },
    ],
  },
  {
    slug: 'siding-sealing-and-staining-odenton-md',
    legacyPath: '/2026/07/16/siding-sealing-staining-odenton-md/',
    title: 'Siding sealing and staining in Odenton, MD',
    metaTitle: 'Siding Sealing & Staining in Odenton, MD | ARM Premium Painting',
    metaDescription:
      'Sealing and staining siding in Odenton, MD — T1-11, cedar and engineered wood. What preparation each one needs. Free quotes: (240) 981-4472.',
    date: '2026-07-16',
    updated: '2026-08-11',
    category: 'Exterior painting',
    area: 'odenton',
    service: 'exterior-painting',
    excerpt:
      'Wood and wood-composite siding needs a different approach from vinyl or fibre cement. Here is what each substrate wants.',
    body: [
      {
        h2: 'T1-11 and plywood siding',
        paras: [
          'Common on garages, sheds and older homes around Odenton. The grooves and the exposed end grain at the bottom edge are where it fails first, because that is where water sits.',
          'It wants a solid or semi-transparent stain rather than a film-forming paint, and the bottom edge needs particular attention — including making sure it is not in contact with soil or mulch.',
        ],
      },
      {
        h2: 'Cedar and natural timber',
        paras: [
          'Cedar carries tannins that will bleed through a light-coloured coating if it is not sealed with a stain-blocking primer first. Those brown streaks appearing through fresh white trim a month after painting are almost always this.',
        ],
      },
      {
        h2: 'Engineered wood siding',
        paras: [
          'Widely used on the newer Odenton developments. It performs well when the coating is intact and badly once water gets into a cut edge or an unsealed joint. Keeping the caulk lines and the bottom edges maintained matters more here than on almost any other substrate.',
        ],
      },
      {
        h2: 'How often',
        paras: [
          'Stained siding in this climate typically needs attention every three to five years depending on exposure. Catching it while the coating is still intact turns a strip-and-restart into a wash and recoat.',
          'Serving Odenton and Anne Arundel County — call (240) 981-4472 for a free quote.',
        ],
      },
    ],
  },
  {
    slug: 'deck-refinishing-crofton-md',
    legacyPath: '/2026/07/15/deck-refinishing-in-crofton-md-bringing-an-outdoor-space-back-to-life/',
    title: 'Deck refinishing in Crofton, MD: bringing an outdoor space back to life',
    metaTitle: 'Deck Refinishing in Crofton, MD | ARM Premium Painting',
    metaDescription:
      'Restoring a weathered deck in Crofton, MD — washing, brightening, repairs and the right stain. Free quotes: (240) 981-4472.',
    date: '2026-07-15',
    updated: '2026-08-11',
    category: 'Exterior painting',
    area: 'crofton',
    service: 'exterior-painting',
    excerpt:
      'A grey, splintering deck is usually restorable. What it needs is the right sequence, in the right order.',
    body: [
      {
        h2: 'Wash and brighten',
        paras: [
          'Under Crofton’s mature tree canopy, decks pick up mildew and organic staining as well as UV damage. Washing removes the surface dirt; a brightener neutralises the cleaner and lifts the greyed surface fibres so the timber underneath can take stain properly.',
        ],
      },
      {
        h2: 'Fix the structure before the finish',
        paras: [
          'Loose boards get secured, popped fasteners are reset, and split or soft boards are flagged for replacement. There is no point staining a board that needs to come out.',
          'It is also worth checking the ledger connection and the stair stringers while everything is exposed — a refinish is the natural moment to catch a structural problem.',
        ],
      },
      {
        h2: 'Sand where it matters',
        paras: [
          'Not every deck needs sanding, but handrails do. Anywhere hands go should be smooth, and raised grain after washing is what causes splinters.',
        ],
      },
      {
        h2: 'Stain in the right conditions',
        paras: [
          'The timber has to be genuinely dry — usually a couple of days after washing — and it should not go on in full midday sun, which flashes the stain before it can penetrate. Early morning or late afternoon gives a far better result.',
          'Deck looking tired? We cover Crofton and Anne Arundel County. Call (240) 981-4472.',
        ],
      },
    ],
  },
  {
    slug: 'vaulted-ceiling-drywall-repair-upper-marlboro',
    legacyPath: '/2026/07/21/vaulted-ceiling-drywall-repair-door-painting-upper-marlboro-review/',
    title: 'Vaulted ceiling drywall repair and door painting in Upper Marlboro',
    metaTitle: 'Vaulted Ceiling Drywall Repair in Upper Marlboro, MD | ARM',
    metaDescription:
      'Repairing and repainting vaulted ceilings and interior doors in Upper Marlboro, MD — access, texture matching and finish. Free quotes: (240) 981-4472.',
    date: '2026-07-21',
    updated: '2026-08-11',
    category: 'Drywall',
    area: 'upper-marlboro',
    service: 'drywall-install-repair',
    excerpt:
      'High ceilings make an ordinary repair a different job — mostly because of access, and because raking light shows everything.',
    body: [
      {
        h2: 'Access is half the work',
        paras: [
          'A vaulted ceiling repair needs proper staging, not an extension ladder leaned against a sloping surface. Setting up correctly takes time and it is the reason a high-ceiling repair costs more than the same patch at eight feet — it is also the reason it is safe and the finish is even.',
        ],
      },
      {
        h2: 'Raking light is unforgiving',
        paras: [
          'Vaulted ceilings usually have a window throwing light along the surface at a shallow angle, and that light finds every ridge and every under-sanded edge. A patch that would be invisible on a flat wall can stand out clearly here.',
          'That means feathering the compound much wider than the hole suggests, and sanding genuinely flat rather than merely smooth. On some ceilings the right answer is a skim over the whole plane.',
        ],
      },
      {
        h2: 'Match the texture, then prime',
        paras: [
          'Orange peel and knockdown both need matching to the surrounding surface, and the repair must be primed before topcoat or it will flash as a dull patch under that same raking light.',
        ],
      },
      {
        h2: 'Doors, while we are there',
        paras: [
          'Interior doors are a small job with a large visual return. Removed, de-glossed, sanded and finished with a proper enamel, they stop looking like builder doors. Hardware comes off rather than being cut around.',
          'Ceiling repair or door refinishing in Upper Marlboro? Call (240) 981-4472.',
        ],
      },
    ],
  },
  {
    slug: 'when-to-book-exterior-painting-in-maryland',
    legacyPath: '',
    title: 'When to book exterior painting in Maryland — and when to wait for spring',
    metaTitle: 'When to Book Exterior Painting in Maryland | ARM Premium Painting',
    metaDescription:
      'Surface temperature, dew point and daylight decide whether an exterior coat will hold — not the calendar. How to time an exterior repaint in Southern Maryland.',
    date: '2026-08-25',
    updated: '2026-08-25',
    category: 'Exterior painting',
    service: 'exterior-painting',
    excerpt:
      'The workable window is longer than most people think and shorter than most contractors admit. Here is how we actually decide.',
    body: [
      {
        h2: 'The calendar is the wrong thing to look at',
        paras: [
          'People ask us in August whether it is "too late" for an exterior, and in April whether it is "too early". Neither question has a date-based answer. What decides whether a coat of paint will bond and cure properly is the temperature of the surface it goes onto, the dew point, and how many hours of drying it gets before the evening damp arrives.',
          'A 55°F afternoon in late October with low humidity and a south-facing wall in full sun is a better painting day than a muggy 80°F morning in July when the dew point is sitting at 72 and the siding has not dried out from overnight.',
        ],
      },
      {
        h2: 'What we actually check',
        paras: [
          'Surface temperature, not air temperature. Modern coatings are commonly rated down to 35–50°F depending on the product, and that rating is about the surface. A shaded north elevation can sit ten degrees below the air on the same afternoon.',
          'Dew point. If the surface is within a few degrees of the dew point, moisture is condensing on it — and paint applied over that will not bond. This is the number that quietly ruins more autumn exteriors than cold does.',
          'Remaining daylight. A coat needs to be dry to the touch before the temperature drops and the damp comes down in the evening. In November that means finishing earlier in the day than the light suggests.',
        ],
      },
      {
        h2: 'The honest seasonal picture in Southern Maryland',
        paras: [
          'Late spring through to early autumn is the widest window, and it is when we do most exterior work. Through October the window narrows but stays workable on the right days — we simply start later in the morning and finish earlier in the afternoon.',
          'By late November we are into days where only a few hours are genuinely usable, and we would rather hold your project to spring than squeeze it in. A rushed coat looks identical in December and starts failing in March, and we are the ones who have to come back and fix it under the warranty.',
        ],
      },
      {
        h2: 'What that means if you are thinking about booking',
        paras: [
          'If your exterior is on the list for this year, getting a walkthrough booked now is worth doing — not because of pressure, but because the number of workable days between here and the end of the season is finite, and they fill up.',
          'If we look at your property and think it is better held to spring, we will say so. That is not us turning work away; it is us not wanting to warranty a finish that went on in the wrong conditions.',
          'Either way the walkthrough and the written quote are free. Call (240) 981-4472 and we will come and look at it.',
        ],
      },
    ],
  },
];

export const postBySlug = (slug: string) => posts.find((p) => p.slug === slug);
export const postSlugs = posts.map((p) => p.slug);
export const sortedPosts = [...posts].sort((a, b) => (a.date < b.date ? 1 : -1));
