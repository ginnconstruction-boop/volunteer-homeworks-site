export type Post = {
  slug: string; title: string; description: string; published: string; isoDate: string;
  sections: readonly { heading: string; paragraphs: readonly string[]; bullets?: readonly string[] }[];
  related: string;
};

export const posts: readonly Post[] = [
  {
    slug: "why-is-my-door-sticking",
    related: "door-trim-repair",
    title: "Why Is My Door Sticking? How to Find the Cause",
    description: "Where a door rubs tells you why it sticks. How to check the hinges, humidity and frame, and which fix to try first.",
    published: "December 28, 2026",
    isoDate: "2026-12-28",
    sections: [
      { heading: "Start with where it rubs", paragraphs: ["Close the door slowly and watch the gap around it. A healthy gap is even, about the thickness of a nickel. Where the gap disappears is where the door is rubbing, and that spot points to the cause."], bullets: ["Top corner on the latch side: usually a loose top hinge letting the door lean", "All along the latch side: swelling from humidity, or layers of old paint", "Along the floor: a sagging door, new flooring or a loose hinge", "Nowhere, but it won’t latch: the strike plate no longer lines up with the latch"] },
      { heading: "Try the hinges before the plane", paragraphs: ["Tighten every hinge screw by hand first. It takes two minutes and fixes a surprising number of doors.", "If a screw just spins, its hole is stripped. Replace one of the screws nearest the center of the frame in the top hinge with a 3-inch wood screw. It reaches past the trim into the framing and pulls the door back up. Tighten it a little at a time and check the gap as you go, because too much will pull the frame out of line."] },
      { heading: "If it only sticks in summer", paragraphs: ["Wood takes on moisture in humid weather and gives it back in winter. A door that sticks in July and swings freely in January is doing exactly that.", "Rub a little candle wax or paste wax on the tight spot and see if that gets you through the season. If you do trim the edge, take off very little and seal the bare wood with paint or finish. Bare wood takes on moisture faster, and the problem comes back."] },
      { heading: "When a sticking door means something bigger", paragraphs: ["One stubborn door is a door problem. Pay attention if several doors go out of line around the same time, or if you also see stair-step cracks in brick or drywall cracks that keep growing. That can mean the house is moving, and a foundation specialist or structural engineer should look before anyone trims a door.", "In a home built before 1978, don’t sand or plane painted wood until you know whether the paint contains lead."] },
    ],
  },
  {
    slug: "repair-or-replace-deck-boards",
    related: "deck-fence-gate-repair",
    title: "Deck Boards: Repair, Replace or Call a Contractor?",
    description: "A ten-minute deck check for homeowners. How to tell surface wear from rot, when a few new boards will do, and when the frame needs a contractor.",
    published: "December 28, 2026",
    isoDate: "2026-12-28",
    sections: [
      { heading: "Use a screwdriver, not your eyes", paragraphs: ["Gray, dry-looking wood is often sound underneath. Press the tip of a screwdriver firmly into the board, especially around fasteners, at the ends and anywhere leaves collect.", "Sound wood resists. Rotten wood lets the tip sink in, and it feels spongy or comes away in small chunks."] },
      { heading: "What a few new boards can fix", paragraphs: ["If the boards are bad and the frame under them is solid, replacing only the bad ones makes sense. Good candidates are:"], bullets: ["A board with a soft spot or a long split", "Cupped boards that hold water or catch toes", "Popped nails, which can be swapped for deck screws", "One or two loose stair treads"] },
      { heading: "Look underneath before you buy lumber", paragraphs: ["New boards screwed into rotten joists won’t hold. If you can get under the deck safely, test the tops of the joists with the same screwdriver, right where the boards sit. That’s where water lingers.", "Take one old board to the lumber yard, or measure its real thickness and width. Deck boards come in more than one thickness, and a mismatch leaves a lip to trip on. New wood will look brighter than the old for a while."] },
      { heading: "Stop using the deck and call a contractor if", paragraphs: ["Some problems are about whether the deck stays up. Those are past a board swap."], bullets: ["The board that fastens the deck to the house is soft, loose or pulling away", "Posts are rotted, leaning or sinking", "Joists or beams are cracked or soft", "The deck sways when people walk on it", "Railings move when you lean on them"] },
    ],
  },
  {
    slug: "running-toilet-repair-or-replace",
    related: "toilet-faucet-sink-replacement",
    title: "Running Toilet: Fix It or Replace It?",
    description: "Most running toilets need an inexpensive part, not a new toilet. How to find the leak, what to try first, and the signs that replacing makes sense.",
    published: "December 28, 2026",
    isoDate: "2026-12-28",
    sections: [
      { heading: "Find out where the water is going", paragraphs: ["Take the lid off the tank and put a few drops of food coloring in the water. Wait about ten minutes without flushing. If color shows up in the bowl, water is slipping past the flapper, the rubber seal at the bottom of the tank. Flush afterward so the dye doesn’t stain.", "If the bowl stays clear but you can hear water, look at the overflow tube, the open pipe standing in the tank. Water running into the top of it means the fill valve isn’t shutting off or the float is set too high."] },
      { heading: "The usual fixes", paragraphs: ["Turn off the water at the valve behind the toilet before you replace anything. All of these parts are sold at hardware stores."], bullets: ["Chain caught under the flapper, or too tight: adjust it so there’s a little slack", "Worn flapper: replace it, matching the size of the drain opening, usually 2 or 3 inches", "Water level too high: lower the float until the water sits about an inch below the top of the overflow tube", "Fill valve that won’t stop: replace the valve"] },
      { heading: "When a new toilet makes more sense", paragraphs: ["Parts can’t fix everything. Think about replacing the toilet when:"], bullets: ["The tank or bowl is cracked", "It clogs often and the drain line has been ruled out", "You’ve replaced the parts and it still runs", "It was made before the mid-1990s, when toilets used far more water per flush"] },
      { heading: "Check these before you buy one", paragraphs: ["Measure from the finished wall, not the baseboard, to the center of the bolts at the base. That’s the rough-in. Twelve inches is the most common, but 10 and 14 are out there.", "Then press on the floor around the toilet with your foot. If it gives, water has been getting under it, and the floor needs attention before a new toilet goes down."] },
    ],
  },
  {
    slug: "home-inspection-repair-list-what-first",
    related: "rental-turnover-repairs",
    title: "Home Inspection Repair List: What to Fix First",
    description: "How to sort a long inspection report into work for a licensed trade, work for a handyman, and items that can wait.",
    published: "December 28, 2026",
    isoDate: "2026-12-28",
    sections: [
      { heading: "A long report is normal", paragraphs: ["Inspectors write down everything they see, from a missing outlet cover to a failing roof. The number of items says little about the house. What matters is which kind of item each one is."] },
      { heading: "Pile one: send to a licensed trade", paragraphs: ["Handle these first. They affect safety, or they get worse quickly, and they often take the longest to schedule."], bullets: ["Electrical panel problems, scorched wiring or missing ground protection", "Gas smells or venting problems. For a gas smell, leave the house and call the gas company from outside", "Active leaks, sewer line problems and water heater faults", "Roof leaks and structural or foundation concerns", "Heating and cooling that doesn’t work"] },
      { heading: "Pile two: one handyman visit", paragraphs: ["Small items add up on a report, and many can be done together:"], bullets: ["Doors that stick or won’t latch", "Failed caulk at tubs, counters, windows and trim", "Holes and cracks in drywall, once any leak behind them is fixed", "Loose cabinet doors, hinges and hardware", "Loose deck boards and sagging gates", "Worn faucets, toilets and light fixtures replaced in the same spot"] },
      { heading: "Pile three: it can wait", paragraphs: ["Cosmetic notes, items marked for monitoring and suggestions to upgrade something that still works can go on next year’s list. Write them down with the date so you can tell if anything changes."] },
      { heading: "If you’re in the middle of a sale", paragraphs: ["Read the repair agreement closely before booking anyone. It may say who has to do the work, what proof is needed and the deadline. Your agent can tell you what the other side expects, so ask before the work starts.", "Keep every receipt and take a photo before and after each repair. When you ask for prices, send the report pages with photos and the item numbers. It saves a lot of back and forth."] },
    ],
  },
  {
    slug: "small-repairs-that-save-money",
    related: "caulking-weatherproofing",
    title: "Small Repairs That Save Homeowners Money Later",
    description:
      "A practical look at the everyday maintenance items that are cheaper to fix now than after they turn into larger repairs.",
    published: "March 29, 2026",
    isoDate: "2026-03-29",
    sections: [
      {
        heading: "Why small issues grow fast",
        paragraphs: [
          "Many home repair problems start as annoying details rather than emergencies. A loose piece of trim, missing caulk line, sticky door, or minor deck issue can feel easy to postpone because the house still works around it.",
          "The problem is that these smaller tasks often sit right where moisture, movement, and daily wear keep making them worse. A short repair appointment today can prevent a bigger and more expensive fix later.",
        ],
      },
      {
        heading: "High-value repairs to handle first",
        paragraphs: [
          "If the goal is to protect the home and avoid compounding problems, start with the items that influence water, safety, or repeated wear.",
        ],
        bullets: [
          "Refresh failing caulk around tubs, sinks, and exterior gaps before moisture gets behind the surface",
          "Tighten loose hardware, hinges, and railings before they damage surrounding material",
          "Repair deck and gate issues before weather and movement widen the damage",
          "Handle drywall dents, cracks, and trim problems while they are still localized",
        ],
      },
      {
        heading: "A simple rule for homeowners",
        paragraphs: [
          "If you notice the same issue every week, it probably belongs on a real repair list instead of a mental note. Grouping several small tasks into one visit is often the easiest way to create momentum without letting the list drag on for months.",
        ],
      },
    ],
  },
  {
    slug: "middle-tennessee-home-maintenance-checklist",
    related: "deck-fence-gate-repair",
    title: "A Middle Tennessee Home Maintenance Checklist for Busy Households",
    description:
      "Use this seasonal checklist to stay ahead of humidity, storms, wear and tear, and the everyday maintenance items that matter most in Middle Tennessee.",
    published: "March 29, 2026",
    isoDate: "2026-03-29",
    sections: [
      {
        heading: "Think seasonally, not randomly",
        paragraphs: [
          "Middle Tennessee homes deal with heat, humidity, sudden storms, winter cold snaps, and lots of routine wear from changing seasons. A good maintenance plan works best when it is tied to those cycles rather than handled only when something breaks.",
        ],
      },
      {
        heading: "Seasonal checkpoints",
        paragraphs: [
          "A short walk-through each season can help you catch repair items before they become expensive surprises.",
        ],
        bullets: [
          "Spring: inspect exterior trim, gates, caulk lines, and deck boards after winter weather",
          "Summer: look for swollen doors, sticking windows, and areas where humidity is affecting finishes",
          "Fall: review weatherproofing, seals, and outdoor hardware before colder weather arrives",
          "Winter: handle interior touch-ups, hardware adjustments, and punch-list items while outdoor work slows down",
        ],
      },
      {
        heading: "Do the list in one pass",
        paragraphs: [
          "Seasonal maintenance is easier when the list is reviewed in one pass and grouped into practical repair priorities. That approach helps homeowners protect the house without trying to tackle everything at once.",
        ],
      },
    ],
  },
  {
    slug: "rental-turnover-repair-planning",
    related: "rental-turnover-repairs",
    title: "How to Plan Rental Turnover Repairs Without Losing Time",
    description:
      "A faster way to think through rental-ready repairs, grouped punch lists, and the detail work that helps a property show well.",
    published: "March 29, 2026",
    isoDate: "2026-03-29",
    sections: [
      {
        heading: "Turnover speed starts with scope clarity",
        paragraphs: [
          "Rental turnover work gets slow when the repair list is unclear, scattered across texts and notes, or mixed with optional upgrades that are not urgent. The best first step is sorting the work by must-fix, should-fix, and nice-to-finish categories.",
        ],
      },
      {
        heading: "Repairs that usually belong on the first pass",
        paragraphs: [
          "A rental-ready list should focus on function, safety, and the details most likely to affect showings and move-in readiness.",
        ],
        bullets: [
          "Door and hardware repairs",
          "Wall patches and trim touch-ups",
                  "Bathroom and kitchen caulk refreshes",
          "Exterior items that affect first impression or access",
        ],
      },
      {
        heading: "Keep it grouped and efficient",
        paragraphs: [
          "The more tasks are grouped into a clear visit plan, the easier it is to move the property forward without the stop-and-start cycle of one tiny repair at a time.",
        ],
      },
    ],
  },
];

