import React from 'react'

import "./pages.css"
import Header from '../components/Header';
import Footer from '../components/Footer';

function Industries() {
    const industries = [
        "Healthcare",
        "Education",
        "E-Commerce",
        "Finance",
        "Real Estate",
        "Manufacturing",
        "Startups",
        "Professional Services"
    ];

    return (
        <>
            <Header />
            {/* <PageBanner
                subtitle="INDUSTRIES"
                title="Technology Across Industries"
                description="Digital solutions designed for different business sectors."
            />

            <section classNameName="section">
                <div classNameName="container grid1">
                    {industries.map((industry) => (
                        <div classNameName="service-card" key={industry}>
                            <div classNameName="service-icon">◎</div>
                            <h3>{industry}</h3>
                            <p>
                                Technology solutions designed to
                                support your industry requirements.
                            </p>
                        </div>
                    ))}
                </div>
            </section> */}

            {/* main section */}

            <main id="industries" className="flex-1">

                {/* <!-- Hero --> */}
                <section className="bg-light-surface-subtle border-b border-light-outline py-12 md:py-section-lg">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 flex flex-col gap-gutter-md">
                        <div className="inline-flex items-center gap-gutter-sm self-start px-3.5 py-1.5 rounded-full bg-light-primary-container border border-primary-90">
                            <span className="w-2 h-2 rounded-full bg-brand-orange" aria-hidden="true"></span>
                            <span className="font-mono text-mono-sm text-light-on-primary-container" data-design-text-token="mono-sm">DOMAIN EXPERTISE</span>
                        </div>
                        <h1 data-component-id="typography-display" data-component-type="typography" data-component-variant="display" data-design-text-token="display-lg" className="font-headline text-[clamp(2.125rem,9vw,3.75rem)] leading-tight text-light-secondary text-balance max-w-4xl">
                            Tailored Technology for Eight Core Industries
                        </h1>
                        <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty" data-design-text-token="body-lg">
                            We pair deep software engineering with sector-specific compliance, workflow, and operational requirements across regulated and high-growth markets.
                        </p>
                    </div>
                </section>

                {/* <!-- 8 Industry Cards --> */}
                <section className="bg-light-surface py-12 md:py-section-lg border-b border-light-outline">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">

                        {/* <!-- 1. Healthcare --> */}
                        <article className="h-full bg-light-surface-subtle border border-light-outline rounded-lg p-8 flex flex-col justify-between gap-gutter-md">
                            <div className="flex flex-col gap-gutter-sm">
                                <div className="flex items-center justify-between">
                                    <span className="inline-flex items-center justify-center w-12 h-12 rounded-md bg-light-primary-container text-light-primary">
                                        <span className="material-symbols-outlined text-headline-md" aria-hidden="true">local_hospital</span>
                                    </span>
                                    <span className="font-mono text-mono-sm text-light-primary" data-design-text-token="mono-sm">HEALTHCARE</span>
                                </div>
                                <h2 className="font-headline text-headline-md text-light-secondary mt-2" data-design-text-token="headline-md">Healthcare &amp; Clinical Ops</h2>
                                <p className="font-body text-body-md text-light-on-surface-variant text-pretty" data-design-text-token="body-md">
                                    Patient intake portals, appointment scheduling, diagnostic workflows, and AI-assisted clinical documentation built with strict data privacy controls.
                                </p>
                            </div>
                            <div className="pt-4 border-t border-light-outline flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                                <span className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">Telehealth • EHR Integrations • AI Triage</span>
                                <a href="#contact" className="font-body text-label-md text-light-primary hover:text-primary-10" data-design-text-token="label-md">Discuss Solution →</a>
                            </div>
                        </article>

                        {/* <!-- 2. Education --> */}
                        <article className="h-full bg-light-surface-subtle border border-light-outline rounded-lg p-8 flex flex-col justify-between gap-gutter-md">
                            <div className="flex flex-col gap-gutter-sm">
                                <div className="flex items-center justify-between">
                                    <span className="inline-flex items-center justify-center w-12 h-12 rounded-md bg-light-primary-container text-light-primary">
                                        <span className="material-symbols-outlined text-headline-md" aria-hidden="true">school</span>
                                    </span>
                                    <span className="font-mono text-mono-sm text-light-primary" data-design-text-token="mono-sm">EDUCATION</span>
                                </div>
                                <h2 className="font-headline text-headline-md text-light-secondary mt-2" data-design-text-token="headline-md">Education &amp; EdTech Platforms</h2>
                                <p className="font-body text-body-md text-light-on-surface-variant text-pretty" data-design-text-token="body-md">
                                    Learning management systems, student enrollment portals, live assessment tools, and campus analytics dashboards designed for accessibility.
                                </p>
                            </div>
                            <div className="pt-4 border-t border-light-outline flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                                <span className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">LMS • Student Portals • Analytics</span>
                                <a href="#contact" className="font-body text-label-md text-light-primary hover:text-primary-10" data-design-text-token="label-md">Discuss Solution →</a>
                            </div>
                        </article>

                        {/* <!-- 3. Finance --> */}
                        <article className="h-full bg-light-surface-subtle border border-light-outline rounded-lg p-8 flex flex-col justify-between gap-gutter-md">
                            <div className="flex flex-col gap-gutter-sm">
                                <div className="flex items-center justify-between">
                                    <span className="inline-flex items-center justify-center w-12 h-12 rounded-md bg-light-primary-container text-light-primary">
                                        <span className="material-symbols-outlined text-headline-md" aria-hidden="true">account_balance</span>
                                    </span>
                                    <span className="font-mono text-mono-sm text-light-primary" data-design-text-token="mono-sm">FINANCE</span>
                                </div>
                                <h2 className="font-headline text-headline-md text-light-secondary mt-2" data-design-text-token="headline-md">Finance &amp; FinTech Systems</h2>
                                <p className="font-body text-body-md text-light-on-surface-variant text-pretty" data-design-text-token="body-md">
                                    Automated reconciliation engines, multi-currency ledgers, KYC onboarding flows, and real-time risk monitoring with full audit trails.
                                </p>
                            </div>
                            <div className="pt-4 border-t border-light-outline flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                                <span className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">Ledgers • KYC • Risk Telemetry</span>
                                <a href="#contact" className="font-body text-label-md text-light-primary hover:text-primary-10" data-design-text-token="label-md">Discuss Solution →</a>
                            </div>
                        </article>

                        {/* <!-- 4. E-Commerce --> */}
                        <article className="h-full bg-light-surface-subtle border border-light-outline rounded-lg p-8 flex flex-col justify-between gap-gutter-md">
                            <div className="flex flex-col gap-gutter-sm">
                                <div className="flex items-center justify-between">
                                    <span className="inline-flex items-center justify-center w-12 h-12 rounded-md bg-light-primary-container text-light-primary">
                                        <span className="material-symbols-outlined text-headline-md" aria-hidden="true">shopping_bag</span>
                                    </span>
                                    <span className="font-mono text-mono-sm text-light-primary" data-design-text-token="mono-sm">E-COMMERCE</span>
                                </div>
                                <h2 className="font-headline text-headline-md text-light-secondary mt-2" data-design-text-token="headline-md">E-Commerce &amp; Retail Cloud</h2>
                                <p className="font-body text-body-md text-light-on-surface-variant text-pretty" data-design-text-token="body-md">
                                    High-throughput storefronts, B2B wholesale ordering, omnichannel inventory sync, and personalized search &amp; recommendation engines.
                                </p>
                            </div>
                            <div className="pt-4 border-t border-light-outline flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                                <span className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">B2B Commerce • Inventory • Checkout</span>
                                <a href="#contact" className="font-body text-label-md text-light-primary hover:text-primary-10" data-design-text-token="label-md">Discuss Solution →</a>
                            </div>
                        </article>

                        {/* <!-- 5. Real Estate --> */}
                        <article className="h-full bg-light-surface-subtle border border-light-outline rounded-lg p-8 flex flex-col justify-between gap-gutter-md">
                            <div className="flex flex-col gap-gutter-sm">
                                <div className="flex items-center justify-between">
                                    <span className="inline-flex items-center justify-center w-12 h-12 rounded-md bg-light-primary-container text-light-primary">
                                        <span className="material-symbols-outlined text-headline-md" aria-hidden="true">apartment</span>
                                    </span>
                                    <span className="font-mono text-mono-sm text-light-primary" data-design-text-token="mono-sm">REAL ESTATE</span>
                                </div>
                                <h2 className="font-headline text-headline-md text-light-secondary mt-2" data-design-text-token="headline-md">Real Estate &amp; PropTech</h2>
                                <p className="font-body text-body-md text-light-on-surface-variant text-pretty" data-design-text-token="body-md">
                                    Property listing marketplaces, commercial lease management, tenant service portals, and portfolio yield analytics.
                                </p>
                            </div>
                            <div className="pt-4 border-t border-light-outline flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                                <span className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">Leasing • Tenant Portals • Analytics</span>
                                <a href="#contact" className="font-body text-label-md text-light-primary hover:text-primary-10" data-design-text-token="label-md">Discuss Solution →</a>
                            </div>
                        </article>

                        {/* <!-- 6. Manufacturing --> */}
                        <article className="h-full bg-light-surface-subtle border border-light-outline rounded-lg p-8 flex flex-col justify-between gap-gutter-md">
                            <div className="flex flex-col gap-gutter-sm">
                                <div className="flex items-center justify-between">
                                    <span className="inline-flex items-center justify-center w-12 h-12 rounded-md bg-light-primary-container text-light-primary">
                                        <span className="material-symbols-outlined text-headline-md" aria-hidden="true">precision_manufacturing</span>
                                    </span>
                                    <span className="font-mono text-mono-sm text-light-primary" data-design-text-token="mono-sm">MANUFACTURING</span>
                                </div>
                                <h2 className="font-headline text-headline-md text-light-secondary mt-2" data-design-text-token="headline-md">Manufacturing &amp; Supply Chain</h2>
                                <p className="font-body text-body-md text-light-on-surface-variant text-pretty" data-design-text-token="body-md">
                                    Production scheduling, quality inspection apps, supplier procurement portals, and predictive equipment maintenance dashboards.
                                </p>
                            </div>
                            <div className="pt-4 border-t border-light-outline flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                                <span className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">ERP • Quality QA • Telemetry</span>
                                <a href="#contact" className="font-body text-label-md text-light-primary hover:text-primary-10" data-design-text-token="label-md">Discuss Solution →</a>
                            </div>
                        </article>

                        {/* <!-- 7. Startups --> */}
                        <article className="h-full bg-light-surface-subtle border border-light-outline rounded-lg p-8 flex flex-col justify-between gap-gutter-md">
                            <div className="flex flex-col gap-gutter-sm">
                                <div className="flex items-center justify-between">
                                    <span className="inline-flex items-center justify-center w-12 h-12 rounded-md bg-light-primary-container text-light-primary">
                                        <span className="material-symbols-outlined text-headline-md" aria-hidden="true">rocket_launch</span>
                                    </span>
                                    <span className="font-mono text-mono-sm text-light-primary" data-design-text-token="mono-sm">STARTUPS</span>
                                </div>
                                <h2 className="font-headline text-headline-md text-light-secondary mt-2" data-design-text-token="headline-md">High-Growth Startups</h2>
                                <p className="font-body text-body-md text-light-on-surface-variant text-pretty" data-design-text-token="body-md">
                                    MVP-to-Scale architecture, rapid SaaS product builds, and dedicated full-stack pods that ship production releases without technical debt.
                                </p>
                            </div>
                            <div className="pt-4 border-t border-light-outline flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                                <span className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">SaaS • Rapid MVP • Scale Architecture</span>
                                <a href="#contact" className="font-body text-label-md text-light-primary hover:text-primary-10" data-design-text-token="label-md">Discuss Solution →</a>
                            </div>
                        </article>

                        {/* <!-- 8. Professional Services --> */}
                        <article className="h-full bg-light-surface-subtle border border-light-outline rounded-lg p-8 flex flex-col justify-between gap-gutter-md">
                            <div className="flex flex-col gap-gutter-sm">
                                <div className="flex items-center justify-between">
                                    <span className="inline-flex items-center justify-center w-12 h-12 rounded-md bg-light-primary-container text-light-primary">
                                        <span className="material-symbols-outlined text-headline-md" aria-hidden="true">business_center</span>
                                    </span>
                                    <span className="font-mono text-mono-sm text-light-primary" data-design-text-token="mono-sm">PROFESSIONAL SERVICES</span>
                                </div>
                                <h2 className="font-headline text-headline-md text-light-secondary mt-2" data-design-text-token="headline-md">Professional Services</h2>
                                <p className="font-body text-body-md text-light-on-surface-variant text-pretty" data-design-text-token="body-md">
                                    Client engagement portals, automated time &amp; billing workflows, and AI knowledge search for legal, advisory, and consulting firms.
                                </p>
                            </div>
                            <div className="pt-4 border-t border-light-outline flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                                <span className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">Client Portals • Billing • Knowledge AI</span>
                                <a href="#contact" className="font-body text-label-md text-light-primary hover:text-primary-10" data-design-text-token="label-md">Discuss Solution →</a>
                            </div>
                        </article>

                    </div>
                </section>

            </main>

            {/* end main */}

            <Footer />
        </>
    );
}


export default Industries