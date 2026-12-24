import React from 'react'
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Link, PrefetchPageLinks } from 'react-router';




function Services() {


    const services = [
        {
            id: 1,
            sectionId: "ai-development",
            title: "AI Development",
            icon: "psychology",
            description:
                "Production-grade machine learning, retrieval-augmented generation (RAG), and intelligent workflow automation engineered with strict data governance.",
            buttonText: "Request AI Consultation",
            buttonLink: "/contact",
            background: "bg-light-surface",
            feaandben_bg: "bg-light-surface-subtle",
            features: [
                "Custom LLM & RAG knowledge assistants",
                "Automated document parsing & OCR pipelines",
                "Predictive forecasting & anomaly detection",
            ],
            benefits: [
                "Reduce manual triage and repetitive data entry",
                "Keep proprietary enterprise data isolated and auditable",
                "Faster decision cycles across operations teams",
            ],
        },
        {
            id: 2,
            sectionId: "software-development",
            title: "Software Development",
            icon: "terminal",
            description:
                "Custom enterprise platforms, high-throughput APIs, and internal operational tools tailored to your exact business logic.",
            buttonText: "Discuss Custom Software",
            buttonLink: "#contact",
            background: "bg-light-surface-subtle",
            feaandben_bg: "bg-light-surface",
            features: [
                "Python, Django REST & scalable MySQL schemas",
                "Role-based access control & audit logging",
                "Third-party ERP, CRM & payment integrations",
            ],
            benefits: [
                "Eliminate brittle spreadsheets and manual handoffs",
                "100% IP ownership with clean documentation",
                "Built to scale smoothly as transaction volume grows",
            ],
        },
        {
            id: 3,
            sectionId: "web-development",
            title: "Web Development",
            icon: "language",
            description:
                "Fast, accessible React web applications, B2B customer portals, and enterprise SaaS dashboards engineered for clarity.",
            buttonText: "Start a Web Project",
            buttonLink: "/contact",
            background: "bg-light-surface",
            feaandben_bg: "bg-light-surface-subtle",
            features: [
                "Modular React.js & TypeScript component systems",
                "WCAG AA accessibility & responsive layouts",
                "Real-time analytics views & multi-tenant portals",
            ],
            benefits: [
                "Higher user adoption through intuitive workflows",
                "Sub-second page transitions and strong SEO",
                "Consistent UI across desktop, tablet, and mobile",
            ],
        },
        {
            id: 4,
            sectionId: "mobile-development",
            title: "Mobile App Development",
            icon: "smartphone",
            description:
                "Native and cross-platform iOS and Android applications engineered for smooth field operations, customer engagement, and offline sync.",
            buttonText: "Plan a Mobile App",
            buttonLink: "/contact",
            background: "bg-light-surface-subtle",
            feaandben_bg: "bg-light-surface",
            features: [
                "React Native & Flutter cross-platform builds",
                "Biometric auth, push alerts & offline caching",
                "App Store & Play Store release management",
            ],
            benefits: [
                "Ship to iOS and Android from a unified codebase",
                "Empower field teams with reliable mobile access",
                "Lower long-term maintenance overhead",
            ],
        },
        {
            id: 5,
            sectionId: "it-consulting",
            title: "IT Consulting",
            icon: "architecture",
            description:
                "Architecture reviews, cloud cost optimization, security audits, and pragmatic technology roadmaps for CTOs and product leaders.",
            buttonText: "Book Technical Audit",
            buttonLink: "/contact",
            background: "bg-light-surface",
            feaandben_bg: "bg-light-surface-subtle",
            features: [
                "Codebase & database performance diagnostics",
                "Vendor & stack selection advisory",
                "Security posture & compliance readiness review",
            ],
            benefits: [
                "De-risk major platform investments early",
                "Identify and eliminate cloud infrastructure waste",
                "Clear, prioritized engineering execution plan",
            ],
        },
        {
            id: 6,
            sectionId: "digital-transformation",
            title: "Digital Transformation",
            icon: "cloud_done",
            description:
                "Structured modernization of legacy monoliths into resilient cloud-native services, automated CI/CD pipelines, and unified data platforms.",
            buttonText: "Plan Modernization",
            buttonLink: "/contact",
            background: "bg-light-surface-subtle",
            feaandben_bg: "bg-light-surface",
            features: [
                "Phased legacy-to-cloud migration",
                "Containerized Docker & Kubernetes orchestration",
                "Unified data warehousing & API gateways",
            ],
            benefits: [
                "Zero-downtime transition from aging systems",
                "Faster release velocity with automated CI/CD",
                "Higher system uptime and disaster resilience",
            ],
        },
    ];

    return (
        <>
            <Header />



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

                {services.map((service) => (
                    <section
                        key={service.id}
                        id={service.sectionId}
                        className={`${service.background} py-12 md:py-16 border-b border-light-outline`}
                    >
                        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">

                            {/* Service Information */}
                            <div className="lg:col-span-5 flex flex-col gap-gutter-md">
                                <span className="inline-flex items-center justify-center w-12 h-12 rounded-md bg-light-primary-container text-light-primary">
                                    <span className="material-symbols-outlined text-headline-md">
                                        {service.icon}
                                    </span>
                                </span>

                                <h2 className="font-headline text-headline-md md:text-headline-lg text-light-secondary">
                                    {service.title}
                                </h2>

                                <p className="font-body text-body-sm md:text-body-md text-light-on-surface-variant text-pretty">
                                    {service.description}
                                </p>

                                <div className="p-2 md:pt-2">
                                    <Link
                                        to={service.buttonLink}
                                        className="inline-flex items-center justify-center gap-gutter-sm px-6 py-3 rounded bg-light-primary text-light-on-primary hover:bg-primary-10 transition-colors w-full md:w-fit"
                                    >
                                        <span className="font-body text-label-md md:text-label-lg">
                                            {service.buttonText}
                                        </span>
                                    </Link>
                                </div>
                            </div>

                            {/* Features & Benefits */}
                            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">

                                <div className={`${service.feaandben_bg} border border-light-outline rounded-lg p-6 flex flex-col gap-gutter-sm`}>
                                    <h3 className="font-headline text-title-md text-light-on-surface">
                                        Key Features
                                    </h3>

                                    <ul className="flex flex-col gap-gutter-sm font-body text-body-sm text-light-on-surface-variant">
                                        {service.features.map((feature, index) => (
                                            <li key={index} className="flex items-start gap-gutter-xs">
                                                <span className="material-symbols-outlined text-title-md text-light-primary shrink-0">
                                                    check
                                                </span>
                                                <span>{feature}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className={`${service.feaandben_bg} border border-light-outline rounded-lg p-6 flex-col gap-gutter-sm hidden md:flex`}>
                                    <h3 className="font-headline text-title-md text-light-on-surface">
                                        Business Benefits
                                    </h3>

                                    <ul className="flex flex-col gap-gutter-sm font-body text-body-sm text-light-on-surface-variant">
                                        {service.benefits.map((benefit, index) => (
                                            <li key={index} className="flex items-start gap-gutter-xs">
                                                <span className="material-symbols-outlined text-title-md text-brand-orange shrink-0">
                                                    bolt
                                                </span>
                                                <span>{benefit}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                            </div>
                        </div>
                    </section>
                ))}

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