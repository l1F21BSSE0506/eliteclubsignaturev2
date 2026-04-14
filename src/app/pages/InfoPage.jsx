import { Link, useLocation } from "react-router";
import { ArrowRight } from "lucide-react";

const pageContent = {
  "/about": {
    eyebrow: "Brand Story",
    title: "About Elite Club Signature",
    description:
      "Elite Club Signature is a modern Pakistani fashion brand focused on premium fabrics, timeless styling, and a polished online shopping experience.",
    sections: [
      "Designed to stay visually true to the original Figma concept while being production-ready for future backend integration.",
      "Structured for catalogs, customer accounts, order management, promotions, and shipping workflows.",
      "Built with React and Tailwind CSS so the frontend can grow into a full ecommerce platform."
    ]
  },
  "/careers": {
    eyebrow: "Join Us",
    title: "Careers",
    description:
      "This careers page is ready for future integration with an applicant tracking system or custom admin dashboard.",
    sections: [
      "Create role listings from your backend or CMS.",
      "Connect applications to email, HR tools, or a database.",
      "Keep the current UI while replacing placeholder content with live openings."
    ]
  },
  "/stores": {
    eyebrow: "Visit Us",
    title: "Store Locator",
    description:
      "This section is prepared for future store location data, maps, opening hours, and contact details.",
    sections: [
      "Add branch data from a REST API or admin panel.",
      "Integrate Google Maps or Mapbox without changing the page layout.",
      "Support click-to-call, directions, and stock-by-store later."
    ]
  },
  "/blog": {
    eyebrow: "Editorial",
    title: "Blog",
    description:
      "This blog page can later connect to a CMS for fashion stories, product launches, and seasonal campaigns.",
    sections: [
      "Render post cards from dynamic content.",
      "Support categories, tags, and SEO metadata.",
      "Reuse the same design language across content and commerce."
    ]
  },
  "/press": {
    eyebrow: "Media",
    title: "Press",
    description:
      "This page is ready for brand announcements, press kits, and media resources.",
    sections: [
      "Publish coverage, announcements, and downloadable assets.",
      "Add contact forms or media inquiry endpoints later.",
      "Keep the current brand styling consistent with the storefront."
    ]
  },
  "/faq": {
    eyebrow: "Support",
    title: "Frequently Asked Questions",
    description:
      "This support page is prepared for common ecommerce questions around sizing, shipping, and returns.",
    sections: [
      "Replace placeholder copy with CMS-managed FAQs.",
      "Group by topic for delivery, orders, payments, and products.",
      "Keep support content searchable in the future."
    ]
  },
  "/size-guide": {
    eyebrow: "Fit Help",
    title: "Size Guide",
    description:
      "This page can later be populated from structured size-chart data per category and product type.",
    sections: [
      "Store size tables by product category.",
      "Render body measurements and fit tips dynamically.",
      "Link each product detail page to its relevant guide."
    ]
  },
  "/shipping": {
    eyebrow: "Delivery",
    title: "Shipping Policy",
    description:
      "This page is ready for real shipping rules, service areas, delivery times, and courier policies.",
    sections: [
      "Map shipping methods to backend-calculated rates.",
      "Show estimated delivery windows by city or region.",
      "Connect to logistics integrations later."
    ]
  },
  "/returns": {
    eyebrow: "Returns",
    title: "Return Policy",
    description:
      "This return policy page can support real order-linked return requests in a future full-stack build.",
    sections: [
      "Display eligibility windows and product conditions.",
      "Attach return reasons and status tracking to orders.",
      "Connect customer support and warehouse workflows later."
    ]
  },
  "/privacy": {
    eyebrow: "Legal",
    title: "Privacy Policy",
    description:
      "This legal page is ready for finalized compliance copy once your data collection and backend flows are in place.",
    sections: [
      "Document account, checkout, and analytics data handling.",
      "Add cookie consent and retention details later.",
      "Maintain the same storefront look without UI changes."
    ]
  },
  "/terms": {
    eyebrow: "Legal",
    title: "Terms of Service",
    description:
      "This page can hold your formal terms for browsing, ordering, payments, cancellations, and disputes.",
    sections: [
      "Align terms with payment providers and courier rules.",
      "Reference return and privacy policies consistently.",
      "Swap in final approved legal content later."
    ]
  }
};

const fallbackContent = {
  eyebrow: "Coming Soon",
  title: "Page In Progress",
  description:
    "This page is part of the storefront structure and is ready to be connected to real backend or CMS content later.",
  sections: [
    "The route is active so navigation stays functional.",
    "The UI remains consistent with the rest of the storefront.",
    "The content can be replaced without redesigning the page."
  ]
};

const InfoPage = () => {
  const location = useLocation();
  const content = pageContent[location.pathname] || fallbackContent;

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <p className="text-[#C9A96E] text-xs font-bold tracking-[0.35em] uppercase mb-4">
            {content.eyebrow}
          </p>
          <h1 className="text-3xl sm:text-4xl font-black text-[#1a1a2e] mb-5">
            {content.title}
          </h1>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed max-w-3xl">
            {content.description}
          </p>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        <div className="grid gap-4">
          {content.sections.map((section) => (
            <div
              key={section}
              className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm"
            >
              <p className="text-gray-600 leading-relaxed">{section}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-[#1a1a2e] text-white px-6 py-3 rounded-full font-bold text-sm uppercase tracking-wider hover:bg-[#C9A96E] transition-colors"
          >
            Back Home
            <ArrowRight size={14} />
          </Link>
          <Link
            to="/category/women"
            className="inline-flex items-center gap-2 border border-gray-200 text-gray-700 px-6 py-3 rounded-full font-bold text-sm uppercase tracking-wider hover:border-[#1a1a2e] transition-colors"
          >
            Browse Collection
          </Link>
        </div>
      </section>
    </div>
  );
};

export { InfoPage };
