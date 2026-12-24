import React from 'react'

import "./pages.css"
import Header from '../components/Header';
import Footer from '../components/Footer';

function Industries() {

    const industries = [
  {
    id: 1,
    category: "HEALTHCARE",
    title: "Healthcare & Clinical Ops",
    icon: "local_hospital",
    description:
      "Patient intake portals, appointment scheduling, diagnostic workflows, and AI-assisted clinical documentation built with strict data privacy controls.",
    services: [
      "Telehealth",
      "EHR Integrations",
      "AI Triage"
    ],
    linkText: "Discuss Solution",
    link: "#contact"
  },
  {
    id: 2,
    category: "EDUCATION",
    title: "Education & EdTech Platforms",
    icon: "school",
    description:
      "Learning management systems, student enrollment portals, live assessment tools, and campus analytics dashboards designed for accessibility.",
    services: [
      "LMS",
      "Student Portals",
      "Analytics"
    ],
    linkText: "Discuss Solution",
    link: "#contact"
  },
  {
    id: 3,
    category: "FINANCE",
    title: "Finance & FinTech Systems",
    icon: "account_balance",
    description:
      "Automated reconciliation engines, multi-currency ledgers, KYC onboarding flows, and real-time risk monitoring with full audit trails.",
    services: [
      "Ledgers",
      "KYC",
      "Risk Telemetry"
    ],
    linkText: "Discuss Solution",
    link: "#contact"
  },
  {
    id: 4,
    category: "E-COMMERCE",
    title: "E-Commerce & Retail Cloud",
    icon: "shopping_bag",
    description:
      "High-throughput storefronts, B2B wholesale ordering, omnichannel inventory sync, and personalized search & recommendation engines.",
    services: [
      "B2B Commerce",
      "Inventory",
      "Checkout"
    ],
    linkText: "Discuss Solution",
    link: "#contact"
  },
  {
    id: 5,
    category: "REAL ESTATE",
    title: "Real Estate & PropTech",
    icon: "apartment",
    description:
      "Property listing marketplaces, commercial lease management, tenant service portals, and portfolio yield analytics.",
    services: [
      "Leasing",
      "Tenant Portals",
      "Analytics"
    ],
    linkText: "Discuss Solution",
    link: "#contact"
  },
  {
    id: 6,
    category: "MANUFACTURING",
    title: "Manufacturing & Supply Chain",
    icon: "precision_manufacturing",
    description:
      "Production scheduling, quality inspection apps, supplier procurement portals, and predictive equipment maintenance dashboards.",
    services: [
      "ERP",
      "Quality QA",
      "Telemetry"
    ],
    linkText: "Discuss Solution",
    link: "#contact"
  },
  {
    id: 7,
    category: "STARTUPS",
    title: "High-Growth Startups",
    icon: "rocket_launch",
    description:
      "MVP-to-Scale architecture, rapid SaaS product builds, and dedicated full-stack pods that ship production releases without technical debt.",
    services: [
      "SaaS",
      "Rapid MVP",
      "Scale Architecture"
    ],
    linkText: "Discuss Solution",
    link: "#contact"
  },
  {
    id: 8,
    category: "PROFESSIONAL SERVICES",
    title: "Professional Services",
    icon: "business_center",
    description:
      "Client engagement portals, automated time & billing workflows, and AI knowledge search for legal, advisory, and consulting firms.",
    services: [
      "Client Portals",
      "Billing",
      "Knowledge AI"
    ],
    linkText: "Discuss Solution",
    link: "#contact"
  }
];
   

    return (
        <>
            <Header />
    

            <main id="industries" className="flex-1">

                {/* <!-- Hero --> */}
                <section className="bg-light-surface-subtle border-b border-light-outline py-12 md:py-section-lg">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 flex flex-col gap-gutter-md">
                        <div className="inline-flex items-center gap-gutter-sm self-start px-3.5 py-1.5 rounded-full bg-light-primary-container border border-primary-90">
                            <span className="w-2 h-2 rounded-full bg-brand-orange" aria-hidden="true"></span>
                            <span className="font-mono text-mono-sm text-light-on-primary-container" data-design-text-token="mono-sm">DOMAIN EXPERTISE</span>
                        </div>
                        <h1 data-component-id="typography-display" data-component-type="typography" data-component-variant="display" data-design-text-token="display-lg" className="font-headline text-headline-md md:text-[clamp(2.125rem,9vw,3.75rem)] leading-tight text-light-secondary text-balance max-w-4xl">
                            Tailored Technology for Eight Core Industries
                        </h1>
                        <p className="font-body text-body-sm sm:text-body-md md:text-body-lg text-light-on-surface-variant max-w-prose text-pretty" data-design-text-token="body-lg">
                            We pair deep software engineering with sector-specific compliance, workflow, and operational requirements across regulated and high-growth markets.
                        </p>
                    </div>
                </section>

                {/* <!-- 8 Industry Cards --> */}
                <section className="bg-light-surface py-12 md:py-section-lg border-b border-light-outline">

                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">

                        {/* <!-- 1. Healthcare --> */}

                        {industries.map((item) => (
                           <article key={item.id} className="h-full bg-light-surface-subtle border border-light-outline rounded-lg p-8 flex flex-col justify-between gap-gutter-md">
                            <div className="flex flex-col gap-gutter-sm">
                                <div className="flex items-center justify-between">
                                    <span className="inline-flex items-center justify-center w-12 h-12 rounded-md bg-light-primary-container text-light-primary">
                                        <span className="material-symbols-outlined text-headline-md" aria-hidden="true">{item.icon}</span>
                                    </span>
                                    <span className="font-mono text-mono-sm text-light-primary" data-design-text-token="mono-sm">{item.category}</span>
                                </div>
                                <h2 className="font-headline text-headline-sm md:text-headline-md text-light-secondary mt-2" data-design-text-token="headline-md">{item.title}</h2>
                                <p className="font-body text-body-sm md:text-body-md text-light-on-surface-variant text-pretty" data-design-text-token="body-md">
                                    {item.description}
                                </p>
                            </div>
                            <div className="pt-4 border-t border-light-outline flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                                <span className="font-body text-mono-sm md:text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">{item.services.join(" • ")}</span>
                                <a href="#contact" className="font-body text-label-sm md:text-label-md text-light-primary hover:text-primary-10" data-design-text-token="label-md">{item.linkText} →</a>
                            </div>
                        </article>
                        ))}
                       

                    </div>

                </section>

            </main>

            {/* end main */}

            <Footer />
        </>
    );
}


export default Industries