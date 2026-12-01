import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import Hero from "@/components/Hero";
import CTASection from "@/components/CTASection";
import FAQAccordion from "@/components/FAQAccordion";
import RelatedLinks from "@/components/RelatedLinks";
import SchemaOrg from "@/components/SchemaOrg";

/* -------------------------------------------------------------------
 * Blog: Westchase Commercial Real Estate 2026
 * Northwest Tampa's master-planned community -- Westchase Town Center
 * sale wins TBBJ Best Retail Deal, office and medical demand strong.
 * ----------------------------------------------------------------- */

export const metadata: Metadata = {
  title: "Westchase Commercial Real Estate 2026 | HenCRE",
  description:
    "Westchase is northwest Tampa's most affluent master-planned community and a quietly tight commercial market in 2026. The Westchase Town Center sale won TBBJ's Best Retail Deal award. Here is what tenants and investors need to know. Call (813) 733-7907.",
  alternates: { canonical: "https://hencre.com/blog/westchase-commercial-real-estate-2026" },
  openGraph: {
    title: "Westchase Commercial Real Estate 2026",
    description:
      "Westchase combines award-winning retail transactions, strong medical and professional office demand, and high household incomes that sustain one of northwest Tampa's most resilient commercial markets in 2026.",
    url: "https://hencre.com/blog/westchase-commercial-real-estate-2026",
    type: "article",
    images: [
      {
        url: "https://images.unsplash.com/photo-1524813686514-a57563d77965?w=1200&h=630&fit=crop",
        width: 1200,
        height: 630,
        alt: "Westchase northwest Tampa commercial real estate 2026",
      },
    ],
  },
};

const faqItems = [
  {
    question: "Is Westchase a good market for commercial real estate investment in 2026?",
    answer:
      "Westchase is one of northwest Tampa's most defensible commercial markets in 2026. The community's master-planned design created a commercial inventory that serves a dense, high-income residential base with limited adjacent competition. Household incomes in the 33626 ZIP code consistently rank among the highest in Hillsborough County, and the population is a mix of established professional households and young families that sustain durable retail and service demand across economic cycles. The Westchase Town Center sale in 2026 — recognized by the Tampa Bay Business Journal as the Best Retail Deal of the year — signals that institutional and private capital see real value in the market. For investors, the most attractive assets are neighborhood retail centers and medical office buildings anchored by healthcare tenants in long-term leases. For landlords, vacancy remains low and tenant demand holds up even as asking rents have continued to increase through 2026.",
  },
  {
    question: "What are the primary commercial corridors and nodes in Westchase?",
    answer:
      "The Westchase commercial market is organized around several distinct nodes that serve different tenant categories. Westchase Town Center, located at the intersection of West Linebaugh Avenue and Sheldon Road, functions as the community's commercial downtown and houses a mix of restaurants, service retail, medical, and boutique fitness uses. The West Linebaugh Avenue corridor carries the submarket's highest traffic counts and anchors the grocery-anchored retail and national QSR positions that form the core of daily-needs shopping for the surrounding residential base. Sheldon Road north of Linebaugh is a secondary but growing corridor connecting Westchase to the Land O' Lakes residential pipeline in Pasco County. The Veterans Expressway (SR-589) interchange at Linebaugh Avenue provides regional access that shapes demand for highway-oriented uses including hotels, gas and convenience retail, and high-visibility QSR positions immediately adjacent to the interchange. The community design includes walkable retail nodes embedded within individual neighborhoods, creating neighborhood-serving commercial demand that is distinct from the broader arterial strip centers found in older suburban markets.",
  },
  {
    question: "What types of businesses do best in the Westchase commercial market?",
    answer:
      "The Westchase demographic profile — dual-income professional households, a significant percentage of residents with advanced degrees, and household incomes well above the Tampa Bay median — creates specific and predictable commercial demand. Medical and dental practices consistently perform above expectations in Westchase. The income and insurance profile supports premium care across general dentistry, orthodontics, pediatric medicine, dermatology, and specialty care categories. Medical offices that locate near the Westchase Town Center node benefit from the walkability and visibility that the master-planned commercial layout was designed to create. Professional services including financial planning, estate law, mortgage origination, and certified public accounting are also well-matched to the resident demographic. Boutique fitness, yoga, Pilates, and wellness concepts have established strong presences in Westchase and continue to generate lease demand as new concepts enter the Tampa Bay market. Food and beverage demand is high, particularly for fast-casual concepts and independent restaurants serving the community's walkable retail nodes. Quick-service concepts competing for drive-through positions at the Linebaugh-Veterans interchange face a constrained land supply that makes existing positions highly valuable.",
  },
  {
    question: "How does the Westchase Town Center sale affect the market in 2026?",
    answer:
      "The Westchase Town Center transaction in 2026 — recognized by the Tampa Bay Business Journal as the Best Retail Deal of the year — is significant for several reasons beyond the transaction itself. First, it confirms institutional appetite for well-located, master-planned community retail in Tampa Bay at a time when broader retail investment has been uneven nationally. Second, it establishes a pricing benchmark for Westchase retail that informs cap rate expectations across the submarket. Third, it signals that community-format retail — walkable, mixed-use, neighborhood-anchored — commands a valuation premium over traditional strip center product even when the strip centers carry comparable occupancy. For landlords and investors evaluating Westchase assets in 2026, the Town Center transaction provides direct comparable evidence that quality community retail in high-income northwest Tampa submarkets is valued by sophisticated buyers. For tenants, a new institutional owner at Town Center typically means a capital-backed landlord who can fund tenant improvement allowances for credit tenants seeking well-located space in the node.",
  },
  {
    question: "Should business owners buy or lease commercial space in Westchase?",
    answer:
      "Owner-user purchase economics in Westchase have improved in relative terms through 2026 as asking lease rates have risen faster than acquisition cap rates have compressed. For established medical practices, professional services firms, and service businesses expecting to remain in the same location for seven or more years, owning eliminates the rent escalation risk that now runs 3% to 4% annually on new Westchase leases. The corridor has sufficient commercial condo and owner-user sale inventory — particularly in the medical office category — to make purchase feasible for businesses in the 2,000 to 8,000 square foot range. SBA 504 financing, which requires only 10% down for owner-occupied commercial acquisitions, makes the capital barrier manageable for established practices. The primary risk for owner-users is liquidity: Westchase commercial properties transact, but not on the same timeline as residential real estate, so business owners should be confident in their five-to-ten-year location commitment before converting from lease to ownership.",
  },
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://hencre.com" },
        { "@type": "ListItem", position: 2, name: "Blog", item: "https://hencre.com/blog" },
        {
          "@type": "ListItem",
          position: 3,
          name: "Westchase Commercial Real Estate 2026",
          item: "https://hencre.com/blog/westchase-commercial-real-estate-2026",
        },
      ],
    },
    {
      "@type": "BlogPosting",
      headline: "Westchase Commercial Real Estate 2026",
      description:
        "Westchase combines award-winning retail transactions, strong medical and professional office demand, and high household incomes that sustain one of northwest Tampa's most resilient commercial markets in 2026.",
      datePublished: "2026-11-30",
      dateModified: "2026-11-30",
      author: {
        "@type": "Person",
        name: "Barrett Henry",
        jobTitle:
          "Broker Associate at REMAX Collective | e-PRO, MRP, SRS | REMAX Hall of Fame",
        image: "https://hencre.com/images/barrett-henry-headshot.jpg",
        sameAs: ["https://hencre.com/about", "https://barretthenry.remax.com"],
        worksFor: { "@type": "Organization", name: "REMAX Collective" },
      },
      publisher: { "@type": "Organization", name: "HenCRE", url: "https://hencre.com" },
      url: "https://hencre.com/blog/westchase-commercial-real-estate-2026",
    },
    {
      "@type": "FAQPage",
      mainEntity: faqItems.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
  ],
};

const relatedLinks = [
  {
    title: "Citrus Park, Odessa & Carrollwood Commercial Real Estate 2026",
    href: "/blog/citrus-park-odessa-carrollwood-commercial-real-estate-2026",
    description:
      "The adjacent northwest Tampa submarket sharing the Veterans Expressway corridor and similar demographics.",
  },
  {
    title: "Dale Mabry Corridor Commercial Real Estate Tampa 2026",
    href: "/blog/dale-mabry-corridor-commercial-real-estate-tampa-2026",
    description:
      "Tampa's highest-traffic north-south commercial corridor, the natural regional comparison for Westchase rents.",
  },
  {
    title: "Land O' Lakes Pasco County Commercial Real Estate 2026",
    href: "/blog/land-o-lakes-pasco-county-commercial-real-estate-2026",
    description:
      "Pasco County growth corridor directly north of Westchase via Sheldon Road, sending demand pressure south.",
  },
  {
    title: "Tampa Bay Medical Office Real Estate 2026",
    href: "/blog/tampa-bay-medical-office-real-estate-2026",
    description:
      "Regional overview of medical office demand relevant to Westchase's healthcare tenant base.",
  },
  {
    title: "Tampa Bay Grocery-Anchored Retail Investment 2026",
    href: "/blog/tampa-bay-grocery-anchored-retail-investment-2026",
    description:
      "Grocery-anchored centers are the core of Westchase's neighborhood retail investment thesis.",
  },
  {
    title: "Owner-User Commercial Real Estate: Buy vs. Lease",
    href: "/blog/tampa-bay-owner-user-commercial-real-estate-buy-vs-lease",
    description:
      "Full analysis of the buy-versus-lease decision directly applicable to Westchase medical and professional tenants.",
  },
  {
    title: "SBA 504 Loan for Commercial Real Estate in Tampa Bay",
    href: "/blog/sba-504-loan-commercial-real-estate-tampa-bay",
    description:
      "The low-down-payment financing tool enabling owner-user purchases across the Westchase corridor.",
  },
  {
    title: "Tampa Hillsborough County Commercial Real Estate Guide 2026",
    href: "/blog/tampa-hillsborough-commercial-real-estate-guide-2026",
    description:
      "Broad Hillsborough County context for understanding how Westchase fits into the larger Tampa market.",
  },
];

export default function BlogPost() {
  return (
    <>
      <SchemaOrg schema={schema} />

      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Blog", href: "/blog" },
          {
            label: "Westchase Commercial Real Estate 2026",
            href: "/blog/westchase-commercial-real-estate-2026",
          },
        ]}
      />

      <Hero
        backgroundImage="https://images.unsplash.com/photo-1524813686514-a57563d77965?w=1600&h=900&fit=crop"
        title="Westchase Commercial Real Estate 2026: Northwest Tampa's Most Affluent Master-Planned Market"
        subtitle="Westchase Town Center won TBBJ&apos;s Best Retail Deal of 2026 — and that transaction is only the most visible sign of a commercial market that remains tight, well-capitalized, and strategically undervalued relative to its demographics."
      />

      <article className="prose-hencre mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        <h2>
          Why Is Westchase One of Northwest Tampa&apos;s Most Overlooked Commercial
          Investment Opportunities?
        </h2>
        <p>
          Westchase is a master-planned community in northwest Hillsborough County — ZIP code
          33626 — that occupies a geographic and demographic position rarely replicated elsewhere
          in the Tampa Bay market. It sits between the Veterans Expressway to the east, the
          growing Pasco County residential pipeline to the north via Sheldon Road, and the
          established affluent communities of Carrollwood and Citrus Park to the east. The result
          is a commercial market that serves one of the highest-income residential bases in
          Hillsborough County with a supply-constrained commercial inventory built into the
          master-plan itself.
        </p>
        <p>
          Unlike older suburban markets where strip centers sprawl along arterials with minimal
          planning, Westchase&apos;s commercial nodes were designed as neighborhood amenities rather
          than afterthoughts. That design decision created walkable, community-integrated retail
          that is difficult to replicate and even harder to displace — which is exactly why
          institutional capital recognized the Westchase Town Center transaction in 2026 as the{" "}
          <strong>Best Retail Deal of the year</strong> according to the Tampa Bay Business
          Journal. When the market&apos;s most active capital allocators are recognizing
          Westchase assets, private investors and business owners should be paying attention.
        </p>
        <p>
          The broader northwest Hillsborough County commercial context is covered in our guide to{" "}
          <Link
            href="/blog/citrus-park-odessa-carrollwood-commercial-real-estate-2026"
            className="text-accent underline"
          >
            Citrus Park, Odessa &amp; Carrollwood commercial real estate
          </Link>
          , which details the Veterans Expressway corridor that connects Westchase to the
          rest of northwest Tampa.
        </p>

        <h2>What Makes Westchase&apos;s Commercial Market Structurally Different?</h2>
        <p>
          Most Tampa Bay suburban commercial markets grew organically along arterials, producing
          commercial inventory that tracks traffic counts and responds to residential density
          over time. Westchase was different from inception. The master plan created commercial
          nodes at deliberate locations, sized them to serve the planned residential population,
          and embedded walkability features, internal road networks, and community gathering spaces
          that generated retail traffic beyond what raw vehicular counts would predict.
        </p>
        <p>
          The practical effect for investors and tenants is a market where vacancy stays low
          not primarily because demand is high — though it is — but because supply is structurally
          capped. There is no undeveloped commercial land within the Westchase community boundaries
          waiting to absorb expansion demand. What exists is what exists: an acquisition and lease
          market, not a development market. That supply ceiling, combined with continued
          residential growth north of the community in Pasco County sending demand south along
          Sheldon Road, is the core investment thesis for Westchase commercial real estate in 2026
          and beyond.
        </p>
        <p>
          The{" "}
          <Link
            href="/blog/tampa-hillsborough-commercial-real-estate-guide-2026"
            className="text-accent underline"
          >
            Hillsborough County commercial market overview
          </Link>{" "}
          provides the broader context for understanding how Westchase fits within the county&apos;s
          commercial hierarchy.
        </p>

        <h2>What Are the Key Commercial Nodes and Corridors in Westchase?</h2>
        <p>
          Westchase&apos;s commercial activity concentrates in several distinct nodes, each with
          its own character and tenant mix.
        </p>
        <p>
          <strong>Westchase Town Center:</strong> The community&apos;s signature commercial node
          sits at the heart of the master plan and features a mix of restaurants, boutique retail,
          personal services, fitness, and professional offices in a walkable, street-front format
          that is rare in northwest Tampa. The 2026 sale of Westchase Town Center — awarded Best
          Retail Deal of the year by the Tampa Bay Business Journal — signals both the asset&apos;s
          quality and institutional investors&apos; confidence in community-format retail in
          high-income suburban markets. For tenants, a new institutional owner typically brings
          capital for tenant improvement allowances and a professional leasing approach; expect
          increased competition for available spaces following the transaction.
        </p>
        <p>
          <strong>West Linebaugh Avenue corridor:</strong> West Linebaugh is Westchase&apos;s
          primary commercial arterial, carrying the submarket&apos;s highest average daily traffic
          counts and supporting a dense mix of grocery-anchored centers, neighborhood retail,
          and national QSR positions. The corridor&apos;s traffic counts benefit from its east-west
          function connecting the Veterans Expressway interchange to the interior of the community
          and beyond into Oldsmar and Safety Harbor to the west. Grocery-anchored investment
          along West Linebaugh follows the thesis we cover in our{" "}
          <Link
            href="/blog/tampa-bay-grocery-anchored-retail-investment-2026"
            className="text-accent underline"
          >
            Tampa Bay grocery-anchored retail guide
          </Link>
          : necessity-driven anchor tenants produce stable occupancy and reliable cap rates even
          in uncertain retail environments.
        </p>
        <p>
          <strong>Veterans Expressway (SR-589) interchange at Linebaugh:</strong> The interchange
          node concentrates highway-oriented uses: hotels, gas and convenience retail, QSR
          drive-throughs, and high-visibility national tenant positions that require maximum
          regional accessibility. Available land at this interchange is effectively exhausted;
          the investment market is built around acquiring existing positions rather than
          developing new ones. For tenants seeking expressway-adjacent visibility, the practical
          choice in 2026 is lease negotiation on existing space rather than waiting for new
          construction that is unlikely to materialize within the Westchase market boundaries.
        </p>
        <p>
          <strong>Sheldon Road north-south corridor:</strong> Sheldon Road connects Westchase
          northward toward Land O&apos; Lakes and the rapidly growing Pasco County residential
          market. The corridor is commercially less dense than Linebaugh but is absorbing overflow
          demand as the residential buildout north of the Westchase community continues. Medical
          offices, childcare centers, and service retail are the primary categories finding value
          on Sheldon Road today. See our overview of the{" "}
          <Link
            href="/blog/land-o-lakes-pasco-county-commercial-real-estate-2026"
            className="text-accent underline"
          >
            Land O&apos; Lakes commercial market
          </Link>{" "}
          to understand the demand pressure approaching Westchase from the north.
        </p>
        <p>
          <strong>Embedded neighborhood nodes:</strong> The Westchase master plan includes
          smaller commercial clusters within individual neighborhoods — the kind of
          five-to-fifteen-unit centers that house a dry cleaner, a neighborhood salon, a
          tutoring center, and a coffee shop within walking distance of residences. These nodes
          perform quietly but consistently, with long-term tenants who serve a captured
          neighborhood audience and rarely turn over. For investors, they represent a
          less-liquid but highly stable segment of the Westchase commercial market.
        </p>

        <h2>Which Tenant Categories Are Best Positioned in Westchase in 2026?</h2>
        <p>
          Westchase&apos;s demographic profile shapes commercial demand in ways that investors and
          business operators should understand before evaluating space. The community&apos;s
          household incomes rank consistently in the top tier of Hillsborough County ZIP codes,
          and the resident profile tilts toward dual-income professional households, families
          with children in private and public schools, and established homeowners who are
          approaching or in their peak earning years.
        </p>
        <p>
          <strong>Medical and dental practices</strong> are among the highest-performing
          commercial tenants in Westchase. The income and insurance profile supports premium
          out-of-pocket care, and the population age distribution creates demand across pediatric,
          adult primary, dental, dermatology, and specialty aesthetics categories. The emergence
          of dental service organizations (DSOs) has increased competition for well-located
          medical office space in high-income suburban markets like Westchase — if you are a
          practice evaluating ownership versus leasing, our{" "}
          <Link
            href="/blog/tampa-bay-dental-office-dso-cre-2026"
            className="text-accent underline"
          >
            Tampa Bay dental office and DSO commercial real estate guide
          </Link>{" "}
          covers the market dynamics directly. For the broader medical office context, see our{" "}
          <Link
            href="/blog/tampa-bay-medical-office-real-estate-2026"
            className="text-accent underline"
          >
            Tampa Bay medical office real estate overview
          </Link>
          .
        </p>
        <p>
          <strong>Financial and professional services</strong> — wealth management, estate law,
          certified public accounting, mortgage origination, and insurance — consistently find
          the client base they need within the Westchase residential community. Established
          practitioners who have operated in the market for years tend to prefer ownership
          over long-term lease exposure; for those evaluating that decision, our{" "}
          <Link
            href="/blog/tampa-bay-owner-user-commercial-real-estate-buy-vs-lease"
            className="text-accent underline"
          >
            owner-user buy-versus-lease guide
          </Link>{" "}
          walks through the financial framework in detail, and our{" "}
          <Link
            href="/blog/sba-504-loan-commercial-real-estate-tampa-bay"
            className="text-accent underline"
          >
            SBA 504 financing guide
          </Link>{" "}
          explains the low-down-payment path to ownership.
        </p>
        <p>
          <strong>Boutique fitness and wellness</strong> has built a strong presence in Westchase
          and continues to generate consistent lease demand. The demographics support premium
          price points, and the community&apos;s walkable format makes in-person fitness and
          wellness services a natural fit. Med-spa, IV therapy, cryotherapy, and aesthetics
          concepts represent the fastest-growing segment of the category and are actively seeking
          well-located retail space in the same nodes that traditional fitness occupies.
        </p>
        <p>
          <strong>Food and beverage</strong> demand is high relative to available supply, particularly
          for fast-casual and sit-down concepts that complement the walkable Town Center format.
          Independent restaurant operators who invest in the experience-driven format preferred
          by Westchase&apos;s demographic typically outperform comparable concepts in lower-income
          suburban markets. Quick-service drive-through demand along Linebaugh remains strong,
          and the constrained land supply at the best positions means that existing drive-through
          tenants are extremely sticky — which is good news for investors holding those assets.
        </p>
        <p>
          <strong>Childcare and enrichment</strong> demand is a natural fit for the family-heavy
          residential base. Childcare centers, tutoring programs, music and arts studios, and
          youth sports training concepts all have track records in Westchase and face consistent
          demand from the community&apos;s family-oriented demographic.
        </p>

        <h2>What Do Investors Need to Know About Westchase Cap Rates and Pricing in 2026?</h2>
        <p>
          Westchase commercial assets in 2026 trade at cap rates that reflect the market&apos;s
          demographic quality and supply constraints. Retail cap rates in the submarket are
          broadly consistent with the northwest Tampa corridor range — anchored grocery and
          necessity retail trades in the mid-5% to low-6% range, while smaller inline strip
          centers and service-oriented retail trade in the 6% to 7% range depending on tenant
          credit quality and lease term remaining. Medical office in Westchase commands cap
          rates at or below the retail range for well-tenanted assets with long-term leases,
          particularly where the tenant base includes healthcare systems or dental service
          organizations with strong credit profiles.
        </p>
        <p>
          The Westchase Town Center transaction in 2026 represents the benchmark for community
          retail pricing in the submarket: institutional capital acquired a walkable, mixed-use
          center at pricing that reflects confidence in community-format retail in high-income
          suburban markets. For private investors evaluating Westchase acquisitions, that
          transaction establishes a floor for quality assets and sets realistic expectations
          for comparable properties. For the ROI framework to apply when underwriting any Tampa
          Bay commercial acquisition, our{" "}
          <Link
            href="/blog/how-to-calculate-commercial-property-roi"
            className="text-accent underline"
          >
            commercial property ROI calculation guide
          </Link>{" "}
          provides the full methodology.
        </p>
        <p>
          Insurance costs remain a material underwriting input for all Florida commercial
          real estate in 2026. Westchase properties, like all Hillsborough County commercial
          assets, carry insurance cost exposure that investors must model carefully. Our{" "}
          <Link
            href="/blog/florida-insurance-crisis-investment-properties"
            className="text-accent underline"
          >
            Florida property insurance guide for investment properties
          </Link>{" "}
          details what investors need to know before closing.
        </p>

        <h2>How Does Westchase Compare to Nearby Northwest Tampa Submarkets?</h2>
        <p>
          Investors and tenants evaluating Westchase frequently compare it to Citrus Park,
          Carrollwood, Odessa, and Lutz — the adjacent northwest Hillsborough corridors that
          form a continuous band of high-income commercial opportunity.
        </p>
        <p>
          Relative to Citrus Park and Carrollwood, Westchase tends to trade at a slight premium
          for community-format retail given the master-plan design and walkable node concentration.
          Strip centers on comparable arterials in Citrus Park and Carrollwood trade at broadly
          similar cap rates, but Westchase Town Center and similar nodes command a quality
          premium that reflects the differentiated product type. For tenants, Citrus Park offers
          higher-traffic positions near the Veterans Expressway-Gunn Highway nodes and the
          Westfield mall ecosystem, while Westchase offers a more neighborhood-integrated
          environment with a captured customer base.
        </p>
        <p>
          Relative to South Tampa and Westshore, Westchase offers a meaningfully less competitive
          acquisition environment with comparable demographics. South Tampa office and retail
          assets frequently trade at sub-5% cap rates in liquid corridors, while Westchase
          offers additional yield for investors willing to accept a less liquid submarket. For
          tenants, South Tampa and Westshore rents have outpaced Westchase over the past three
          years, making Westchase an increasingly attractive relative value for businesses that
          can serve the northwest Tampa customer base from a Westchase location.
        </p>
        <p>
          If you are exploring options across northwest Tampa and want to understand how the
          submarkets compare on a property-by-property basis, speaking with a broker who has
          covered this corridor through multiple cycles is the fastest way to calibrate your
          analysis. Barrett Henry has worked with commercial tenants and investors across all
          of these submarkets and can help you evaluate where the best fit lies for your
          specific requirements.
        </p>

        <FAQAccordion items={faqItems} />
      </article>

      <CTASection
        heading="Ready to Explore Westchase Commercial Real Estate?"
        body="Whether you are a tenant searching for the right space in a high-income northwest Tampa community, or an investor looking to acquire a stable commercial asset in a supply-constrained market, Barrett Henry brings 23+ years of Tampa Bay commercial real estate experience to your search. Call (813) 733-7907 or fill out the form to get started."
        buttonText="Contact Barrett"
        buttonHref="/contact"
      />

      <RelatedLinks links={relatedLinks} />
    </>
  );
}
