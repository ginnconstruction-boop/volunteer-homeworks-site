export type Post = {
  slug: string; title: string; description: string; published: string; isoDate: string;
  sections: readonly { heading: string; paragraphs: readonly string[]; bullets?: readonly string[] }[];
  related: string;
};

export const posts: readonly Post[] = [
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

