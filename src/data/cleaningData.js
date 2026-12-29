export const AGENCY_INFO = {
  name: "Cleeny",
  tagline: "Trusted Residential & Commercial Cleaning",
  email: "support@cleeny.com",
  phone: "+1 (800) 239-0310",
  phoneHref: "tel:+18002390310",
  location: "102/B Blane Street, Manchester",
  promoText: "20% Off First Recurring Clean",
  hours: "Mon – Sat: 7:00 AM – 8:00 PM",
  socials: [
    { name: "X", url: "https://x.com", label: "Follow us on X" },
    { name: "Facebook", url: "https://facebook.com", label: "Follow us on Facebook" },
    { name: "Instagram", url: "https://instagram.com", label: "Follow us on Instagram" },
    { name: "LinkedIn", url: "https://linkedin.com", label: "Connect on LinkedIn" },
  ],
};

export const PROMO_TICKER_ITEMS = [
  "Special Discounts on Recurring Cleaning!",
  "Free Estimates Available — Book in 60 Seconds",
  "100% Eco-Friendly & Pet-Safe Cleaning Products",
  "Book Your Cleaning Today — Same-Week Availability",
  "24-Hour Satisfaction Guarantee on Every Visit",
];

export const QUOTE_SERVICE_OPTIONS = [
  "Regular Cleaning",
  "Deep Cleaning",
  "Move-In / Move-Out Cleaning",
  "Kitchen Cleaning",
  "Bathroom Cleaning",
  "Eco-Friendly Cleaning",
  "Office Cleaning",
  "Carpet Cleaning",
];

export const PROPERTY_TYPES = [
  "House / Villa",
  "Apartment / Flat",
  "Condo / Townhouse",
  "Office / Commercial",
  "Post-Renovation Property",
];

export const SERVICES_DATA = [
  {
    id: 1,
    slug: "regular-cleaning",
    title: "Regular Home Cleaning",
    shortDescription:
      "Consistent weekly or bi-weekly upkeep to keep your living spaces spotless, fresh, and dust-free.",
    fullDescription:
      "Our Regular Home Cleaning service is designed for busy households that want a consistently pristine home without lifting a finger. Our background-checked specialists follow a 42-point room-by-room checklist every visit.",
    startingPrice: "$99",
    duration: "2–3 hours",
    image: "/images/service-img.png",
    icon: "/images/service-icon.png",
    highlights: [
      "Dusting all surfaces, baseboards & fixtures",
      "HEPA-filter vacuuming & hardwood mopping",
      "Kitchen counters, sink & exterior appliance wipe-down",
      "Full bathroom sanitization & mirror polishing",
    ],
  },
  {
    id: 2,
    slug: "deep-cleaning",
    title: "Deep Cleaning",
    shortDescription:
      "Intensive top-to-bottom detailing for kitchens, bathrooms, grout, vents, and hard-to-reach corners.",
    fullDescription:
      "Ideal for seasonal refreshes or homes that need extra attention, our Deep Cleaning tackles built-up grime, limescale, cabinet fronts, and hidden dust zones using non-toxic, hospital-grade eco solutions.",
    startingPrice: "$189",
    duration: "4–6 hours",
    image: "/images/service-img2.png",
    icon: "/images/service-icon2.png",
    highlights: [
      "Hand-washed baseboards, door frames & window sills",
      "Tile grout scrubbing & limescale removal",
      "Inside oven, microwave & refrigerator detailing",
      "Under-furniture vacuuming & ceiling fan dusting",
    ],
  },
  {
    id: 3,
    slug: "kitchen-cleaning",
    title: "Kitchen & Appliance Care",
    shortDescription:
      "Degreasing, sanitizing, and polishing for countertops, range hoods, cabinets, and stainless steel.",
    fullDescription:
      "The heart of your home deserves food-safe sanitization. We remove stubborn grease from range hoods, sanitize prep surfaces, descale faucets, and leave stainless steel appliances streak-free.",
    startingPrice: "$129",
    duration: "2–3 hours",
    image: "/images/service-img3.png",
    icon: "/images/service-icon3.png",
    highlights: [
      "Hood filter & backsplash degreasing",
      "Cabinet exterior & hardware sanitizing",
      "Sink descaling & drain freshening",
      "Streak-free stainless steel & glass polish",
    ],
  },
  {
    id: 4,
    slug: "move-in-move-out",
    title: "Move-In / Move-Out Cleaning",
    shortDescription:
      "Deposit-ready empty-home cleaning covering inside closets, cabinets, drawers, and all flooring.",
    fullDescription:
      "Whether you are handing over keys or settling into a new home, our Move-In / Move-Out team ensures every shelf, drawer, closet, and fixture is immaculate and ready for inspection.",
    startingPrice: "$229",
    duration: "5–7 hours",
    image: "/images/service-img4.png",
    icon: "/images/service-icon7.png",
    highlights: [
      "Inside all empty cabinets, drawers & closets",
      "Full bathroom & kitchen deep sanitization",
      "Interior window glass & track cleaning",
      "Landlord & property-manager inspection ready",
    ],
  },
  {
    id: 5,
    slug: "eco-friendly-cleaning",
    title: "Eco-Friendly Green Clean",
    shortDescription:
      "100% plant-derived, biodegradable formulas safe for babies, pets, and allergy-sensitive homes.",
    fullDescription:
      "Zero harsh fumes, zero toxic residue. Our Eco-Friendly Green Clean pairs certified biodegradable botanical cleaners with color-coded microfiber cloths and HEPA filtration for healthier indoor air.",
    startingPrice: "$119",
    duration: "2.5–4 hours",
    image: "/images/service-img5.png",
    icon: "/images/service-icon8.png",
    highlights: [
      "Plant-based, cruelty-free & fragrance-light formulas",
      "HEPA filtration captures 99.97% of allergens",
      "Color-coded microfiber prevents cross-contamination",
      "Safe for nurseries, pets & sensitive skin",
    ],
  },
  {
    id: 6,
    slug: "office-cleaning",
    title: "Office & Commercial Cleaning",
    shortDescription:
      "Reliable after-hours or daytime cleaning for offices, studios, and commercial workspaces.",
    fullDescription:
      "Keep your team productive and your clients impressed with tailored commercial cleaning schedules. We sanitize workstations, conference rooms, breakrooms, and high-touch entryways.",
    startingPrice: "$159",
    duration: "Custom schedule",
    image: "/images/service-img6.png",
    icon: "/images/service-icon9.png",
    highlights: [
      "Workstation, keyboard & high-touch surface disinfection",
      "Restroom restocking & sanitization",
      "Breakroom & kitchenette care",
      "Flexible evening or weekend scheduling",
    ],
  },
];

export const WHY_CHOOSE_US = [
  {
    id: 1,
    title: "Fully Insured and Bonded",
    description:
      "Complete liability coverage and bonding on every appointment for total peace of mind in your home.",
    iconKey: "shield",
    accentBg: "bg-[#E9FCD4]",
    accentText: "text-[#172321]",
  },
  {
    id: 2,
    title: "Background-Checked Professionals",
    description:
      "Every cleaner passes multi-step identity verification, reference checks, and in-person vetting.",
    iconKey: "userCheck",
    accentBg: "bg-[#E2F4FF]",
    accentText: "text-[#172321]",
  },
  {
    id: 3,
    title: "Experienced Cleaning Teams",
    description:
      "Trained residential specialists who follow standardized room-by-room checklists with consistent care.",
    iconKey: "award",
    accentBg: "bg-[#FFF3D6]",
    accentText: "text-[#172321]",
  },
  {
    id: 4,
    title: "Eco-Friendly Products",
    description:
      "Non-toxic, biodegradable cleaning solutions that protect your family, pets, and delicate surfaces.",
    iconKey: "leaf",
    accentBg: "bg-[#DCFCE7]",
    accentText: "text-[#172321]",
  },
  {
    id: 5,
    title: "Transparent Pricing",
    description:
      "Clear upfront estimates with zero hidden fees, surprise surcharges, or locked-in contracts.",
    iconKey: "tag",
    accentBg: "bg-[#F3E8FF]",
    accentText: "text-[#172321]",
  },
  {
    id: 6,
    title: "Satisfaction Guarantee",
    description:
      "If any detail isn't spotless, let us know within 24 hours and we'll re-clean it free of charge.",
    iconKey: "sparkles",
    accentBg: "bg-[#D5FF83]",
    accentText: "text-[#172321]",
  },
];

export const ABOUT_DATA = {
  badge: "About Our Agency",
  heading: "12+ Years of Turning Busy Houses Into Calm, Spotless Homes",
  intro:
    "Founded in Manchester, Cleeny brings hospitality-grade residential and commercial cleaning to families and businesses who value reliability, eco-safe products, and meticulous attention to detail.",
  mission:
    "Our mission is simple: give you back your weekends with trustworthy professionals, transparent pricing, and a healthier indoor environment.",
  values: [
    "Consistent 42-point quality checklist on every visit",
    "Dedicated local teams — never outsourced to strangers",
    "Plant-based, allergy-friendly cleaning supplies included",
    "Flexible rescheduling with zero cancellation hassle",
  ],
  stats: [
    { label: "Completed Projects", value: 4850, suffix: "+" },
    { label: "Satisfied Customers", value: 2300, suffix: "+" },
    { label: "Years Experience", value: 12, suffix: "+" },
    { label: "Quality Rating", value: 99, suffix: "%" },
  ],
  process: [
    {
      step: "01",
      title: "Request a Free Quote",
      description:
        "Tell us your property type, preferred date, and services in under a minute.",
    },
    {
      step: "02",
      title: "Matched With Vetted Pros",
      description:
        "We assign a dedicated, background-checked team equipped with eco-friendly supplies.",
    },
    {
      step: "03",
      title: "Walk Into Freshness",
      description:
        "Come home to gleaming floors, sanitized surfaces, and our 24-hour guarantee.",
    },
  ],
  teamImages: [
    {
      name: "Hannah Brooks",
      role: "Lead Residential Specialist",
      image: "/images/team-thumb.png",
    },
    {
      name: "Marcus Reid",
      role: "Deep Clean & Floor Care Lead",
      image: "/images/team-thumb2.png",
    },
    {
      name: "Elena Navarro",
      role: "Eco-Care Quality Supervisor",
      image: "/images/team-thumb3.png",
    },
  ],
  mainImage: "/images/about-thumb.png",
};

export const PORTFOLIO_PROJECTS = [
  {
    id: 1,
    title: "Victorian Townhouse Full Deep Clean",
    location: "Didsbury, Manchester",
    serviceType: "Deep Cleaning",
    completionDate: "November 2026",
    description:
      "Complete 4-bedroom restoration including kitchen degreasing, natural stone floor polishing, and bathroom grout revival.",
    beforeImage: "/images/portfolio-img.png",
    afterImage: "/images/portfolio-img2.png",
    testimonial:
      "The kitchen and hallway floors look brand new. Easily the most thorough team we have ever booked.",
    clientName: "Claire W.",
  },
  {
    id: 2,
    title: "Modern Apartment Move-Out Refresh",
    location: "Deansgate, Manchester",
    serviceType: "Move-In / Move-Out Cleaning",
    completionDate: "October 2026",
    description:
      "End-of-tenancy clean covering inside all built-in wardrobes, oven & hood detailing, and floor-to-ceiling glass.",
    beforeImage: "/images/portfolio-img3.png",
    afterImage: "/images/portfolio-img4.png",
    testimonial:
      "Passed our landlord inspection on the first walkthrough and received our full deposit back.",
    clientName: "Daniel & Priya K.",
  },
  {
    id: 3,
    title: "Open-Plan Kitchen & Living Sanitization",
    location: "Altrincham, Cheshire",
    serviceType: "Eco-Friendly Cleaning",
    completionDate: "December 2026",
    description:
      "Plant-based deep sanitization of marble islands, hardwood flooring, and upholstery-safe allergen removal.",
    beforeImage: "/images/portfolio-img5.png",
    afterImage: "/images/portfolio-img6.png",
    testimonial:
      "Zero chemical smell and safe for our toddler and golden retriever. Truly spotless work!",
    clientName: "Sophie T.",
  },
];
