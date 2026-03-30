export const siteConfig = {
  name: "Volunteer Homeworks",
  domain: "volunteerhomeworks.com",
  phoneDisplay: "615-613-5169",
  phoneLink: "6156135169",
  email: "volunteerhomeworks@gmail.com",
  serviceArea: "Middle Tennessee",
  description:
    "Warm, dependable handyman and property repair service for homeowners across Middle Tennessee.",
} as const;

export const navigationLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/gallery", label: "Gallery" },
  { href: "/reviews", label: "Reviews" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
  { href: "/book-appointment", label: "Book an Appointment" },
] as const;

export const heroHighlights = [
  "Reliable communication for busy homeowners and rental owners",
  "Practical repair help for punch lists, fixtures, and maintenance tasks",
  "Clean, professional service that respects occupied homes",
] as const;

export const serviceHighlights = [
  {
    shortLabel: "Repairs",
    title: "General Home Repairs",
    description:
      "Doors, trim, drywall touch-ups, hardware swaps, and the smaller fixes that keep getting postponed.",
  },
  {
    shortLabel: "Fixtures",
    title: "Fixtures and Installations",
    description:
      "Faucets, fans, lights, shelving, and household updates that need a polished install instead of a rushed guess.",
  },
  {
    shortLabel: "Maintenance",
    title: "Punch Lists and Maintenance",
    description:
      "Seasonal upkeep, rental-ready lists, and the practical tasks that make a home feel handled again.",
  },
  {
    shortLabel: "Exterior",
    title: "Exterior Upkeep",
    description:
      "Caulking, weatherproofing, deck and gate tune-ups, and other outside repairs that protect the property.",
  },
] as const;

export const serviceCategories = [
  {
    tag: "Interior Repair",
    title: "Everyday repairs inside the home",
    description:
      "Volunteer Homeworks helps knock out the kinds of interior fixes that affect comfort, appearance, and daily function.",
    items: [
      "Drywall patches and wall repair touch-ups",
      "Trim, baseboard, and door hardware adjustments",
      "Cabinet tweaks, shelving installs, and simple carpentry details",
      "Caulking refreshes around sinks, tubs, and interior joints",
    ],
  },
  {
    tag: "Fixtures",
    title: "Common fixture and hardware updates",
    description:
      "For homeowners who want everyday upgrades installed neatly and safely without turning it into a whole-house project.",
    items: [
      "Light fixtures and ceiling fan swaps",
      "Faucets, shower hardware, and bathroom accessories",
      "Grab bars, towel bars, and utility hooks",
      "Shelving, curtain rods, mirrors, and wall-mounted pieces",
    ],
  },
  {
    tag: "Rental Ready",
    title: "Property-ready punch lists",
    description:
      "Great for landlords, property owners, or homeowners getting ready for a sale, guest visit, or move-in window.",
    items: [
      "Move-in and move-out repair catch-up",
      "Tenant turnover touch-ups and hardware replacement",
      "Safety-minded maintenance items and cosmetic cleanup",
      "Priority-based repair lists for tight schedules",
    ],
  },
  {
    tag: "Exterior",
    title: "Exterior upkeep and weather-minded repairs",
    description:
      "Middle Tennessee weather is rough on details. Volunteer Homeworks helps with small exterior items before they become bigger headaches.",
    items: [
      "Deck board replacement and tune-up work",
      "Fence and gate adjustments",
      "Weatherproofing, sealing, and exterior caulk maintenance",
      "Exterior trim fixes and minor water-entry prevention details",
    ],
  },
] as const;

export const trustPoints = [
  {
    tag: "Communication",
    title: "Clear next steps from the start",
    description:
      "You should know whether the job needs a quick call, a quote conversation, a site visit, or a direct booking path.",
  },
  {
    tag: "Respect",
    title: "Care for occupied homes",
    description:
      "Volunteer Homeworks is built for real households, so tidiness, courtesy, and respect for your space matter.",
  },
  {
    tag: "Practicality",
    title: "Right-sized solutions for right-sized projects",
    description:
      "Not every job needs a full remodel mindset. Many homes simply need organized, capable repair help.",
  },
] as const;

export const feedbackPrinciples = [
  {
    title: "Responsive communication",
    description:
      "Homeowners want quick callbacks, realistic timelines, and fewer surprises. Volunteer Homeworks is positioned around that expectation from the first contact.",
  },
  {
    title: "Respectful job-site habits",
    description:
      "People remember whether a handyman showed up prepared, protected the work area, and left the space in good shape.",
  },
  {
    title: "Dependable follow-through",
    description:
      "A repair experience feels stronger when the scope is understood, the details are handled carefully, and the project moves forward without confusion.",
  },
] as const;

export const siteValues = [
  {
    tag: "Approachable",
    title: "Warm and easy to work with",
    description:
      "Volunteer Homeworks is designed to feel like a dependable local service, not an overly corporate process.",
  },
  {
    tag: "Trustworthy",
    title: "Straightforward and professional",
    description:
      "The goal is a clear, steady experience with honest communication and a clean finish on the work.",
  },
  {
    tag: "Helpful",
    title: "Focused on practical home needs",
    description:
      "Repair lists, maintenance work, fixture changes, and ready-to-finish details all deserve organized attention.",
  },
] as const;

export const serviceAreas = [
  "Nashville",
  "Franklin",
  "Brentwood",
  "Murfreesboro",
  "Lebanon",
  "Hendersonville",
  "Gallatin",
  "Surrounding Middle Tennessee communities",
] as const;

export const galleryProjects = [
  {
    category: "Interior Repair",
    title: "Drywall, trim, and finish repair details",
    description:
      "For walls, trim lines, and room details that need a careful reset after wear, dents, or day-to-day use.",
    image: "/services.png",
    imageAlt: "Volunteer Homeworks repair and service branding image",
    details: [
      "Patch and prep common wall damage",
      "Refresh trim details for a cleaner room finish",
      "Handle repair lists that help the space feel complete again",
    ],
  },
  {
    category: "Fixtures",
    title: "Fixture swaps and clean installation work",
    description:
      "When a faucet, fan, light, or shelf needs a clean install, polished finish matters just as much as function.",
    image: "/branding/ws-bg.png",
    imageAlt: "Volunteer Homeworks branded home and tools image",
    details: [
      "Bathroom and kitchen hardware updates",
      "Wall-mounted accessories and shelving installs",
      "Finishing details that make a small update feel complete",
    ],
  },
  {
    category: "Exterior Upkeep",
    title: "Deck, gate, and exterior touch-up tasks",
    description:
      "Small outdoor issues can lead to bigger headaches if they linger. Volunteer Homeworks is built for the details that protect the property.",
    image: "/banner.png",
    imageAlt: "Volunteer Homeworks branded banner image",
    details: [
      "Gate and fence adjustments",
      "Deck board replacement and tune-up work",
      "Sealant, trim, and weather-minded maintenance details",
    ],
  },
  {
    category: "Property Ready",
    title: "Punch-list work for homes and rentals",
    description:
      "Perfect for getting a property ready after a move, before a showing, or whenever the lingering repair list needs to be handled in one pass.",
    image: "/branding/fb-cover-photo.png",
    imageAlt: "Volunteer Homeworks branded cover photo",
    details: [
      "Rental turnover detail work",
      "Move-in and move-out repair lists",
      "Small jobs grouped into a practical work plan",
    ],
  },
] as const;

export const businessHours = [
  { day: "Monday", hours: "8:00 AM to 5:00 PM" },
  { day: "Tuesday", hours: "8:00 AM to 5:00 PM" },
  { day: "Wednesday", hours: "8:00 AM to 5:00 PM" },
  { day: "Thursday", hours: "8:00 AM to 5:00 PM" },
  { day: "Friday", hours: "8:00 AM to 5:00 PM" },
  { day: "Saturday", hours: "Appointment requests only" },
  { day: "Sunday", hours: "Closed" },
] as const;

export const appointmentOptions = [
  {
    shortLabel: "Call",
    title: "Quick project call",
    description:
      "Use this path when you already know the repair list and just need to confirm the next step.",
  },
  {
    shortLabel: "Visit",
    title: "Site visit or quote discussion",
    description:
      "Best for jobs that need context, measurements, photos, or a better sense of scope before scheduling.",
  },
  {
    shortLabel: "Plan",
    title: "Punch-list planning",
    description:
      "Ideal for rental-ready work, home sale prep, or grouped repair tasks that need to be organized efficiently.",
  },
] as const;

export const blogPosts = [
  {
    slug: "small-repairs-that-save-money",
    title: "Small Repairs That Save Homeowners Money Later",
    description:
      "A practical look at the everyday maintenance items that are cheaper to fix now than after they turn into larger repairs.",
    published: "March 29, 2026",
    isoDate: "2026-03-29",
    readingTime: "5 min read",
    sections: [
      {
        heading: "Why small issues grow fast",
        paragraphs: [
          "Many home repair problems start as annoying details rather than emergencies. A loose piece of trim, missing caulk line, sticky door, or minor deck issue can feel easy to postpone because the house still works around it.",
          "The problem is that these smaller tasks often sit right where moisture, movement, and daily wear keep making them worse. A short repair appointment today can prevent a bigger and more expensive fix later.",
        ],
        bullets: undefined,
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
        bullets: undefined,
      },
    ],
  },
  {
    slug: "middle-tennessee-home-maintenance-checklist",
    title: "A Middle Tennessee Home Maintenance Checklist for Busy Households",
    description:
      "Use this seasonal checklist to stay ahead of humidity, storms, wear and tear, and the everyday maintenance items that matter most in Middle Tennessee.",
    published: "March 29, 2026",
    isoDate: "2026-03-29",
    readingTime: "6 min read",
    sections: [
      {
        heading: "Think seasonally, not randomly",
        paragraphs: [
          "Middle Tennessee homes deal with heat, humidity, sudden storms, winter cold snaps, and lots of routine wear from changing seasons. A good maintenance plan works best when it is tied to those cycles rather than handled only when something breaks.",
        ],
        bullets: undefined,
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
        heading: "Why a handyman visit helps",
        paragraphs: [
          "Seasonal maintenance is easier when the list is reviewed in one pass and grouped into practical repair priorities. That approach helps homeowners protect the house without trying to tackle everything at once.",
        ],
        bullets: undefined,
      },
    ],
  },
  {
    slug: "rental-turnover-repair-planning",
    title: "How to Plan Rental Turnover Repairs Without Losing Time",
    description:
      "A faster way to think through rental-ready repairs, grouped punch lists, and the detail work that helps a property show well.",
    published: "March 29, 2026",
    isoDate: "2026-03-29",
    readingTime: "5 min read",
    sections: [
      {
        heading: "Turnover speed starts with scope clarity",
        paragraphs: [
          "Rental turnover work gets slow when the repair list is unclear, scattered across texts and notes, or mixed with optional upgrades that are not urgent. The best first step is sorting the work by must-fix, should-fix, and nice-to-finish categories.",
        ],
        bullets: undefined,
      },
      {
        heading: "Repairs that usually belong on the first pass",
        paragraphs: [
          "A rental-ready list should focus on function, safety, and the details most likely to affect showings and move-in readiness.",
        ],
        bullets: [
          "Door and hardware repairs",
          "Wall patches and trim touch-ups",
          "Fixture replacement where wear is obvious",
          "Bathroom and kitchen caulk refreshes",
          "Exterior items that affect first impression or access",
        ],
      },
      {
        heading: "Keep it grouped and efficient",
        paragraphs: [
          "The more tasks are grouped into a clear visit plan, the easier it is to move the property forward without the stop-and-start cycle of one tiny repair at a time.",
        ],
        bullets: undefined,
      },
    ],
  },
] as const;

export const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: siteConfig.name,
  url: `https://${siteConfig.domain}`,
  logo: `https://${siteConfig.domain}/logo.png`,
  image: `https://${siteConfig.domain}/banner.png`,
  email: siteConfig.email,
  telephone: siteConfig.phoneDisplay,
  areaServed: siteConfig.serviceArea,
  address: {
    "@type": "PostalAddress",
    addressRegion: "TN",
    addressCountry: "US",
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: siteConfig.phoneDisplay,
    email: siteConfig.email,
    contactType: "customer service",
    areaServed: "Middle Tennessee",
    availableLanguage: "English",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "17:00",
    },
  ],
  serviceType: [
    "Handyman services",
    "Property repair",
    "Home maintenance",
    "Punch-list work",
  ],
};
