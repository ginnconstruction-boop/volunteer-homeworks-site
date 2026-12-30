import type { Metadata } from "next";

export const site = {
  name: "Volunteer Homeworks",
  url: "https://www.volunteerhomeworks.com",
  phone: "615-613-5169",
  tel: "tel:+16156135169",
  email: "volunteerhomeworks@gmail.com",
  hours: "Monday to Friday, 8 AM to 5 PM",
};

export const nav = [
  { href: "/services", label: "Services" },
  { href: "/instant-estimate", label: "Prices" },
  { href: "/service-area", label: "Service area" },
  { href: "/blog", label: "Advice" },
  { href: "/about", label: "About" },
];

export function meta(title: string, description: string, path: string): Metadata {
  // Long titles drop the business name so Google is less likely to cut them off.
  return { title: title.length > 38 ? { absolute: title } : title, description, alternates: { canonical: path }, openGraph: { title, description, url: path, siteName: site.name, locale: "en_US", type: "website", images: [{ url: "/share.png", width: 1200, height: 630, alt: "Volunteer Homeworks. Small repairs in Hendersonville, Nashville and Middle Tennessee. 615-613-5169." }] } };
}

export type Service = {
  slug: string; name: string; title: string; description: string; h1: string; intro: string;
  jobs: string[]; noticing: { heading: string; body: string[] }; send: string[]; limits: string; limitsHeading?: string;
  faq: { q: string; a: string }[]; related: string[];
  quoteTowns?: string[]; // set = the page has its own price quote form and names these towns
};

export const services: Service[] = [
  {
    slug: "drywall-repair",
    name: "Drywall repair",
    title: "Drywall Repair in Hendersonville & Nashville, TN",
    description: "Holes, dents, cracks and popped nails patched and finished ready for paint. Small drywall repairs in Hendersonville, Nashville and nearby towns.",
    h1: "Drywall repair, from nail holes to doorknob holes",
    intro: "A good patch disappears. That takes the right backing, thin coats of compound with drying time between them, and sanding that blends past the edges of the damage.",
    jobs: ["Doorknob holes and dents", "Nail holes and screw pops", "Cracks at seams and corners", "Damaged corner bead", "Holes left by old anchors and shelves", "Small ceiling patches"],
    noticing: {
      heading: "Find the cause before you patch",
      body: [
        "A brown stain or soft spot means water got in. The leak has to be fixed and the wall has to dry first, or the patch will fail.",
        "A thin crack above a door is often seasonal movement. A crack that keeps growing, or a door that has also started to stick, deserves a closer look before anyone covers it up.",
        "Texture matters too. Matching an older ceiling or wall texture is part of the repair, so mention it when you describe the job.",
      ],
    },
    send: ["A photo from a few steps back and one up close", "Something for scale, such as a coin or tape measure", "Whether the wall is smooth or textured", "Whether you have leftover paint"],
    limits: "We don’t repair the plumbing or roof leak behind a wet wall. Have that fixed first, then we can close the wall up.",
    faq: [
      { q: "Can a small drywall repair be finished in one visit?", a: "Sometimes. Compound has to dry between coats, so larger patches often need a second visit. We’ll tell you which to expect once we’ve seen the damage." },
      { q: "Will the patch show after painting?", a: "Fresh paint over one spot can look different even when the patch is smooth. Painting corner to corner usually hides it best." },
    ],
    related: ["door-trim-repair", "rental-turnover-repairs"],
  },
  {
    slug: "door-trim-repair",
    name: "Door and trim repair",
    title: "Door & Trim Repair in Hendersonville & Nashville",
    description: "Sticking doors, loose hinges, latches that won’t catch, and damaged baseboards or trim. Small carpentry repairs in Hendersonville and Nashville.",
    h1: "Doors that close and trim that sits tight",
    intro: "Most sticking doors don’t need replacing. A loose top hinge, a strike plate that’s a little off or a swollen edge is usually the reason, and each one is a small repair.",
    jobs: ["Doors that stick, drag or swing open", "Loose hinges and stripped screw holes", "Latches that don’t catch", "Knob and handle replacement", "Loose or damaged baseboard", "Door casing and window trim repairs", "Cabinet door and hinge adjustments"],
    noticing: {
      heading: "What a sticking door is telling you",
      body: [
        "Rubbing at the top corner on the latch side often points to a loose top hinge. Longer screws that reach the framing can fix it.",
        "A door that only sticks in summer is probably swelling with humidity. It helps to wait for the worst of it before trimming, so the door isn’t loose in January.",
        "Several doors going out of line at once can mean the house is moving. That’s a question for a foundation specialist, not a planer.",
      ],
    },
    send: ["A photo of the whole door, closed", "A close photo of where it rubs or misses", "For trim, the height and a photo of the profile", "How many doors or rooms are on the list"],
    limits: "We adjust and repair existing doors and trim. Structural changes, such as moving or widening an opening, are outside what we do.",
    faq: [
      { q: "Can you match my existing trim?", a: "Common profiles are usually easy to find. Older or custom trim can take some hunting, so a photo with a tape measure across it helps." },
      { q: "Is it worth fixing several doors at once?", a: "Yes. The tools are the same for each one, so it makes sense to walk the house and list every door that sticks or won’t latch." },
    ],
    related: ["drywall-repair", "caulking-weatherproofing"],
  },
  {
    slug: "deck-fence-gate-repair",
    name: "Deck, fence and gate repair",
    title: "Deck, Fence & Gate Repair in Hendersonville, TN",
    description: "Loose deck boards, sagging gates, wobbly pickets and popped fasteners. Small outdoor repairs in Hendersonville, Nashville and nearby towns.",
    h1: "Small deck, fence and gate repairs",
    intro: "Outdoor wood takes a beating here: wet springs, hot summers, and freezes in between. Swapping a few bad boards early is a far smaller job than waiting for the damage to spread.",
    jobs: ["Single deck board replacement", "Popped nails and loose fasteners", "Gates that sag or won’t latch", "Loose or broken fence pickets", "Split or missing rails on a fence", "Loose stair treads"],
    noticing: {
      heading: "A quick deck check you can do yourself",
      body: [
        "Press a screwdriver into the wood near the posts, stairs and house. If it sinks in easily, the wood is rotting.",
        "Lean on the railing. It shouldn’t move. If it does, keep people away from it until it’s repaired.",
        "Look underneath where the deck meets the house. Rust, gaps or missing bolts there are serious, and the deck should stay empty until someone qualified has looked at it.",
      ],
    },
    send: ["A photo of the whole deck, fence or gate", "Close photos of each bad board or post", "A rough count of boards or pickets", "How high the deck sits off the ground"],
    limits: "We handle small repairs, not new decks or structural rebuilding. If posts, beams or the connection to the house are failing, you need a deck contractor, and we’ll say so.",
    faq: [
      { q: "Why does my gate sag?", a: "Usually the hinge post has leaned, the hinges have loosened, or the gate has no diagonal brace. A brace and new hardware fix many of them." },
      { q: "Will new boards match the old ones?", a: "Not at first. New wood is brighter and takes time to weather. If the match matters to you, plan to clean and stain the whole surface." },
    ],
    related: ["caulking-weatherproofing", "door-trim-repair"],
  },
  {
    slug: "caulking-weatherproofing",
    name: "Caulking and weatherproofing",
    title: "Caulking & Weatherproofing in Hendersonville, TN",
    description: "Old caulk removed and replaced around tubs, sinks, windows and trim, plus door weatherstripping. Hendersonville, Nashville and nearby towns.",
    h1: "Caulking and weatherproofing that keeps water out",
    intro: "Caulk is a small thing that protects expensive things. When it cracks or pulls away, water gets behind the tub, the trim or the siding, and that’s where the real repair bill starts.",
    jobs: ["Tub, shower and sink caulk", "Backsplash and countertop joints", "Window and door trim, inside and out", "Gaps in exterior trim", "Weatherstripping on exterior doors", "Door sweeps and thresholds"],
    noticing: {
      heading: "When caulk needs replacing, not another layer",
      body: [
        "New caulk doesn’t stick well to old caulk. The old bead should come out and the joint should be clean and dry before a new one goes in.",
        "Black spots that return after cleaning are often growing behind the bead, so scrubbing the surface won’t solve it.",
        "If tile moves or the wall feels soft when you press it, water has already been getting in. Caulk alone won’t fix that.",
      ],
    },
    send: ["A photo of the whole tub, window or door", "A close photo of the worst spot", "Roughly how many feet or how many windows", "Whether you’ve seen water or a draft there"],
    limits: "We seal gaps and joints that are reachable from the ground or a short ladder. We don’t do roofing, siding replacement or mold removal.",
    faq: [
      { q: "How long before I can use the shower?", a: "It depends on the product. Many need about a day, and the tube gives the exact time. Plan the visit for when you can use another shower." },
      { q: "When is the best time for outside caulking?", a: "On a dry day within the temperature range on the product label. Spring and fall usually suit it well here." },
    ],
    related: ["door-trim-repair", "deck-fence-gate-repair"],
  },
  {
    slug: "shelf-mirror-hardware-installation",
    name: "Shelf, mirror and hardware installation",
    title: "Shelf & Mirror Hanging in Hendersonville & Nashville",
    description: "Shelves, mirrors, curtain rods, towel bars and grab bars mounted level and into solid backing. Hendersonville, Nashville and nearby towns.",
    h1: "Shelves, mirrors and hardware, mounted to stay put",
    intro: "What holds something to the wall is behind the wall. We look for studs first, choose anchors for the weight when there isn’t one, and check that it’s level before the last screw goes in.",
    jobs: ["Floating and bracket shelves", "Heavy mirrors and artwork", "Curtain rods and blinds", "Towel bars and hooks", "Grab bars", "Cabinet knobs and pulls", "Closet shelving"],
    noticing: {
      heading: "What decides how it gets mounted",
      body: [
        "Weight comes first, including what will sit on the shelf. A shelf of books weighs much more than the shelf itself.",
        "A grab bar has to hold a person, so it needs solid framing or a mount made for that load. A towel bar is never a substitute.",
        "Tile, brick and plaster each need different bits and anchors. Tell us what the wall is made of if you know.",
      ],
    },
    send: ["A photo of the wall and the item", "The item’s size and weight, or a link to it", "What the wall is made of, if you know", "The height you’d like"],
    limits: "Please have the item on hand before the visit. Lights and ceiling fans have their own page.",
    faq: [
      { q: "Do you supply the shelves or hardware?", a: "Tell us what you have in mind when you send your list. It’s usually easiest when you’ve picked the item you like, and we can talk through anchors and brackets." },
      { q: "Can you mount on tile?", a: "Often, yes. There’s always some risk of a tile cracking, so we’ll talk about placement and any spare tile before drilling." },
    ],
    related: ["tv-mounting", "drywall-repair"],
  },
  {
    slug: "tv-mounting",
    name: "TV mounting",
    title: "TV Mounting in Hendersonville & Nashville, TN",
    description: "TVs mounted level and into solid backing on drywall, brick or stone. Fixed, tilting and full-motion mounts. Hendersonville, Nashville and nearby towns.",
    h1: "TV mounting, level and solidly fixed",
    intro: "A TV on the wall is only as good as what the bracket is screwed into. We find the framing, set the height with you and check for level before the screen goes up.",
    jobs: ["Fixed, tilting and full-motion mounts", "Mounting on drywall over wood studs", "Mounting on brick or stone", "Cord covers that run down the wall and can be painted", "Shelves for a soundbar or cable box", "Taking down an old mount and patching the holes"],
    noticing: {
      heading: "Settle these before you buy the mount",
      body: [
        "Match the mount to the TV. The TV’s manual lists its weight and its VESA size, which is the spacing of the bolt holes on the back. The mount has to cover both.",
        "Sit where you’ll watch from and pick the height. The middle of the screen near seated eye level is comfortable for most people, and that’s often lower than expected.",
        "Over a fireplace is harder on the neck and the TV. Run the fire for an hour and feel the wall where the screen would go. If it’s hot to the touch, pick another wall, and check the TV’s manual for its temperature limit.",
      ],
    },
    send: ["The TV’s size and model", "A link to the mount, if you have one", "A photo of the whole wall", "What the wall is made of, if you know"],
    limitsHeading: "Before the visit",
    limits: "Please have the TV and the mount on hand. If the TV is bigger than 75 inches, or it’s going on brick or stone, send us a photo first so we can plan for it.",
    faq: [
      { q: "Do I need to buy the mount?", a: "It’s easiest if you do. Send us the link before you open the box, and we’ll check it against your TV and your wall." },
      { q: "Can you mount a TV where there’s no stud?", a: "It depends on the wall, the TV and the mount. A heavy TV or a full-motion arm needs solid framing or masonry behind it. If your spot doesn’t have that, we’ll talk about moving it over or using a wider bracket." },
    ],
    related: ["shelf-mirror-hardware-installation", "drywall-repair"],
  },
  {
    slug: "rental-turnover-repairs",
    name: "Rental turnover repairs",
    title: "Rental Turnover Repairs in Hendersonville & Nashville",
    description: "Move-out repair lists handled together: wall patches, doors, caulk and hardware. For landlords and sellers in Hendersonville and Nashville.",
    h1: "Rental turnover repairs, one list at a time",
    intro: "Between tenants, every small repair stands between you and the next lease. Send the whole move-out list at once so the work can be planned in the right order.",
    jobs: ["Wall patches and nail holes", "Doors, latches and knobs", "Blinds and curtain rods", "Tub, sink and counter caulk", "Loose cabinet doors and pulls", "Baseboard and trim touch-ups", "Painting and touch-ups", "Worn lights, faucets and toilets"],
    noticing: {
      heading: "The order that saves a second trip",
      body: [
        "Start with anything that affects safety or keeps weather out. Then do wall and trim repairs, because they make dust.",
        "Painting comes after patching, and cleaning comes last. Booking the cleaners first is a common way to pay for cleaning twice.",
        "Take dated photos before any work begins. They help with your records and make the repair list easier to describe.",
      ],
    },
    send: ["Your move-out list, even if it’s rough", "A few photos of each room", "The date the unit has to be ready", "How to get in: lockbox, manager or tenant"],
    limits: "We cover small repairs and swap worn fixtures for new ones in the same place. New wiring, new plumbing, and heating and cooling work should go to someone licensed for it.",
    faq: [
      { q: "Can you work from an inspection report?", a: "Yes. Send the report or the repair list, and we’ll tell you which items we can take on and which need a different trade." },
      { q: "Do you help sellers get ready to list?", a: "Yes. The list is much the same: patched walls, doors that latch, clean caulk and tight hardware." },
    ],
    related: ["drywall-repair", "caulking-weatherproofing"],
  },
  {
    slug: "junk-removal",
    name: "Junk removal and haul-away",
    title: "Junk Removal & Haul-Away in Hendersonville, TN",
    description: "Old furniture, garage clutter, yard debris and leftover building material hauled away. Send photos for a price in Hendersonville, Gallatin and nearby.",
    h1: "Junk and trash, hauled away",
    intro: "Got a pile that needs to go? Tell us what it is, send a few photos and we’ll give you a price. If it’s easier to talk, call.",
    jobs: ["Old furniture and mattresses", "Garage, shed and attic clean-outs", "Things left behind after a move or a tenant", "Brush, limbs and yard debris", "Old fence panels, deck boards and trim", "Leftover building material"],
    noticing: {
      heading: "What sets the price",
      body: [
        "Space comes first. How much of the truck or trailer your pile fills matters more than how many pieces are in it.",
        "Weight comes next. Concrete, dirt, shingles and wet wood are heavy for their size, and disposal sites often charge by the ton.",
        "Then there’s the carry. A pile by the driveway is quicker to load than the same pile up a flight of stairs or behind a fence.",
      ],
    },
    send: ["A photo of the whole pile from a few steps back", "A photo of anything large or heavy", "Where it is, such as the garage, the yard or upstairs", "Any stairs, gates or tight turns on the way out", "Your town or neighborhood"],
    limitsHeading: "What we can’t take",
    limits: "No paint, solvents, fuel, pesticides, propane tanks, asbestos or medical waste. Your county can tell you where to take those. Ask us first about tires, electronics, and anything with refrigerant in it, such as a fridge or window air conditioner.",
    faq: [
      { q: "Can you price it from photos?", a: "Usually, if they show the whole pile. If there’s more behind it or underneath, say so, because that can change the price." },
      { q: "Do I need to sort it first?", a: "Just keep paint, chemicals and anything you want to keep well away from the pile. It helps to know if there’s metal, wood or yard debris in the mix." },
      { q: "Can you haul things away on the same visit as a repair?", a: "Ask when you send your list. Mention both, and include photos of the repair and the pile." },
    ],
    related: ["rental-turnover-repairs", "deck-fence-gate-repair"],
    quoteTowns: ["Hendersonville", "Gallatin", "White House"], // Nashville areas need a Metro hauling permit first (Metro Code 10.20.100)
  },
  {
    slug: "interior-painting",
    name: "Interior painting",
    title: "Interior Painting in Hendersonville & Nashville, TN",
    description: "One wall, one room or a few. Prep, patching and painting for small interior jobs in Hendersonville, Nashville and nearby towns.",
    h1: "Interior painting, from one wall to a few rooms",
    intro: "Most of a good paint job happens before the can is open. Filling, sanding, cleaning and taping decide how the finish looks a year from now.",
    jobs: ["Accent walls", "Bedrooms, bathrooms and hallways", "Ceilings at standard height", "Baseboards, doors and trim", "Touch-ups after a drywall patch", "Move-out repainting"],
    noticing: {
      heading: "What changes the size of the job",
      body: [
        "Going from dark to light usually takes a primer or an extra coat. So does covering stains, smoke or bare patches.",
        "Trim, doors and ceilings are separate surfaces with their own paint and prep. Decide early whether they’re part of the job.",
        "Sheen matters. Flat paint hides wall flaws but marks easily, while satin and semi-gloss clean up better and show every bump.",
      ],
    },
    send: ["Rough length, width and ceiling height", "A photo of each wall", "The color now and the color you want", "Whether the room will be empty or furnished"],
    limits: "We paint interiors with ordinary ceiling heights. Tall stairwells, whole-house exteriors and cabinet refinishing are better suited to a painting company.",
    faq: [
      { q: "Do I need to empty the room?", a: "It helps. Move out small and breakable things, and tell us about heavy furniture ahead of time so we can plan to work around it." },
      { q: "How much paint does a room need?", a: "The label on the can gives the coverage per gallon. Measure the walls, then allow for two coats. Send us the measurements and we can work it out with you." },
    ],
    related: ["drywall-repair", "door-trim-repair"],
  },
  {
    slug: "ceiling-fan-light-replacement",
    name: "Ceiling fan and light replacement",
    title: "Ceiling Fan & Light Replacement, Hendersonville TN",
    description: "Swap an old ceiling fan or light fixture for a new one in the same spot. Hendersonville, Nashville and nearby towns.",
    h1: "Ceiling fan and light fixture replacement",
    intro: "A new fan or light changes a room in one visit. We replace fixtures where one already exists, using the wiring that’s there.",
    jobs: ["Old ceiling fan to new ceiling fan", "Wobbling or noisy fan replacement", "Hallway and bedroom lights", "Dining room and kitchen fixtures", "Bathroom vanity lights", "Porch lights"],
    noticing: {
      heading: "Check these before you buy",
      body: [
        "A fan needs a ceiling box rated to hold one. A box that only held a light may not be, so tell us if you’re going from a light to a fan.",
        "Match the fan to the room. Its packaging lists the room size it’s made for, and low ceilings need a low-profile mount.",
        "Scorched wires, a buzzing switch or a breaker that trips means stop and call a licensed electrician before anything new goes up.",
      ],
    },
    send: ["A photo of the fixture you have now", "The model or a link to the new one", "The ceiling height, and whether it’s sloped", "Whether the wall switch works it today"],
    limits: "We replace what’s already there. A light or fan in a new spot, new wiring, new switches and panel work belong with a licensed electrician.",
    faq: [
      { q: "Should I buy the fan first?", a: "Yes, but send us the link before you open the box. We can check it against your ceiling height and what’s there now." },
      { q: "Why does my old fan wobble?", a: "Often it’s a loose bracket, loose blades or blades out of balance. Turn it off if it’s moving at the ceiling, because the mount itself may be loose." },
    ],
    related: ["interior-painting", "shelf-mirror-hardware-installation"],
  },
  {
    slug: "toilet-faucet-sink-replacement",
    name: "Toilet, faucet and sink replacement",
    title: "Toilet & Faucet Replacement in Hendersonville, TN",
    description: "Replace a worn toilet, faucet or sink with a new one in the same place. Hendersonville, Nashville and nearby towns.",
    h1: "Toilet, faucet and sink replacement",
    intro: "Same spot, new fixture. If your toilet rocks, your faucet drips or the sink is past saving, we can swap it for the one you’ve picked out.",
    jobs: ["Toilet replacement", "Kitchen and bathroom faucets", "Bathroom sinks", "Vanity and cabinet swaps in the same footprint", "Showerheads", "Toilet seats, fill valves and flappers"],
    noticing: {
      heading: "Measure first, buy second",
      body: [
        "For a toilet, measure from the finished wall to the center of the floor bolts. That’s the rough-in, and 12 inches is the most common.",
        "For a faucet, count the holes in the sink and measure between the outer two. The new one has to match or cover them.",
        "A soft floor around a toilet means water has been getting under it. The floor has to be looked at before a new toilet is set.",
      ],
    },
    send: ["A photo of the fixture and one of the pipes under or behind it", "The measurements above", "A link to the new fixture", "Whether the shutoff valve turns all the way off"],
    limits: "We replace fixtures where they already are. Adding a bathroom, moving a drain or running new pipe takes a licensed plumber.",
    faq: [
      { q: "What if the shutoff valve doesn’t work?", a: "Tell us before the visit. A valve that won’t close changes the plan, because the water to the house may have to be off during the work." },
      { q: "What happens to the old toilet?", a: "Ask when you send your list. Some cities pick up bulky items at the curb and some don’t, so it’s worth settling before the day of the job." },
    ],
    related: ["caulking-weatherproofing", "ceiling-fan-light-replacement"],
  },
];

export const areas = [
  { name: "Around Hendersonville", note: "Home base, on the north side of Old Hickory Lake.", towns: ["Hendersonville", "Gallatin", "Goodlettsville", "Millersville", "White House", "Cottontown", "Portland"] },
  { name: "East Nashville and the lake", note: "The closest part of Nashville to us.", towns: ["East Nashville", "Inglewood", "Madison", "Old Hickory", "Donelson", "Hermitage"] },
  { name: "North Nashville", note: "Between downtown and the northern county line.", towns: ["North Nashville", "Germantown", "Bordeaux", "Whites Creek", "Joelton"] },
  { name: "South Nashville", note: "From just below downtown toward Percy Priest Lake.", towns: ["Woodbine", "Berry Hill", "Crieve Hall", "Antioch", "Cane Ridge"] },
  { name: "Hillsboro and West Nashville", note: "The university neighborhoods and west.", towns: ["Hillsboro Village", "Belmont", "12 South", "Green Hills", "Sylvan Park", "Belle Meade", "Bellevue"] },
  { name: "Wilson County", note: "East of Nashville along I-40.", towns: ["Mt. Juliet", "Lebanon"] },
  { name: "South of Nashville", note: "Our farthest drive, so a fuller list makes the trip count.", towns: ["Brentwood", "Franklin", "Nolensville", "La Vergne", "Smyrna", "Murfreesboro"] },
];

export const businessSchema = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  "@id": `${site.url}/#business`,
  name: site.name,
  url: site.url,
  logo: `${site.url}/logo.webp`,
  image: `${site.url}/logo.webp`,
  telephone: "+1-615-613-5169",
  email: site.email,
  address: { "@type": "PostalAddress", addressLocality: "Hendersonville", addressRegion: "TN", addressCountry: "US" },
  areaServed: areas.flatMap((a) => a.towns).map((t) => ({ "@type": "Place", name: `${t}, TN` })),
  openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "08:00", closes: "17:00" }],
};
