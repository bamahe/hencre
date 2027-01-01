import type { MetadataRoute } from "next";

/**
 * Dynamic sitemap for HenCRE
 * Auto-generates URLs for all static pages, market pages, service pages,
 * property type pages, insights, blog posts, and identity pages.
 * Regenerated on each build (content engine pushes → Vercel rebuilds → sitemap updates).
 */

// Tier 1 counties (deep market pages)
const TIER1_COUNTIES = [
  "alachua", "baker", "bay", "bradford", "brevard",
  "broward", "calhoun", "charlotte", "citrus", "clay",
  "collier", "columbia", "desoto", "dixie", "duval",
  "escambia", "flagler", "franklin", "gadsden", "gilchrist",
  "glades", "gulf", "hamilton", "hardee", "hendry",
  "hernando", "highlands", "hillsborough", "holmes", "indian-river",
  "jackson", "jefferson", "lafayette",
  "lake", "lee", "leon", "manatee", "marion",
  "orange", "osceola", "pasco", "pinellas", "polk",
  "sarasota", "seminole", "st-johns", "volusia",
];

// Service page slugs
const SERVICES = [
  "tenant-representation", "landlord-leasing", "investment-sales",
  "dispositions", "cre-valuation", "commercial-property-management",
  "commercial-property-management/tenant-relations",
  "commercial-property-management/maintenance-operations",
  "commercial-property-management/financial-reporting",
  "commercial-property-management/lease-administration",
  "commercial-property-management/vacancy-marketing",
];

// Property type slugs
const PROPERTY_TYPES = [
  "office-space", "retail-space", "industrial-warehouse",
  "multifamily", "nnn-net-lease", "land-development",
];

// Insight article slugs
const INSIGHTS = [
  "what-is-a-cap-rate", "nnn-lease-explained", "cam-charges-explained",
  "1031-exchange-basics", "leasing-vs-buying-commercial",
  "how-to-value-commercial-property", "gross-vs-net-lease",
  "cre-due-diligence-checklist",
];

// Hand-authored blog posts that exist as static pages but are not in the manifest
const UNLISTED_BLOG_POSTS = [
  "citrus-park-odessa-carrollwood-commercial-real-estate-2026",
  "commercial-loi-letter-of-intent-tampa-bay-guide",
  "stetson-law-tampa-riverfront-mixed-use-cre-2026",
  "tampa-bay-ambulatory-surgery-center-asc-cre-2026",
  "tampa-bay-automotive-logistics-port-hookerspoint-cre-2026",
  "tampa-bay-bank-branch-nnn-investment-2026",
  "tampa-bay-big-box-retail-conversion-2026",
  "tampa-bay-cannabis-dispensary-nnn-investment-2026",
  "tampa-bay-charter-school-education-commercial-real-estate-2026",
  "tampa-bay-commercial-lease-renewal-strategy-2026",
  "tampa-bay-commercial-real-estate-forecast-2027",
  "tampa-bay-corporate-hq-relocations-office-cre-2026",
  "tampa-bay-cre-year-end-planning-2026",
  "tampa-bay-defense-aerospace-cre-macdill-2026",
  "tampa-bay-dental-office-dso-cre-2026",
  "tampa-bay-franchise-commercial-real-estate-2026",
  "tampa-bay-ghost-kitchen-commissary-cre-2026",
  "tampa-bay-golf-course-country-club-cre-2026",
  "tampa-bay-leed-green-building-commercial-real-estate-2026",
  "tampa-bay-manufacturing-space-cre-2026",
  "tampa-bay-pickleball-padel-commercial-real-estate-2026",
  "tampa-bay-popup-short-term-retail-leasing-2026",
  "tampa-bay-tenant-improvement-allowance-guide-2026",
  "tampa-bay-urban-infill-last-mile-industrial-2026",
  "tampa-bay-waterfront-office-rocky-point-2026",
  "tampa-international-airport-cre-2026",
  "temple-terrace-commercial-real-estate-2026",
  "the-central-st-pete-police-hq-mixed-use-cre-2026",
  "trinity-pasco-county-commercial-real-estate-2026",
  "westchase-commercial-real-estate-2026",
];

// Blog posts — read from manifest (auto-updated by content engine)
import blogManifest from "@/../public/data/blog-manifest.json";
const BLOG_POSTS = Array.from(new Set([
  ...blogManifest.map((p: { slug: string }) => p.slug),
  ...UNLISTED_BLOG_POSTS,
]));

// Identity page cities for Tier 1
const IDENTITY_CITIES = [
  "tampa", "st-petersburg", "clearwater", "lakeland", "bradenton",
  "sarasota", "new-port-richey", "spring-hill", "brandon", "wesley-chapel",
];

const IDENTITY_ROLES = [
  "commercial-real-estate-agent",
  "commercial-realtor",
  "commercial-real-estate-broker",
  "commercial-practitioner",
  "commercial-real-estate",
  "cre-broker",
  "investment-property",
  "commercial-property",
];

// Calculator page slugs
const CALCULATORS = [
  "cap-rate", "commercial-mortgage", "office-space", "roi",
];

const BASE_URL = "https://hencre.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date().toISOString();

  // Core pages
  const corePages = [
    "", "about", "contact", "faq", "thank-you", "refer-a-deal",
    "services", "commercial", "markets", "insights", "blog",
    "remax-commercial", "remax-commercial-florida",
  ].map((path) => ({
    url: `${BASE_URL}/${path}`,
    lastModified: now,
    changeFrequency: path === "" ? "weekly" as const : "monthly" as const,
    priority: path === "" ? 1.0 : (path === "remax-commercial" || path === "remax-commercial-florida") ? 0.9 : 0.8,
  }));

  // Service pages
  const servicePages = SERVICES.map((slug) => ({
    url: `${BASE_URL}/services/${slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  // Property type pages
  const propertyPages = PROPERTY_TYPES.map((slug) => ({
    url: `${BASE_URL}/commercial/${slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  // Market pages
  const marketPages = TIER1_COUNTIES.map((county) => ({
    url: `${BASE_URL}/markets/${county}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  // Insight articles
  const insightPages = INSIGHTS.map((slug) => ({
    url: `${BASE_URL}/insights/${slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  // Blog posts
  const blogPages = BLOG_POSTS.map((slug) => ({
    url: `${BASE_URL}/blog/${slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  // Calculator hub + individual calculator pages
  const calculatorPages = [
    {
      url: `${BASE_URL}/calculators`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    },
    ...CALCULATORS.map((slug) => ({
      url: `${BASE_URL}/calculators/${slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];

  // Identity/keyword pages
  const identityPages = IDENTITY_CITIES.flatMap((city) =>
    IDENTITY_ROLES.map((role) => ({
      url: `${BASE_URL}/${role}-${city}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    }))
  );

  return [
    ...corePages,
    ...servicePages,
    ...propertyPages,
    ...marketPages,
    ...insightPages,
    ...blogPages,
    ...calculatorPages,
    ...identityPages,
  ];
}
