export type PortfolioCompany = {
  slug: string;
  name: string;
  category: string;
  description: string;
  story: string;
  city: string;
  region: string;
  website?: string;
  founded?: string;
  highlights: string[];
};

export type MapCity = {
  name: string;
  lat: number;
  lng: number;
};

export const portfolioCompanies: PortfolioCompany[] = [
  {
    slug: "salt-pe",
    name: "Salt.Pe",
    category: "Fintech",
    description: "Digital payments and financial infrastructure",
    story:
      "Salt.Pe is building modern payment rails and financial infrastructure for India's digital economy, enabling businesses to move money faster and more reliably.",
    city: "Bangalore",
    region: "Karnataka",
    website: "https://salt.pe",
    founded: "2019",
    highlights: [
      "Payment infrastructure for SMBs",
      "API-first fintech platform",
      "Scaling across India",
    ],
  },
  {
    slug: "kwh-bikes",
    name: "KwH Bikes",
    category: "Mobility",
    description: "Electric mobility solutions for urban India",
    story:
      "KwH Bikes is addressing last-mile mobility with electric two-wheelers designed for Indian roads, traffic, and charging infrastructure realities.",
    city: "Bangalore",
    region: "Karnataka",
    founded: "2020",
    highlights: [
      "EV two-wheelers for urban commute",
      "Battery-swapping network",
      "Sustainable mobility focus",
    ],
  },
  {
    slug: "pibeam",
    name: "PIBeam",
    category: "Deep Tech",
    description: "Advanced technology and engineering innovation",
    story:
      "PIBeam pushes the boundaries of engineering and deep technology, building IP-heavy solutions with applications across industrial and consumer markets.",
    city: "Hyderabad",
    region: "Telangana",
    highlights: [
      "Deep tech R&D",
      "Patent-driven innovation",
      "Cross-industry applications",
    ],
  },
  {
    slug: "awign",
    name: "Awign",
    category: "Workforce",
    description: "India's largest work-as-a-service platform",
    story:
      "Awign powers India's gig and distributed workforce economy, connecting enterprises with on-ground talent for last-mile operations at scale.",
    city: "Bangalore",
    region: "Karnataka",
    website: "https://awign.com",
    founded: "2016",
    highlights: [
      "Work-as-a-service at scale",
      "Pan-India workforce network",
      "Enterprise operations partner",
    ],
  },
  {
    slug: "matelabs",
    name: "Matelabs",
    category: "AI / ML",
    description: "Automated machine learning for enterprises",
    story:
      "Matelabs democratizes machine learning for enterprises with automated model building, helping teams deploy AI without large data science teams.",
    city: "Bangalore",
    region: "Karnataka",
    highlights: [
      "AutoML for enterprises",
      "No-code model deployment",
      "B2B AI infrastructure",
    ],
  },
  {
    slug: "zestl",
    name: "Zestl",
    category: "Consumer",
    description: "Technology-driven consumer solutions",
    story:
      "Zestl builds consumer products that leverage technology to solve everyday problems for India's growing digital-native audience.",
    city: "Mumbai",
    region: "Maharashtra",
    highlights: [
      "Consumer tech products",
      "Mobile-first experiences",
      "India market focus",
    ],
  },
  {
    slug: "shaadisaga",
    name: "ShaadiSaga",
    category: "Marketplace",
    description: "Wedding planning and services marketplace",
    story:
      "ShaadiSaga is India's wedding planning marketplace, connecting couples with verified vendors and simplifying one of life's biggest celebrations.",
    city: "Delhi NCR",
    region: "Delhi",
    website: "https://shaadisaga.com",
    highlights: [
      "Wedding services marketplace",
      "Vendor discovery platform",
      "Pan-India wedding ecosystem",
    ],
  },
  {
    slug: "boloindya",
    name: "BoloIndya",
    category: "Social",
    description: "Voice-first social platform for Bharat",
    story:
      "BoloIndya brings social networking to India's vernacular-speaking majority through voice-first content creation and community building.",
    city: "Bangalore",
    region: "Karnataka",
    highlights: [
      "Voice-first social network",
      "Vernacular content platform",
      "Bharat-focused growth",
    ],
  },
  {
    slug: "travelspice",
    name: "TravelSpice",
    category: "Travel",
    description: "Technology-enabled travel experiences",
    story:
      "TravelSpice reimagines travel discovery and booking with technology that personalizes experiences for the modern Indian traveler.",
    city: "Bangalore",
    region: "Karnataka",
    highlights: [
      "Travel tech platform",
      "Personalized itineraries",
      "Domestic & international focus",
    ],
  },
  {
    slug: "piscium",
    name: "Piscium",
    category: "Healthcare",
    description: "Healthcare technology innovation",
    story:
      "Piscium applies technology to improve healthcare outcomes, building solutions that bridge gaps in access, diagnostics, and patient care.",
    city: "Bangalore",
    region: "Karnataka",
    highlights: [
      "Healthtech innovation",
      "Patient-centric solutions",
      "Scalable care delivery",
    ],
  },
  {
    slug: "netanalytiks",
    name: "NetAnalytiks",
    category: "Analytics",
    description: "Network and data analytics solutions",
    story:
      "NetAnalytiks delivers network intelligence and data analytics for enterprises, turning complex data into actionable business insights.",
    city: "Pune",
    region: "Maharashtra",
    highlights: [
      "Network analytics platform",
      "Enterprise data intelligence",
      "Real-time monitoring",
    ],
  },
];

export const portfolioCategories = [
  "All",
  ...Array.from(new Set(portfolioCompanies.map((c) => c.category))).sort(),
];

export const mapCities: MapCity[] = [
  { name: "Delhi NCR", lat: 28.6139, lng: 77.209 },
  { name: "Mumbai", lat: 19.076, lng: 72.8777 },
  { name: "Pune", lat: 18.5204, lng: 73.8567 },
  { name: "Hyderabad", lat: 17.385, lng: 78.4867 },
  { name: "Bangalore", lat: 12.9716, lng: 77.5946 },
  { name: "Chennai", lat: 13.0827, lng: 80.2707 },
];

export const INDIA_MAP_CENTER: [number, number] = [22.5, 79.0];
export const INDIA_MAP_ZOOM = 5;

export function getCompanyBySlug(slug: string) {
  return portfolioCompanies.find((c) => c.slug === slug);
}

export function getCompaniesByCity(city: string) {
  return portfolioCompanies.filter((c) => c.city === city);
}
