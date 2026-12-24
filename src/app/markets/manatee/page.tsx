import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import Hero from "@/components/Hero";
import Breadcrumbs from "@/components/Breadcrumbs";
import LeadForm from "@/components/LeadForm";
import FAQAccordion from "@/components/FAQAccordion";
import CTASection from "@/components/CTASection";
import RelatedLinks from "@/components/RelatedLinks";
import SchemaOrg from "@/components/SchemaOrg";

/* -------------------------------------------------------------------
 * Manatee County Market Page
 * Bradenton: growing market between Tampa and Sarasota, Port
 * Manatee industrial, I-75 retail nodes, downtown revitalization.
 * ----------------------------------------------------------------- */

export const metadata: Metadata = {
  title: "Manatee County Commercial Real Estate",
  description:
    "Manatee County CRE market: Bradenton commercial corridors, Port Manatee industrial, I-75 retail, downtown revitalization. Call Barrett Henry at (813) 733-7907.",
  alternates: { canonical: "https://hencre.com/markets/manatee" },
  openGraph: {
    title: "Manatee County Commercial Real Estate",
    description:
      "Explore Bradenton and Manatee County commercial real estate, a growing market between Tampa and Sarasota.",
    url: "https://hencre.com/markets/manatee",
  },
};

/* FAQ items specific to Manatee County CRE */
const faqs = [
  {
    question: "What makes Manatee County an attractive CRE market?",
    answer:
      "Manatee County benefits from its position between Tampa and Sarasota, two strong CRE metros, while offering lower land and lease costs than either. The county has experienced significant population growth, driving demand for retail, medical office, and industrial space. Port Manatee provides a unique industrial anchor, and the I-75 corridor creates high-visibility commercial nodes at every interchange.",
  },
  {
    question: "What is happening with Port Manatee and industrial real estate?",
    answer:
      "Port Manatee is one of the closest deep-water ports to the Panama Canal on Florida's Gulf Coast, making it strategically valuable for shipping and logistics operators. The port area supports warehouse, distribution, and cold storage demand, and surrounding industrial parks have attracted manufacturers and building materials companies. As supply chains continue to diversify, Port Manatee's profile as an industrial CRE hub continues to grow.",
  },
  {
    question: "What commercial property types are most active in Bradenton?",
    answer:
      "Retail leads transaction activity, driven by population growth and new residential communities near the I-75 interchanges at SR 64 and SR 70. Medical office is growing as healthcare systems follow residents into the county. Industrial and flex space near Port Manatee and along US-301 serves distribution, manufacturing, and trades-oriented businesses. Office demand centers on downtown Bradenton and the Lakewood Ranch corridor.",
  },
  {
    question: "How does Barrett Henry serve CRE clients in Manatee County?",
    answer:
      "Barrett provides buyer and seller representation, tenant and landlord lease negotiation, investment analysis, land acquisition, and disposition strategy across all commercial property types. He works with retailers seeking I-75 visibility, industrial users near Port Manatee, and investors looking for value in a growing market.",
  },
  {
    question: "Is Manatee County good for commercial real estate investment?",
    answer:
      "Manatee County offers solid investment fundamentals: population growth, diversified demand drivers, a deep-water port for industrial users, and pricing below the Tampa and Sarasota cores. The Lakewood Ranch corridor has demonstrated that high-income residential growth creates durable retail and medical office demand. Investors who entered this market early have seen both income and appreciation.",
  },
];

/* JSON-LD: LocalBusiness + Service + FAQPage */
const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://hencre.com" },
        { "@type": "ListItem", position: 2, name: "Markets", item: "https://hencre.com/markets" },
        { "@type": "ListItem", position: 3, name: "Manatee County", item: "https://hencre.com/markets/manatee" },
      ],
    },
    {
      "@type": "LocalBusiness",
      name: "Barrett Henry at REMAX Collective",
      description: "Commercial real estate brokerage serving Manatee County.",
      telephone: "(813) 733-7907",
      email: "barrett@hencre.com",
      url: "https://hencre.com/markets/manatee",
      areaServed: { "@type": "AdministrativeArea", name: "Manatee County, Florida" },
      employee: { "@type": "Person", name: "Barrett Henry", jobTitle: "Broker Associate" },
    },
    {
      "@type": "Service",
      name: "Manatee County Commercial Real Estate Services",
      description: "CRE leasing, sales, investment, and dispositions in Manatee County, Florida.",
      provider: { "@type": "RealEstateAgent", name: "Barrett Henry" },
      areaServed: { "@type": "AdministrativeArea", name: "Manatee County, Florida" },
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
  ],
};

const relatedMarkets = [
  { title: "Hillsborough County", href: "/markets/hillsborough", description: "Tampa CRE market" },
  { title: "Sarasota County", href: "/markets/sarasota", description: "Sarasota CRE market" },
  { title: "Pinellas County", href: "/markets/pinellas", description: "St. Pete & Clearwater CRE" },
  { title: "Polk County", href: "/markets/polk", description: "Lakeland & I-4 logistics" },
];

export default function ManateeMarketPage() {
  return (
    <>
      <SchemaOrg schema={schema} />

      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Markets", href: "/markets" }, { label: "Manatee County", href: "/markets/manatee" }]} />

      <Hero
        title="Manatee County Commercial Real Estate"
        subtitle="Positioned between Tampa and Sarasota, Manatee County offers growing retail corridors, a deep-water port, and a commercial market that is catching up to its rapid residential growth."
        ctaText="Discuss Your CRE Goals"
        ctaHref="#lead-form"
      />

      {/* ---- Market Overview ---- */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-6 text-2xl font-bold text-black sm:text-3xl">Market Overview</h2>
          <div className="space-y-5 text-[#666666] leading-relaxed">
            <p>
              Manatee County has emerged from Tampa&apos;s shadow as a commercial real estate
              market in its own right. The county seat of Bradenton anchors a growing metro
              that stretches from the beaches of Anna Maria Island east through Palmetto,
              Ellenton, and into the master-planned community of Lakewood Ranch, one of
              the top-selling master-planned communities in the country. That residential
              growth engine has pulled commercial development along with it, creating new
              retail nodes, medical campuses, and <a href="/commercial/industrial-warehouse" className="text-accent underline">industrial facilities</a> throughout the county.
            </p>
            <p>
              Port Manatee gives the county something most suburban markets lack: a
              deep-water port with direct access to international shipping lanes. The port
              and its surrounding industrial parks support distribution, cold storage,
              building materials, and manufacturing operations. Combined with I-75 access
              and proximity to both <a href="/markets/hillsborough" className="text-accent underline">Tampa</a> and <a href="/markets/sarasota" className="text-accent underline">Sarasota</a>, Manatee County offers a logistics
              and commercial profile that punches above its weight.
            </p>
            <p>
              Downtown Bradenton has undergone a steady revitalization, with new restaurants,
              galleries, and small <a href="/commercial/office-space" className="text-accent underline">office users</a> bringing life to a historic core. The Riverwalk
              and Village of the Arts districts have become draws for visitors and residents,
              creating a more vibrant commercial environment that supports ground-floor retail
              and boutique office space. Read more about <a href="/blog/bradenton-commercial-real-estate-opportunities" className="text-accent underline">Bradenton commercial real estate opportunities</a>.
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Image
          src="https://images.unsplash.com/photo-1558449028-b53a39d100fc?w=900&h=500&fit=crop"
          alt="port and waterfront commercial area representing Manatee County's industrial and logistics market"
          width={900}
          height={500}
          className="w-full rounded-lg"
        />
      </div>

      {/* ---- Key Corridors ---- */}
      <section className="bg-[#F5F5F5] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-6 text-2xl font-bold text-black sm:text-3xl">Key CRE Corridors and Districts</h2>
          <div className="space-y-5 text-[#666666] leading-relaxed">
            <p>
              <strong className="text-black">I-75 Interchange Nodes:</strong> Each I-75
              interchange through Manatee County, at SR 64, US-301, SR 70, and University
              Parkway, creates a commercial hub. These nodes attract grocery-anchored
              <a href="/commercial/retail-space" className="text-accent underline"> retail</a>, quick-service restaurants, gas stations, hotels, and pad-site users
              that benefit from high traffic counts and interstate visibility.
            </p>
            <p>
              <strong className="text-black">Port Manatee / US-41 South:</strong> The
              industrial zone surrounding Port Manatee extends along US-41 and into the
              Palmetto area. Warehouses, distribution centers, and manufacturing facilities
              serve both port-related and domestic logistics operations. <a href="/services/investment-sales" className="text-accent underline">Investment sales</a> of
              industrial assets near the port have attracted regional and national buyers.
            </p>
            <p>
              <strong className="text-black">Lakewood Ranch:</strong> This large-scale
              master-planned community on the Manatee-Sarasota county line has created
              its own commercial ecosystem. Office space, medical campuses, retail centers,
              and hospitality properties serve a growing population of residents and
              businesses. <a href="/services/tenant-representation" className="text-accent underline">Tenant representation</a> is particularly active in this submarket
              as national retailers and healthcare operators seek space.
            </p>
            <p>
              <strong className="text-black">Downtown Bradenton:</strong> A walkable
              downtown experiencing renewed investment. Small office, retail, and restaurant
              spaces in historic buildings attract local entrepreneurs and professional
              service firms. <a href="/services/landlord-leasing" className="text-accent underline">Landlord leasing</a> activity here has picked up as owners
              invest in property improvements to attract stronger tenants.
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8 bg-white">
        <Image
          src="https://images.unsplash.com/photo-1555636222-cae831e670b3?w=900&h=500&fit=crop"
          alt="suburban retail corridor showing I-75 interchange commercial development in Manatee County"
          width={900}
          height={500}
          className="w-full rounded-lg"
        />
      </div>

      {/* ---- Property Types ---- */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-6 text-2xl font-bold text-black sm:text-3xl">Active Property Types</h2>
          <div className="space-y-5 text-[#666666] leading-relaxed">
            <p>
              <strong className="text-black">Retail:</strong> Population-driven <a href="/commercial/retail-space" className="text-accent underline">retail
              demand</a> remains strong, particularly near I-75 interchanges and in the
              Lakewood Ranch corridor. National retailers continue to enter the market.
            </p>
            <p>
              <strong className="text-black">Industrial:</strong> Port Manatee and
              surrounding industrial parks support distribution, manufacturing, and
              cold storage. Trades-oriented flex space is also in demand along US-301
              and in Palmetto. Understanding <a href="/insights/nnn-lease-explained" className="text-accent underline">NNN lease structures</a> is important for
              investors evaluating industrial assets here.
            </p>
            <p>
              <strong className="text-black">Medical Office:</strong> Healthcare
              expansion follows residential growth. New outpatient campuses and
              specialty clinics are opening in Lakewood Ranch and along SR 64.
            </p>
            <p>
              <strong className="text-black">Office:</strong> Lakewood Ranch leads
              office demand with professional and corporate tenants. Downtown Bradenton
              offers more affordable boutique office options. Use our <a href="/calculators/cap-rate" className="text-accent underline">cap rate calculator</a> to
              evaluate office investment opportunities here.
            </p>
            <p>
              <strong className="text-black">Land:</strong> <a href="/commercial/land-development" className="text-accent underline">Commercial land</a> in
              growth corridors along I-75, SR 64, and SR 70 is actively sought by
              developers building retail centers, medical campuses, and mixed-use projects.
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Image
          src="https://images.unsplash.com/photo-1553413077-190dd305871c?w=900&h=500&fit=crop"
          alt="warehouse and industrial park near Port Manatee representing logistics real estate demand"
          width={900}
          height={500}
          className="w-full rounded-lg"
        />
      </div>

      {/* ---- Services ---- */}
      <section className="bg-[#F5F5F5] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-6 text-2xl font-bold text-black sm:text-3xl">
            How Barrett Henry Serves This Market
          </h2>
          <div className="space-y-5 text-[#666666] leading-relaxed">
            <p>
              Barrett Henry is a Commercial Real Estate Advisor at REMAX Collective who
              helps buyers, sellers, tenants, and landlords navigate Manatee County&apos;s
              growing commercial real estate market. Whether you need <a href="/commercial/retail-space" className="text-accent underline">retail space</a> near
              I-75, <a href="/commercial/industrial-warehouse" className="text-accent underline">industrial capacity</a> near Port Manatee, or want to invest in a market
              with strong growth fundamentals, Barrett brings the deal execution and
              market knowledge to help you succeed.
            </p>
            <p>
              Services in Manatee County include <Link href="/services/investment-sales" className="text-accent underline">buyer and seller representation</Link>,
              <Link href="/services/tenant-representation" className="text-accent underline"> tenant and landlord lease negotiation</Link>,
              <Link href="/services/cre-valuation" className="text-accent underline"> investment property analysis</Link>, land acquisition, and
              <Link href="/services/dispositions" className="text-accent underline"> disposition strategy</Link> across all commercial property types.
            </p>
          </div>
        </div>
      </section>

      {/* ---- Lead Form ---- */}
      <section className="px-4 py-16 sm:px-6 lg:px-8" id="lead-form">
        <div className="mx-auto max-w-xl">
          <LeadForm />
        </div>
      </section>

      {/* ---- FAQ ---- */}
      <section className="bg-[#F5F5F5] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-8 text-center text-2xl font-bold text-black sm:text-3xl">
            Manatee County CRE: Frequently Asked Questions
          </h2>
          <FAQAccordion items={faqs} />
        </div>
      </section>

      <RelatedLinks links={relatedMarkets} heading="Explore More Markets" />

      <CTASection
        heading="Interested in Manatee County Commercial Real Estate?"
        body="Barrett can help you find the right opportunity in this growing market between Tampa and Sarasota."
        buttonText="Let&apos;s Connect"
        buttonHref="/contact"
      />

      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <p className="text-xs text-[#666666]">Last updated: December 2026</p>
      </div>
      <section className="mx-auto max-w-3xl px-4 pb-6 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-black">Related Florida Commercial Real Estate Resources</h2>
        <p className="mt-4 text-[#666666] leading-relaxed">
          Comparing Manatee County with other Florida markets? See <a href="/markets/sarasota" className="text-accent underline">Sarasota County</a>, <a href="/markets/hillsborough" className="text-accent underline">Hillsborough County</a>, <a href="/markets/desoto" className="text-accent underline">Desoto County</a>. For deal strategy, read our guides on <a href="/blog/commercial-property-due-diligence-timeline" className="text-accent underline">the commercial due diligence timeline</a>, <a href="/blog/florida-1031-exchange-what-investors-need-to-know" className="text-accent underline">Florida 1031 exchanges</a>, and <a href="/blog/5-mistakes-first-time-commercial-tenants-make" className="text-accent underline">first-time tenant mistakes</a>. Run the numbers with the <a href="/calculators/cap-rate" className="text-accent underline">cap rate calculator</a> or the <a href="/calculators/commercial-mortgage" className="text-accent underline">commercial mortgage calculator</a>, and learn about <a href="/services/dispositions" className="text-accent underline">dispositions</a> or <a href="/about" className="text-accent underline">Barrett Henry&apos;s background as a REMAX Collective broker</a>.
        </p>
      </section>
    </>
  );
}
