export type Post = {
  slug: string; title: string; description: string; published: string; isoDate: string;
  sections: readonly { heading: string; paragraphs: readonly string[]; bullets?: readonly string[] }[];
  related: string;
};

export const posts: readonly Post[] = [
  {
    slug: "why-is-my-ceiling-fan-wobbling",
    related: "ceiling-fan-light-replacement",
    title: "Why Is My Ceiling Fan Wobbling?",
    description: "A little sway is common. A fan that shakes at the ceiling is not. What to check, in order, and when to replace the fan.",
    published: "December 28, 2026",
    isoDate: "2026-12-28",
    sections: [
      { heading: "First, look at the ceiling", paragraphs: ["Watch the fan from across the room while it runs. If the blades dip a little but the cover at the ceiling stays still, you can work through the checks below.", "If the cover or the mount itself is moving, turn the fan off and leave it off until someone has looked at it. The bracket may be loose, or the box above it may not be made to hold a fan. That’s how fans come down."] },
      { heading: "Four checks, easiest first", paragraphs: ["Turn the fan off at the breaker, let the blades stop, and use a steady ladder."], bullets: ["Dust: a thick layer on some blades and not others throws the balance off, so wipe them all down", "Screws: snug every screw where the blades meet their arms and where the arms meet the motor", "Blade height: measure from the ceiling to the same spot on each blade. One that’s clearly different has a bent arm or a warped blade", "Balance: many hardware stores sell a small kit with a clip and stick-on weights, and its instructions walk you through finding the light blade"] },
      { heading: "When to replace the fan", paragraphs: ["Some fans aren’t worth chasing. A new one makes more sense when:"], bullets: ["Blades are warped or an arm is cracked, and matching parts aren’t sold anymore", "The motor hums, grinds or gets hot", "It’s an indoor fan on a damp porch, where the blades have started to droop", "It still wobbles after you’ve cleaned, tightened and balanced it"] },
      { heading: "When it’s an electrician’s job", paragraphs: ["Stop and call a licensed electrician if a breaker trips, a switch buzzes, or you see scorched or brittle wires. The same goes if the ceiling box needs to be changed for one rated to hold a fan and that means new wiring."] },
    ],
  },
  {
    slug: "when-to-recaulk-a-tub",
    related: "caulking-weatherproofing",
    title: "When to Recaulk a Tub, and Why Caulk Turns Black",
    description: "Black spots, gaps and peeling edges mean different things. How to tell if tub caulk can be cleaned or has to be replaced.",
    published: "December 28, 2026",
    isoDate: "2026-12-28",
    sections: [
      { heading: "Clean it or replace it?", paragraphs: ["Scrub a small spot with bathroom cleaner and let it dry. If the black comes off and the caulk is still stuck down on both edges, it only needed cleaning.", "If the stain is inside the caulk or behind it, scrubbing won’t reach it. Replace it then, and also if you see:"], bullets: ["A gap between the caulk and the tub or tile", "An edge that lifts when you press beside it with a fingernail", "Cracks, or pieces missing", "New caulk smeared over old"] },
      { heading: "Why it turns black", paragraphs: ["The black is usually mold or mildew, and it needs moisture to grow. Bathrooms that stay damp give it plenty.", "Run the fan or open a window during showers and for a while after, and clean the joint often. The EPA’s advice for bathrooms is much the same: more ventilation and more frequent cleaning."] },
      { heading: "What makes new caulk last", paragraphs: ["Most caulk that fails early went over something it couldn’t stick to. The prep matters more than the bead."], bullets: ["Take out all the old caulk, not just the loose parts", "Clean off any mold and soap film, then let the joint dry completely. Don’t caulk over mold", "Use caulk labeled for tubs and showers. Pure silicone lasts well in wet spots but can’t be painted", "Fill the tub with water before you caulk where it meets the wall, so the joint is at its widest", "Keep it dry for as long as the label says before anyone showers"] },
      { heading: "When caulk won’t fix it", paragraphs: ["Caulk seals a joint. It can’t repair what’s behind one. Loose tiles, a wall that gives when you press it, a soft floor beside the tub or a stain on the ceiling below all mean water has already gotten through. Find the leak first, because fresh caulk can hide the problem while it keeps growing.", "Never mix bleach with ammonia or other cleaners while you’re scrubbing. The fumes are dangerous."] },
    ],
  },
  {
    slug: "drywall-cracks-when-to-worry",
    related: "drywall-repair",
    title: "Drywall Cracks: Which Ones Matter?",
    description: "Most drywall cracks are cosmetic. How to read the width, direction and location, and the signs that call for an engineer before a patch.",
    published: "December 28, 2026",
    isoDate: "2026-12-28",
    sections: [
      { heading: "Cracks that are usually cosmetic", paragraphs: ["Houses move a little as seasons change and lumber dries. The drywall shows it first. These are common and can be patched:"], bullets: ["Hairline cracks that follow a straight seam between two sheets", "Fine cracks in the corner where two walls meet", "Small round bumps or circles, which are screws or nails backing out", "A thin line where the wall meets the ceiling that opens in winter and closes in summer"] },
      { heading: "Cracks to have checked first", paragraphs: ["Get an opinion from a structural engineer or foundation specialist before patching if you see:"], bullets: ["A crack wider than about 1/8 inch, or one side sitting higher than the other", "Diagonal cracks running from the corners of doors or windows, especially several of them", "A crack that comes back or keeps growing after a repair", "Cracks along with doors that suddenly stick, sloping floors or stair-step cracks in outside brick", "A ceiling that sags. Keep people out from under it"] },
      { heading: "Not sure? Mark it and wait", paragraphs: ["Draw a light pencil line across each end of the crack and write the date. Take a photo with a ruler next to it. Look again in a month, and again after the season changes.", "If it hasn’t moved, patch it. If it has, you now have a record to show the engineer."] },
      { heading: "Why patches crack again", paragraphs: ["Filling a crack with spackle alone rarely lasts, because the seam still moves a little. A lasting repair means cutting out the loose material, bedding tape in joint compound, and building up thin coats that dry in between.", "A brown stain or soft drywall means water. Fix the leak and let the wall dry before anyone patches it.", "In an older home, don’t sand until you know what’s there. Paint from before 1978 can contain lead, and some older joint compound contains asbestos. A lab can test a small sample."] },
    ],
  },
  {
    slug: "how-to-fix-a-sagging-gate",
    related: "deck-fence-gate-repair",
    title: "Why Gates Sag, and How They Get Fixed",
    description: "A gate that drags has a loose hinge, a leaning post or a frame out of square. How to tell which one you have and what fixes it.",
    published: "December 28, 2026",
    isoDate: "2026-12-28",
    sections: [
      { heading: "Find out what moved", paragraphs: ["Open the gate halfway and lift the latch end gently. What moves tells you where the problem is."], bullets: ["The hinges shift against the wood: loose or undersized screws", "The post rocks: the post is loose in the ground, or rotted at the bottom", "Nothing shifts, but the gate isn’t square: the frame has racked, which means it has slumped into a slanted shape"] },
      { heading: "Loose hinges", paragraphs: ["This is the easy one. Longer exterior screws, or bolts that go all the way through, will usually hold where short screws have pulled out. If the hinge is small for the gate, a heavier one is worth the few extra dollars."] },
      { heading: "A frame that’s out of square", paragraphs: ["Gates need a diagonal to hold their shape, and the direction matters.", "A wooden brace works by pushing. It should run from the bottom corner on the hinge side up to the top corner on the latch side. A cable with a turnbuckle works by pulling, so it goes the other way, from the top corner on the hinge side down to the bottom corner on the latch side.", "Many sagging gates have the wooden brace in backward or don’t have one at all."] },
      { heading: "A post that leans or rots", paragraphs: ["No hinge or brace can make up for a bad post. Press a screwdriver into the wood right at ground level. If it sinks in, the post needs replacing. If the wood is solid but the post rocks, it may only need to be reset.", "Before anyone digs a post hole, call 811 a few business days ahead. It’s free, and the utility companies come mark their buried lines."] },
      { heading: "Pool gates are different", paragraphs: ["A gate around a pool is a safety device. If it doesn’t swing closed and latch by itself every time, keep children away from it and get it fixed right away. Ask your local codes office what the latch and hinges have to do."] },
    ],
  },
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

