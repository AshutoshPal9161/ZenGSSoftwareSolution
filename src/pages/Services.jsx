import React from 'react'
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Link, PrefetchPageLinks } from 'react-router';

const services = [
    ["✳", "AI Development", "Intelligent AI solutions and business automation."],
    ["⌘", "Software Development", "Custom software built for your business."],
    ["🌐", "Web Development", "Modern, responsive and scalable websites."],
    ["▣", "App Development", "Powerful mobile application experiences."],
    ["◎", "IT Consulting", "Technology strategy and digital transformation."]
];


function Services() {
    return (
        <>
            <Header />
            {/* <PageBanner
                subtitle="OUR SERVICES"
                title="Technology Solutions for Your Business"
                description="End-to-end technology services to support your digital journey."
            />


            <section classNameName="section">
                <div classNameName="container grid1">
                    {services.map((service) => (
                        <ServiceCard
                            key={service[1]}
                            service={service}
                        />
                    ))}
                </div>
            </section> */}



            {/* main section */}

            <main id="services" className="flex-1">

                {/* <!-- Services Hero --> */}
                <section className="bg-light-surface-subtle border-b border-light-outline py-12 md:py-section-lg">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 flex flex-col gap-gutter-lg">
                        <div className="inline-flex items-center gap-gutter-sm self-start px-3.5 py-1.5 rounded-full bg-light-primary-container border border-primary-90">
                            <span className="w-2 h-2 rounded-full bg-brand-orange" aria-hidden="true"></span>
                            <span className="font-mono text-mono-sm text-light-on-primary-container" data-design-text-token="mono-sm">ENTERPRISE CAPABILITIES</span>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
                            <div className="lg:col-span-7 flex flex-col gap-gutter-md">
                                <h1 data-component-id="typography-display" data-component-type="typography" data-component-variant="display" data-design-text-token="display-lg" className="font-headline text-headline-md md:text-[clamp(2.125rem,9vw,3.75rem)] leading-tight text-light-secondary text-balance">Software Engineering &amp; AI Services Built for Scale</h1>
                                <p className="font-body text-body-md md:text-body-lg text-light-on-surface-variant max-w-prose text-pretty" data-design-text-token="body-lg">
                                    Six specialized engineering practices covering applied AI, custom enterprise platforms, web and mobile applications, technical advisory, and cloud modernization.
                                </p>
                            </div>
                            <div className="lg:col-span-5 md:flex flex-wrap justify-start lg:justify-end gap-gutter-sm hidden ">
                                <a href="#ai-development" className="px-4 py-2 rounded bg-light-surface border border-light-outline font-body text-label-md text-light-on-surface hover:border-brand-blue" data-design-text-token="label-md">AI Development</a>
                                <a href="#software-development" className="px-4 py-2 rounded bg-light-surface border border-light-outline font-body text-label-md text-light-on-surface hover:border-brand-blue" data-design-text-token="label-md">Software</a>
                                <a href="#web-development" className="px-4 py-2 rounded bg-light-surface border border-light-outline font-body text-label-md text-light-on-surface hover:border-brand-blue" data-design-text-token="label-md">Web</a>
                                <a href="#mobile-development" className="px-4 py-2 rounded bg-light-surface border border-light-outline font-body text-label-md text-light-on-surface hover:border-brand-blue" data-design-text-token="label-md">Mobile</a>
                                <a href="#it-consulting" className="px-4 py-2 rounded bg-light-surface border border-light-outline font-body text-label-md text-light-on-surface hover:border-brand-blue" data-design-text-token="label-md">IT Consulting</a>
                                <a href="#digital-transformation" className="px-4 py-2 rounded bg-light-surface border border-light-outline font-body text-label-md text-light-on-surface hover:border-brand-blue" data-design-text-token="label-md">Transformation</a>
                            </div>
                        </div>
                    </div>
                </section>

                {/* <!-- Service 1: AI Development --> */}
                <section id="ai-development" className="bg-light-surface py-12 md:py-16 border-b border-light-outline">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                        <div className="lg:col-span-5 flex flex-col gap-gutter-md">
                            <span className="inline-flex items-center justify-center w-12 h-12 rounded-md bg-light-primary-container text-light-primary">
                                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">psychology</span>
                            </span>
                            <h2 className="font-headline text-headline-md md:text-headline-lg text-light-secondary" data-design-text-token="headline-lg">AI Development</h2>
                            <p className="font-body text-body-sm md:text-body-md text-light-on-surface-variant text-pretty" data-design-text-token="body-md">
                                Production-grade machine learning, retrieval-augmented generation (RAG), and intelligent workflow automation engineered with strict data governance.
                            </p>
                            <div className="p-2 md:pt-2">
                                <Link to="/contact" data-component-id="button-primary" data-component-type="button" data-component-variant="primary" className="inline-flex items-center justify-center gap-gutter-sm px-6 py-3 rounded bg-light-primary text-light-on-primary hover:bg-primary-10 transition-colors w-full md:w-fit">
                                    <span className="font-body text-label-sm md:text-label-lg" data-design-text-token="label-lg">Request AI Consultation</span>
                                </Link>
                            </div>
                        </div>

                        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">
                            <div className="bg-light-surface-subtle border border-light-outline rounded-lg p-6 flex flex-col gap-gutter-sm">
                                <h3 className="font-headline text-title-sm md:text-title-md text-light-on-surface" data-design-text-token="title-md">Key Features</h3>
                                <ul className="flex flex-col gap-gutter-sm font-body text-mono-sm md:text-body-sm text-light-on-surface-variant">
                                    <li className="flex items-start gap-gutter-xs "><span className="material-symbols-outlined text-title-md text-light-primary shrink-0" aria-hidden="true">check</span><span data-design-text-token="body-sm">Custom LLM &amp; RAG knowledge assistants</span></li>
                                    <li className="flex items-start gap-gutter-xs"><span className="material-symbols-outlined text-title-md text-light-primary shrink-0" aria-hidden="true">check</span><span data-design-text-token="body-sm">Automated document parsing &amp; OCR pipelines</span></li>
                                    <li className="flex items-start gap-gutter-xs"><span className="material-symbols-outlined text-title-md text-light-primary shrink-0" aria-hidden="true">check</span><span data-design-text-token="body-sm">Predictive forecasting &amp; anomaly detection</span></li>
                                </ul>
                            </div>
                            <div className="bg-light-surface-subtle border border-light-outline rounded-lg p-6 md:flex flex-col gap-gutter-sm hidden">
                                <h3 className="font-headline text-title-md text-light-on-surface" data-design-text-token="title-md">Business Benefits</h3>
                                <ul className="flex flex-col gap-gutter-sm font-body text-body-sm text-light-on-surface-variant">
                                    <li className="flex items-start gap-gutter-xs"><span className="material-symbols-outlined text-title-md text-brand-orange shrink-0" aria-hidden="true">bolt</span><span data-design-text-token="body-sm">Reduce manual triage and repetitive data entry</span></li>
                                    <li className="flex items-start gap-gutter-xs"><span className="material-symbols-outlined text-title-md text-brand-orange shrink-0" aria-hidden="true">bolt</span><span data-design-text-token="body-sm">Keep proprietary enterprise data isolated and auditable</span></li>
                                    <li className="flex items-start gap-gutter-xs"><span className="material-symbols-outlined text-title-md text-brand-orange shrink-0" aria-hidden="true">bolt</span><span data-design-text-token="body-sm">Faster decision cycles across operations teams</span></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </section>

                {/* <!-- Service 2: Software Development --> */}
                <section id="software-development" className="bg-light-surface-subtle py-12 md:py-16 border-b border-light-outline">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                        <div className="lg:col-span-5 flex flex-col gap-gutter-md">
                            <span className="inline-flex items-center justify-center w-12 h-12 rounded-md bg-light-primary-container text-light-primary">
                                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">terminal</span>
                            </span>
                            <h2 className="font-headline text-headline-md md:text-headline-lg text-light-secondary" data-design-text-token="headline-lg">Software Development</h2>
                            <p className="font-body text-body-sm md:text-body-md text-light-on-surface-variant text-pretty" data-design-text-token="body-md">
                                Custom enterprise platforms, high-throughput APIs, and internal operational tools tailored to your exact business logic.
                            </p>
                            <div className="p-2 md:pt-2">
                                <a href="#contact" data-component-id="button-primary" data-component-type="button" data-component-variant="primary" className="inline-flex items-center justify-center gap-gutter-sm px-6 py-3 rounded bg-light-primary text-light-on-primary hover:bg-primary-10 transition-colors w-full md:w-fit">
                                    <span className="font-body text-label-md md:text-label-lg" data-design-text-token="label-lg">Discuss Custom Software</span>
                                </a>
                            </div>
                        </div>

                        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">
                            <div className="bg-light-surface border border-light-outline rounded-lg p-6 flex flex-col gap-gutter-sm">
                                <h3 className="font-headline text-title-sm md:text-title-md text-light-on-surface" data-design-text-token="title-md">Key Features</h3>
                                <ul className="flex flex-col gap-gutter-sm font-body text-mono-sm md:text-body-sm text-light-on-surface-variant">
                                    <li className="flex items-start gap-gutter-xs"><span className="material-symbols-outlined text-title-md text-light-primary shrink-0" aria-hidden="true">check</span><span data-design-text-token="body-sm">Python, Django REST &amp; scalable MySQL schemas</span></li>
                                    <li className="flex items-start gap-gutter-xs"><span className="material-symbols-outlined text-title-md text-light-primary shrink-0" aria-hidden="true">check</span><span data-design-text-token="body-sm">Role-based access control &amp; audit logging</span></li>
                                    <li className="flex items-start gap-gutter-xs"><span className="material-symbols-outlined text-title-md text-light-primary shrink-0" aria-hidden="true">check</span><span data-design-text-token="body-sm">Third-party ERP, CRM &amp; payment integrations</span></li>
                                </ul>
                            </div>
                            <div className="bg-light-surface border border-light-outline rounded-lg p-6 md:flex flex-col gap-gutter-sm hidden">
                                <h3 className="font-headline text-title-md text-light-on-surface" data-design-text-token="title-md">Business Benefits</h3>
                                <ul className="flex flex-col gap-gutter-sm font-body text-body-sm text-light-on-surface-variant">
                                    <li className="flex items-start gap-gutter-xs"><span className="material-symbols-outlined text-title-md text-brand-orange shrink-0" aria-hidden="true">bolt</span><span data-design-text-token="body-sm">Eliminate brittle spreadsheets and manual handoffs</span></li>
                                    <li className="flex items-start gap-gutter-xs"><span className="material-symbols-outlined text-title-md text-brand-orange shrink-0" aria-hidden="true">bolt</span><span data-design-text-token="body-sm">100% IP ownership with clean documentation</span></li>
                                    <li className="flex items-start gap-gutter-xs"><span className="material-symbols-outlined text-title-md text-brand-orange shrink-0" aria-hidden="true">bolt</span><span data-design-text-token="body-sm">Built to scale smoothly as transaction volume grows</span></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </section>

                {/* <!-- Service 3: Web Development --> */}
                <section id="web-development" className="bg-light-surface py-12 md:py-16 border-b border-light-outline">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                        <div className="lg:col-span-5 flex flex-col gap-gutter-md">
                            <span className="inline-flex items-center justify-center w-12 h-12 rounded-md bg-light-primary-container text-light-primary">
                                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">language</span>
                            </span>
                            <h2 className="font-headline text-headline-md md:text-headline-lg text-light-secondary" data-design-text-token="headline-lg">Web Development</h2>
                            <p className="font-body text-body-sm md:text-body-md text-light-on-surface-variant text-pretty" data-design-text-token="body-md">
                                Fast, accessible React web applications, B2B customer portals, and enterprise SaaS dashboards engineered for clarity.
                            </p>
                            <div className="p-2 md:pt-2">
                                <Link to="/contact" data-component-id="button-primary" data-component-type="button" data-component-variant="primary" className="inline-flex items-center justify-center gap-gutter-sm px-6 py-3 rounded bg-light-primary text-light-on-primary hover:bg-primary-10 transition-colors w-full md:w-fit ">
                                    <span className="font-body text-label-lg" data-design-text-token="label-lg">Start a Web Project</span>
                                </Link>
                            </div>
                        </div>

                        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">
                            <div className="bg-light-surface-subtle border border-light-outline rounded-lg p-6 flex flex-col gap-gutter-sm">
                                <h3 className="font-headline text-title-sm md:text-title-md text-light-on-surface" data-design-text-token="title-md">Key Features</h3>
                                <ul className="flex flex-col gap-gutter-sm font-body text-mono-sm md:text-body-sm text-light-on-surface-variant">
                                    <li className="flex items-start gap-gutter-xs"><span className="material-symbols-outlined text-title-md text-light-primary shrink-0" aria-hidden="true">check</span><span data-design-text-token="body-sm">Modular React.js &amp; TypeScript component systems</span></li>
                                    <li className="flex items-start gap-gutter-xs"><span className="material-symbols-outlined text-title-md text-light-primary shrink-0" aria-hidden="true">check</span><span data-design-text-token="body-sm">WCAG AA accessibility &amp; responsive layouts</span></li>
                                    <li className="flex items-start gap-gutter-xs"><span className="material-symbols-outlined text-title-md text-light-primary shrink-0" aria-hidden="true">check</span><span data-design-text-token="body-sm">Real-time analytics views &amp; multi-tenant portals</span></li>
                                </ul>
                            </div>
                            <div className="bg-light-surface-subtle border border-light-outline rounded-lg p-6 md:flex flex-col gap-gutter-sm hidden">
                                <h3 className="font-headline text-title-md text-light-on-surface" data-design-text-token="title-md">Business Benefits</h3>
                                <ul className="flex flex-col gap-gutter-sm font-body text-body-sm text-light-on-surface-variant">
                                    <li className="flex items-start gap-gutter-xs"><span className="material-symbols-outlined text-title-md text-brand-orange shrink-0" aria-hidden="true">bolt</span><span data-design-text-token="body-sm">Higher user adoption through intuitive workflows</span></li>
                                    <li className="flex items-start gap-gutter-xs"><span className="material-symbols-outlined text-title-md text-brand-orange shrink-0" aria-hidden="true">bolt</span><span data-design-text-token="body-sm">Sub-second page transitions and strong SEO</span></li>
                                    <li className="flex items-start gap-gutter-xs"><span className="material-symbols-outlined text-title-md text-brand-orange shrink-0" aria-hidden="true">bolt</span><span data-design-text-token="body-sm">Consistent UI across desktop, tablet, and mobile</span></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </section>

                {/* <!-- Service 4: Mobile App Development --> */}
                <section id="mobile-development" className="bg-light-surface-subtle py-12 md:py-16 border-b border-light-outline">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                        <div className="lg:col-span-5 flex flex-col gap-gutter-md">
                            <span className="inline-flex items-center justify-center w-12 h-12 rounded-md bg-light-primary-container text-light-primary">
                                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">smartphone</span>
                            </span>
                            <h2 className="font-headline text-headline-md md:text-headline-lg text-light-secondary" data-design-text-token="headline-lg">Mobile App Development</h2>
                            <p className="font-body text-body-sm md:text-body-md text-light-on-surface-variant text-pretty" data-design-text-token="body-md">
                                Native and cross-platform iOS and Android applications engineered for smooth field operations, customer engagement, and offline sync.
                            </p>
                            <div className="p-2 md:pt-2">
                                <Link to="/contact" data-component-id="button-primary" data-component-type="button" data-component-variant="primary" className="inline-flex items-center justify-center gap-gutter-sm px-6 py-3 rounded bg-light-primary text-light-on-primary hover:bg-primary-10 transition-colors w-full md:w-fit">
                                    <span className="font-body text-label-sm md:text-label-lg" data-design-text-token="label-lg">Plan a Mobile App</span>
                                </Link>
                            </div>
                        </div>

                        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">
                            <div className="bg-light-surface border border-light-outline rounded-lg p-6 flex flex-col gap-gutter-sm">
                                <h3 className="font-headline text-title-sm md:text-title-md text-light-on-surface" data-design-text-token="title-md">Key Features</h3>
                                <ul className="flex flex-col gap-gutter-sm font-body text-body-sm md:text-body-sm text-light-on-surface-variant">
                                    <li className="flex items-start gap-gutter-xs"><span className="material-symbols-outlined text-title-md text-light-primary shrink-0" aria-hidden="true">check</span><span data-design-text-token="body-sm">React Native &amp; Flutter cross-platform builds</span></li>
                                    <li className="flex items-start gap-gutter-xs"><span className="material-symbols-outlined text-title-md text-light-primary shrink-0" aria-hidden="true">check</span><span data-design-text-token="body-sm">Biometric auth, push alerts &amp; offline caching</span></li>
                                    <li className="flex items-start gap-gutter-xs"><span className="material-symbols-outlined text-title-md text-light-primary shrink-0" aria-hidden="true">check</span><span data-design-text-token="body-sm">App Store &amp; Play Store release management</span></li>
                                </ul>
                            </div>
                            <div className="bg-light-surface border border-light-outline rounded-lg p-6 md:flex flex-col gap-gutter-sm hidden">
                                <h3 className="font-headline text-title-md text-light-on-surface" data-design-text-token="title-md">Business Benefits</h3>
                                <ul className="flex flex-col gap-gutter-sm font-body text-body-sm text-light-on-surface-variant">
                                    <li className="flex items-start gap-gutter-xs"><span className="material-symbols-outlined text-title-md text-brand-orange shrink-0" aria-hidden="true">bolt</span><span data-design-text-token="body-sm">Ship to iOS and Android from a unified codebase</span></li>
                                    <li className="flex items-start gap-gutter-xs"><span className="material-symbols-outlined text-title-md text-brand-orange shrink-0" aria-hidden="true">bolt</span><span data-design-text-token="body-sm">Empower field teams with reliable mobile access</span></li>
                                    <li className="flex items-start gap-gutter-xs"><span className="material-symbols-outlined text-title-md text-brand-orange shrink-0" aria-hidden="true">bolt</span><span data-design-text-token="body-sm">Lower long-term maintenance overhead</span></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </section>

                {/* <!-- Service 5: IT Consulting --> */}
                <section id="it-consulting" className="bg-light-surface py-12 md:py-16 border-b border-light-outline">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                        <div className="lg:col-span-5 flex flex-col gap-gutter-md">
                            <span className="inline-flex items-center justify-center w-12 h-12 rounded-md bg-light-primary-container text-light-primary">
                                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">architecture</span>
                            </span>
                            <h2 className="font-headline text-headline-md md:text-headline-lg text-light-secondary" data-design-text-token="headline-lg">IT Consulting</h2>
                            <p className="font-body md:text-body-lg text-body-md text-light-on-surface-variant text-pretty" data-design-text-token="body-md">
                                Architecture reviews, cloud cost optimization, security audits, and pragmatic technology roadmaps for CTOs and product leaders.
                            </p>
                            <div className="p-2 md:pt-2">
                                <Link to="/contact" data-component-id="button-primary" data-component-type="button" data-component-variant="primary" className="inline-flex items-center justify-center gap-gutter-sm px-6 py-3 rounded bg-light-primary text-light-on-primary hover:bg-primary-10 transition-colors w-full md:w-fit">
                                    <span className="font-body text-label-md md:text-label-lg" data-design-text-token="label-lg">Book Technical Audit</span>
                                </Link>
                            </div>
                        </div>

                        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">
                            <div className="bg-light-surface-subtle border border-light-outline rounded-lg p-6 flex flex-col gap-gutter-sm">
                                <h3 className="font-headline text-title-sm md:text-title-md text-light-on-surface" data-design-text-token="title-md">Key Features</h3>
                                <ul className="flex flex-col gap-gutter-sm font-body text-mono-sm md:text-body-sm text-light-on-surface-variant">
                                    <li className="flex items-start gap-gutter-xs"><span className="material-symbols-outlined text-title-md text-light-primary shrink-0" aria-hidden="true">check</span><span data-design-text-token="body-sm">Codebase &amp; database performance diagnostics</span></li>
                                    <li className="flex items-start gap-gutter-xs"><span className="material-symbols-outlined text-title-md text-light-primary shrink-0" aria-hidden="true">check</span><span data-design-text-token="body-sm">Vendor &amp; stack selection advisory</span></li>
                                    <li className="flex items-start gap-gutter-xs"><span className="material-symbols-outlined text-title-md text-light-primary shrink-0" aria-hidden="true">check</span><span data-design-text-token="body-sm">Security posture &amp; compliance readiness review</span></li>
                                </ul>
                            </div>
                            <div className="bg-light-surface-subtle border border-light-outline rounded-lg p-6 md:flex flex-col gap-gutter-sm hidden">
                                <h3 className="font-headline text-title-md text-light-on-surface" data-design-text-token="title-md">Business Benefits</h3>
                                <ul className="flex flex-col gap-gutter-sm font-body text-body-sm text-light-on-surface-variant">
                                    <li className="flex items-start gap-gutter-xs"><span className="material-symbols-outlined text-title-md text-brand-orange shrink-0" aria-hidden="true">bolt</span><span data-design-text-token="body-sm">De-risk major platform investments early</span></li>
                                    <li className="flex items-start gap-gutter-xs"><span className="material-symbols-outlined text-title-md text-brand-orange shrink-0" aria-hidden="true">bolt</span><span data-design-text-token="body-sm">Identify and eliminate cloud infrastructure waste</span></li>
                                    <li className="flex items-start gap-gutter-xs"><span className="material-symbols-outlined text-title-md text-brand-orange shrink-0" aria-hidden="true">bolt</span><span data-design-text-token="body-sm">Clear, prioritized engineering execution plan</span></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </section>

                {/* <!-- Service 6: Digital Transformation --> */}
                <section id="digital-transformation" className="bg-light-surface-subtle py-12 md:py-16 border-b border-light-outline">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                        <div className="lg:col-span-5 flex flex-col gap-gutter-md">
                            <span className="inline-flex items-center justify-center w-12 h-12 rounded-md bg-light-primary-container text-light-primary">
                                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">cloud_done</span>
                            </span>
                            <h2 className="font-headline text-headline-md md:text-headline-lg text-light-secondary" data-design-text-token="headline-lg">Digital Transformation</h2>
                            <p className="font-body text-body-sm md:text-body-md text-light-on-surface-variant text-pretty" data-design-text-token="body-md">
                                Structured modernization of legacy monoliths into resilient cloud-native services, automated CI/CD pipelines, and unified data platforms.
                            </p>
                            <div className="p-2 md:pt-2">
                                <Link to="/contact" data-component-id="button-primary" data-component-type="button" data-component-variant="primary" className="inline-flex items-center justify-center gap-gutter-sm px-6 py-3 rounded bg-light-primary text-light-on-primary hover:bg-primary-10 transition-colors w-full md:w-fit">
                                    <span className="font-body text-label-md md:text-label-lg" data-design-text-token="label-lg">Plan Modernization</span>
                                </Link>
                            </div>
                        </div>

                        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">
                            <div className="bg-light-surface border border-light-outline rounded-lg p-6 flex flex-col gap-gutter-sm">
                                <h3 className="font-headline text-title-sm md:text-title-md text-light-on-surface" data-design-text-token="title-md">Key Features</h3>
                                <ul className="flex flex-col gap-gutter-sm font-body text-mono-sm md:text-body-sm text-light-on-surface-variant">
                                    <li className="flex items-start gap-gutter-xs"><span className="material-symbols-outlined text-title-md text-light-primary shrink-0" aria-hidden="true">check</span><span data-design-text-token="body-sm">Phased legacy-to-cloud migration</span></li>
                                    <li className="flex items-start gap-gutter-xs"><span className="material-symbols-outlined text-title-md text-light-primary shrink-0" aria-hidden="true">check</span><span data-design-text-token="body-sm">Containerized Docker &amp; Kubernetes orchestration</span></li>
                                    <li className="flex items-start gap-gutter-xs"><span className="material-symbols-outlined text-title-md text-light-primary shrink-0" aria-hidden="true">check</span><span data-design-text-token="body-sm">Unified data warehousing &amp; API gateways</span></li>
                                </ul>
                            </div>
                            <div className="bg-light-surface border border-light-outline rounded-lg p-6 md: flex-col gap-gutter-sm hidden">
                                <h3 className="font-headline text-title-md text-light-on-surface" data-design-text-token="title-md">Business Benefits</h3>
                                <ul className="flex flex-col gap-gutter-sm font-body text-body-sm text-light-on-surface-variant">
                                    <li className="flex items-start gap-gutter-xs"><span className="material-symbols-outlined text-title-md text-brand-orange shrink-0" aria-hidden="true">bolt</span><span data-design-text-token="body-sm">Zero-downtime transition from aging systems</span></li>
                                    <li className="flex items-start gap-gutter-xs"><span className="material-symbols-outlined text-title-md text-brand-orange shrink-0" aria-hidden="true">bolt</span><span data-design-text-token="body-sm">Faster release velocity with automated CI/CD</span></li>
                                    <li className="flex items-start gap-gutter-xs"><span className="material-symbols-outlined text-title-md text-brand-orange shrink-0" aria-hidden="true">bolt</span><span data-design-text-token="body-sm">Higher system uptime and disaster resilience</span></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </section>

                {/* <!-- Closing CTA --> */}
                <section className="bg-light-surface py-12 md:py-section-lg">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
                        <div className="bg-brand-navy rounded-xl p-6 md:p-12 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 lg:gap-10">
                            <div className="flex flex-col gap-gutter-sm max-w-2xl">
                                <span className="font-mono text-mono-sm text-brand-orange" data-design-text-token="mono-sm">ENGAGEMENT MODELS</span>
                                <h2 className="font-headline text-display-sm md:text-display-md text-dark-on-surface text-balance" data-design-text-token="display-md">
                                    Need a Dedicated Engineering Pod or Fixed-Scope Delivery?
                                </h2>
                                <p className="font-body text-body-md md:text-body-lg text-dark-on-surface-variant text-pretty" data-design-text-token="body-lg">
                                    Tell us about your technical requirements and we will assemble the right team and architecture proposal.
                                </p>
                            </div>
                            <div className="shrink-0">
                                <Link to="/contact" data-component-id="button-primary" data-component-type="button" data-component-variant="primary" className="inline-flex items-center justify-center px-6 py-3.5 rounded bg-light-primary text-light-on-primary hover:bg-primary-10 transition-colors w-full md:w-fit">
                                    <span className="font-body text-label-lg" data-design-text-token="label-lg">Get a Project Proposal</span>
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>

            </main>



            {/* maim end */}

            <Footer />
        </>
    );
}


export default Services