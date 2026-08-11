// Authoritative Verified Data for Evans Roofing Redesign 2026

export const COMPANY_INFO = {
  name: "Evans Roofing",
  tagline: "Built for Florida. Built to Last.",
  foundingYear: 1986,
  yearsInBusiness: 40,
  licenseNumber: "CCC1326276 / CCC1333179",
  president: "Thierry Devove",
  presidentBio: "Master craftsman Thierry Devove founded Evans Roofing in 1986, bringing centuries-old European craftsmanship principles and combining them with state-of-the-art engineering designed specifically for Florida's extreme climate.",
  languages: ["English", "Spanish", "French", "Creole"],
  phoneMain: "(855) 297-6157",
  email: "info@evansroof.com",
  safetyRating: "OSHA-Certified Safety Professionals",
};

export const LOCATIONS = [
  {
    id: "broward-miami",
    region: "Broward & Miami-Dade (HQ)",
    city: "Oakland Park",
    address: "1071 NE 43rd Street",
    stateZip: "Oakland Park, FL 33334",
    phone: "(954) 566-5238",
    tollFree: "(855) 297-6157",
    coords: { x: 78, y: 82 }, // Map pin SVG percentage
    highlights: "Corporate Headquarters & Main Operations Facility",
    hours: "Mon - Fri: 7:30 AM - 5:00 PM | Sat: Emergency Only"
  },
  {
    id: "palm-beach",
    region: "The Palm Beaches",
    city: "Boynton Beach",
    address: "2423 Quantum Blvd",
    stateZip: "Boynton Beach, FL 33426",
    phone: "(561) 663-1411",
    coords: { x: 79, y: 72 },
    highlights: "Serving Boca Raton, Delray Beach, West Palm Beach & Jupiter",
    hours: "Mon - Fri: 8:00 AM - 5:00 PM"
  },
  {
    id: "orlando",
    region: "Central Florida / Orlando",
    city: "Longwood",
    address: "1220 N Ronald Reagan Blvd",
    stateZip: "Longwood, FL 32750",
    phone: "(407) 295-4944",
    coords: { x: 65, y: 44 },
    highlights: "Serving Greater Orlando, Winter Park, Maitland & Lake Mary",
    hours: "Mon - Fri: 8:00 AM - 5:00 PM"
  },
  {
    id: "tampa",
    region: "Tampa / St. Petersburg",
    city: "Tampa",
    address: "5518 N Armenia Avenue",
    stateZip: "Tampa, FL 33603",
    phone: "(813) 353-0845",
    coords: { x: 44, y: 52 },
    highlights: "Serving Tampa Bay, Clearwater & St. Pete Metro Area",
    hours: "Mon - Fri: 8:00 AM - 5:00 PM"
  },
  {
    id: "southwest-fl",
    region: "Southwest Florida",
    city: "Cape Coral / Fort Myers",
    address: "807 NE 7th Terrace",
    stateZip: "Cape Coral, FL 33909",
    phone: "(239) 961-2021",
    coords: { x: 55, y: 76 },
    highlights: "Serving Lee County, Fort Myers, Cape Coral & Naples",
    hours: "Mon - Fri: 8:00 AM - 5:00 PM"
  },
  {
    id: "sarasota",
    region: "Sarasota / Bradenton",
    city: "Bradenton",
    address: "110 22nd Ave W",
    stateZip: "Bradenton, FL 34205",
    phone: "(941) 299-1451",
    coords: { x: 48, y: 64 },
    highlights: "Serving Manatee & Sarasota Counties",
    hours: "Mon - Fri: 8:00 AM - 5:00 PM"
  }
];

export const SERVICES = [
  {
    id: "residential",
    title: "Residential Roofing",
    category: "Homes & Estates",
    description: "Architectural shingle, luxury clay/concrete tile, coastal standing seam metal, and custom historical restorations built for Florida storm resistance.",
    features: ["Tile & Brava Composite", "Standing Seam Metal", "Architectural Shingles", "Historical Roofing"],
    icon: "Home"
  },
  {
    id: "commercial",
    title: "Commercial Roofing",
    category: "Business & Industrial",
    description: "High-performance TPO, PVC, EPDM single-ply membranes, modified bitumen, and custom waterproofing systems for retail, offices, HOAs, and condo associations.",
    features: ["TPO & PVC Single-Ply", "HOA & Multi-Family", "Modified Bitumen", "Fluid Applied Waterproofing"],
    icon: "Building2"
  },
  {
    id: "repairs",
    title: "Repairs & Emergency Mitigation",
    category: "Rapid Response",
    description: "Expert leak detection, emergency storm damage tarping, tile replacement, flashing repair, and structural moisture barrier remediation.",
    features: ["24/7 Emergency Tarping", "Thermal Leak Detection", "Tile & Shingle Repair", "Flashing & Chimney Seals"],
    icon: "Wrench"
  },
  {
    id: "maintenance",
    title: "Preventive Roof Maintenance",
    category: "Long-term Protection",
    description: "Structured preventive inspection cycles, drain clearing, pressure cleaning, minor seal maintenance, and extended warranty compliance audits.",
    features: ["Bi-Annual Inspections", "Drainage Clearing", "Pressure Washing", "Warranty Extensions"],
    icon: "ShieldCheck"
  }
];

export const MATERIALS = [
  {
    id: "tile",
    name: "Clay & Concrete Tile / Brava Synthetic",
    tagline: "Unmatched Architectural Elegance & Class-A Fire/Wind Defense",
    windRating: "Up to 180 MPH Wind Lift Resistance",
    lifespan: "50+ Years Expected Lifespan",
    partners: ["Ludowici Tile", "Brava Roof Tile", "Eagle Roofing Products", "Entegra"],
    description: "Tile roofing is the gold standard of Florida architecture. Evans Roofing is a certified master installer for Ludowici clay tiles, Brava synthetic slate/shake, and high-wind concrete tiles with dual underlayment technology.",
    bulletPoints: [
      "Impervious to salt air, humidity, and intense UV degrade",
      "Custom barrel, S-tile, and Mediterranean flat profiles",
      "High thermal mass reduces indoor cooling costs by up to 22%"
    ],
    bgGradient: "from-amber-900/40 to-slate-900"
  },
  {
    id: "metal",
    name: "Standing Seam & Custom Metal",
    tagline: "Architectural Strength Engineered for Coastal Hurricanes",
    windRating: "Tested to 200+ MPH Hurricane Conditions",
    lifespan: "40-70 Years Lifespan",
    partners: ["Galvalume", "Kynar 500 Coated Aluminum", "Copper"],
    description: "Concealed fastener standing seam metal roofing engineered specifically for Florida coastal winds. Reflects up to 85% of solar heat radiation and provides lifetime storm protection.",
    bulletPoints: [
      "Kynar 500 finish prevents fading, chalking, and salt spray rust",
      "Ultra-lightweight structural load with mechanical locking seams",
      "Ideal for modern coastal architecture and energy efficiency"
    ],
    bgGradient: "from-blue-900/40 to-slate-900"
  },
  {
    id: "shingle",
    name: "Architectural Asphalt Shingles",
    tagline: "High-Impact Algae-Resistant Premium Shingle Systems",
    windRating: "130 MPH Wind Warranty Certified",
    lifespan: "30+ Years Warranty",
    partners: ["GAF Master Elite", "CertainTeed Landmark Pro", "Owens Corning"],
    description: "Multi-layered heavy architectural shingles equipped with StreakGuard algae resistance and high-wind adhesive strips, combining classic design with affordability.",
    bulletPoints: [
      "Class 4 Impact Resistance against hail and falling debris",
      "Specialized copper-infused granules combat Florida black algae stains",
      "Comes with manufacturer transferable lifetime warranties"
    ],
    bgGradient: "from-slate-800/60 to-slate-900"
  },
  {
    id: "flat",
    name: "TPO / PVC / Asphalted Commercial Flat Systems",
    tagline: "Cool Roof Technology for Commercial & Low-Slope Structures",
    windRating: "FM Approved High-Wind Attachment",
    lifespan: "25-30 Years System Warranty",
    partners: ["Carlisle SynTec", "Firestone / Elevate", "Johns Manville"],
    description: "Heat-welded thermoplastic single-ply membranes (TPO/PVC) providing seamless water barrier protection and Energy Star rated solar reflectance for commercial roofs.",
    bulletPoints: [
      "Heat-welded lap seams stronger than the membrane itself",
      "High chemical and grease resistance ideal for restaurants and HOAs",
      "Drastically lowers commercial AC operating expenses"
    ]
  }
];

export const CERTIFICATIONS = [
  { name: "GAF Factory-Certified", detail: "Certified Master Installer status for GAF residential systems." },
  { name: "Ludowici Crown Installer", detail: "Authorized installer for authentic historical European clay roof tiles." },
  { name: "Brava Tile Preferred", detail: "Specialized synthetic composite roof tile craftsman certification." },
  { name: "Velux Skylight Specialist", detail: "Certified installer for leak-free high-impact Florida skylights." },
  { name: "CertainTeed Quality Master", detail: "Highest tier warranty installer for CertainTeed roofing products." },
  { name: "Carlisle Commercial Certified", detail: "Authorized single-ply TPO & EPDM membrane system applicator." },
  { name: "OSHA Safety Compliant", detail: "100% field crew adherence to strict fall prevention and safety protocols." },
  { name: "Florida License CCC1326276", detail: "State of Florida Certified Roofing Contractor since 1986." }
];

export const TESTIMONIALS = [
  {
    id: 1,
    quote: "Evans Roofing replaced our tile roof in Fort Lauderdale after hurricane damage. Thierry's team demonstrated true European craftsmanship. The site was kept clean daily, and the roof handled the subsequent storm season flawlessly.",
    author: "Robert & Elena M.",
    location: "Fort Lauderdale, FL",
    project: "Custom Villa Tile Replacement",
    rating: 5
  },
  {
    id: 2,
    quote: "As an HOA Board President in Palm Beach, managing a 60-unit roof replacement was daunting. Evans Roofing delivered ahead of schedule, with transparent communication and zero disruption to residents.",
    author: "David Vance",
    location: "Boynton Beach, FL",
    project: "Commercial HOA Multi-Family Roof",
    rating: 5
  },
  {
    id: 3,
    quote: "Their standing seam metal installation transformed our home. You can tell they understand Florida weather—double underlayment, stainless steel fasteners, and meticulous flashing work.",
    author: "Marcus Thorne",
    location: "Orlando, FL",
    project: "Coastal Standing Seam Metal",
    rating: 5
  }
];

export const COMMUNITY_EVENTS = [
  {
    title: "Habitat for Humanity — Winter Park / Maitland",
    description: "Evans Roofing donates roofing materials and master craftsman labor to construct safe, durable weather-resistant homes for Florida families in need.",
    category: "Housing Community Project"
  },
  {
    title: "National Women in Roofing (NWIR) — SE Florida Chapter",
    description: "Active mentorship, training, and leadership empowerment for women pursuing professional careers in architectural construction and roofing engineering.",
    category: "Industry Leadership & Education"
  }
];

export const FAQS = [
  {
    q: "How long has Evans Roofing been serving Florida?",
    a: "Evans Roofing was founded in 1986 by President Thierry Devove. We have over 40 years of continuous roofing leadership, craftsmanship, and local community service across Florida."
  },
  {
    q: "Which Florida locations do you serve?",
    a: "We operate 6 regional branch offices: Broward & Miami-Dade (HQ in Oakland Park), Palm Beach (Boynton Beach), Central Florida (Longwood/Orlando), Tampa Bay (Tampa), Southwest Florida (Cape Coral/Fort Myers), and Sarasota/Bradenton."
  },
  {
    q: "Are your roofing systems rated for Category 5 hurricanes?",
    a: "Yes. All Evans Roofing tile, metal, shingle, and flat installations strictly adhere to Florida Building Code High-Velocity Hurricane Zone (HVHZ) standards with secondary water barriers and hurricane-rated fastening systems."
  },
  {
    q: "Do you offer project financing options?",
    a: "Yes. We offer flexible residential and commercial financing solutions with low monthly payments, fast pre-approval, and zero penalty options to make your roof investment manageable."
  },
  {
    q: "What roof warranties do you provide?",
    a: "We provide comprehensive dual warranty protection: manufacturer lifetime material warranties combined with Evans Roofing's dedicated craftsmanship workmanship guarantees."
  }
];
