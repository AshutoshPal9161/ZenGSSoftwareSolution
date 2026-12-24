import React from 'react'
import { Link } from 'react-router'

const Hero = () => {


    const serviceCards = [
        {
            id: 1,
            title: "AI Development",
            subtitle: "Applied ML & LLM Automation",
            icon: "psychology",
            description:
                "Custom machine learning models, intelligent document workflows, and retrieval-augmented enterprise assistants.",
            linkText: "Explore AI Solutions",
            link: "#services-ai",
        },
        {
            id: 2,
            title: "Software Development",
            subtitle: "Custom Enterprise Systems",
            icon: "terminal",
            description:
                "High-throughput backend platforms, ERP integrations, and mission-critical software tailored to your operations.",
            linkText: "Explore Custom Software",
            link: "#services-software",
        },
        {
            id: 3,
            title: "Web Development",
            subtitle: "Modern Web Applications",
            icon: "language",
            description:
                "Fast, accessible React web applications, customer portals, and SaaS dashboards built with clean API architecture.",
            linkText: "Explore Web Platforms",
            link: "#services-web",
        },
        {
            id: 4,
            title: "Mobile App Development",
            subtitle: "iOS, Android & Cross-Platform",
            icon: "smartphone",
            description:
                "Responsive native and cross-platform mobile apps engineered for smooth performance, offline sync, and security.",
            linkText: "Explore Mobile Apps",
            link: "#services-mobile",
        },
        {
            id: 5,
            title: "IT Consulting",
            subtitle: "Architecture & Advisory",
            icon: "architecture",
            description:
                "Technical audits, cloud cost optimization, security roadmaps, and pragmatic technology selection for leadership teams.",
            linkText: "Explore Advisory",
            link: "#services-consulting",
        },
        {
            id: 6,
            title: "Digital Transformation",
            subtitle: "Cloud & Legacy Modernization",
            icon: "cloud_done",
            description:
                "Structured migration of legacy systems to cloud-native microservices, automated CI/CD, and unified data pipelines.",
            linkText: "Explore Modernization",
            link: "#services-transformation",
        },
    ];




    const companyStats = [
        {
            id: 1,
            value: "120+",
            label: "Projects Delivered",
            color: "text-dark-on-surface",
        },
        {
            id: 2,
            value: "98%",
            label: "Client Retention Rate",
            color: "text-brand-orange",
        },
        {
            id: 3,
            value: "50+",
            label: "Engineers & Architects",
            color: "text-dark-on-surface",
        },
        {
            id: 4,
            value: "8+",
            label: "Core Industry Verticals",
            color: "text-dark-on-surface",
        },
    ];



    const projects = [
        {
            id: 1,
            category: "FINANCE",
            type: "SAMPLE CASE STUDY",
            title: "FinCore Ledger Platform",
            image: "images/image_2.png",
            imageAlt: "FinCore Ledger Platform interface",
            description:
                "Multi-currency settlement and automated reconciliation platform built with Django REST Framework, React, and MySQL.",
            linkText: "View Project",
            link: "#project-fincore",
        },
        {
            id: 2,
            category: "HEALTHCARE",
            type: "SAMPLE CASE STUDY",
            title: "MedFlow Clinical Suite",
            image: "images/image_3.png",
            imageAlt: "MedFlow Clinical Operations interface",
            description:
                "Patient intake automation, diagnostic scheduling, and AI-assisted triage workflows for multi-clinic networks.",
            linkText: "View Project",
            link: "#project-medflow",
        },
        {
            id: 3,
            category: "E-COMMERCE",
            type: "SAMPLE CASE STUDY",
            title: "RetailPulse Commerce Cloud",
            image: "images/image_4.png",
            imageAlt: "RetailPulse Omnichannel Commerce interface",
            description:
                "Unified inventory synchronization, B2B checkout, and real-time order telemetry across regional warehouses.",
            linkText: "View Project",
            link: "#project-retailpulse",
        },
    ];



    const industries = [
        {
            id: 1,
            icon: "local_hospital",
            title: "Healthcare",
        },
        {
            id: 2,
            icon: "school",
            title: "Education",
        },
        {
            id: 3,
            icon: "account_balance",
            title: "Finance",
        },
        {
            id: 4,
            icon: "shopping_bag",
            title: "E-Commerce",
        },
        {
            id: 5,
            icon: "apartment",
            title: "Real Estate",
        },
        {
            id: 6,
            icon: "precision_manufacturing",
            title: "Manufacturing",
        },
        {
            id: 7,
            icon: "rocket_launch",
            title: "Startups",
        },
        {
            id: 8,
            icon: "business_center",
            title: "Professional Services",
        },
    ];


    const whyChooseUs = [
        {
            id: 1,
            icon: "verified_user",
            title: "Security-First Design",
            description:
                "Role-based access, encrypted pipelines, and OWASP-aligned code reviews from day one.",
        },
        {
            id: 2,
            icon: "groups",
            title: "Senior Delivery Pods",
            description:
                "Cross-functional engineers, architects, and QA specialists aligned to your roadmap.",
        },
        {
            id: 3,
            icon: "speed",
            title: "Predictable Sprints",
            description:
                "Transparent weekly demos, clear milestone tracking, and zero surprise handoffs.",
        },
        {
            id: 4,
            icon: "hub",
            title: "Maintainable Codebases",
            description:
                "Modular React and Django architectures documented for smooth internal team ownership.",
        },
    ];


    const technologyStack = [
        {
            id: 1,
            category: "FRONTEND & MOBILE",
            technologies: [
                "React.js",
                "Next.js",
                "TypeScript",
                "React Native",
                "Flutter",
            ],
        },
        {
            id: 2,
            category: "BACKEND & DATABASES",
            technologies: [
                "Python",
                "Django REST Framework",
                "Node.js",
                "MySQL",
                "PostgreSQL",
            ],
        },
        {
            id: 3,
            category: "AI, CLOUD & DEVOPS",
            technologies: [
                "PyTorch",
                "LLM Pipelines",
                "AWS",
                "Docker",
                "Kubernetes",
            ],
        },
    ];



    return (
        <>
            <main id="home" className="flex-1">
                {/* <!-- Hero Section --> */}
                <section className="bg-light-surface-subtle border-b border-light-outline py-12 md:py-section-lg">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-2 items-center gap-8 lg:gap-12">
                        <div className=" flex flex-col gap-gutter-lg">
                            <div className="inline-flex items-center gap-gutter-sm self-start px-3.5 py-1.5 rounded-full bg-light-primary-container border border-primary-90">
                                <span className="w-2 h-2 rounded-full bg-brand-orange" aria-hidden="true"></span>
                                <span className="font-mono text-mono-sm text-light-on-primary-container" data-design-text-token="mono-sm">INNOVATE • DEVELOP • GROW</span>
                            </div>

                            <h1 data-component-id="typography-display" data-component-type="typography" data-component-variant="display" data-design-text-token="display-lg" className="font-headline text-headline-md md:text-[clamp(2.125rem,9vw,3.75rem)] leading-tight text-light-secondary text-balance">Innovating Today. Engineering Tomorrow.</h1>

                            <p data-component-id="typography-body" data-component-type="typography" data-component-variant="body" data-design-text-token="body-lg" className="font-body md:text-body-lg text-body-sm text-light-on-surface-variant max-w-prose text-pretty">
                                ZenGs Software Solution is an international IT services and software engineering partner delivering custom enterprise platforms, applied AI systems, and scalable digital transformation.
                            </p>

                            <div className="flex flex-wrap items-center gap-gutter-md pt-2 md:w-full">
                                {/* <!-- COMPONENT: button-primary --> */}
                                <Link to="/services" data-component-id="button-primary" data-component-type="button" data-component-variant="primary" className="inline-flex items-center justify-center gap-gutter-sm px-6 py-3.5 rounded bg-light-primary text-light-on-primary hover:bg-primary-10 focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-brand-blue transition-colors duration-state-change ease-state-change w-full md:w-fit">
                                    <span className="font-body text-mono-sm md:text-label-lg" data-design-text-token="label-lg">Explore Our Services</span>
                                </Link>

                                {/* <!-- COMPONENT: button-secondary --> */}
                                <Link to="/contact" data-component-id="button-secondary" data-component-type="button" data-component-variant="secondary" className="inline-flex items-center justify-center gap-gutter-sm px-6 py-3.5 rounded bg-light-surface text-light-secondary border border-light-secondary hover:bg-light-primary-container focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-brand-blue transition-colors duration-state-change ease-state-change w-full md:w-fit">
                                    <span className="font-body text-mono-sm md:text-label-lg" data-design-text-token="label-lg">Get in Touch</span>
                                </Link>
                            </div>

                        </div>

                        <div className="#">
                            <div className="bg-light-surface border border-light-outline rounded-xl p-4 shadow-sm">
                                <img src="images/image_1.png" alt="Modular enterprise cloud and AI engineering architecture" className="w-full h-auto rounded-lg object-cover" />
                            </div>
                        </div>
                    </div>
                </section>

                {/* <!-- Company Introduction --> */}
                <section id="about" className="bg-light-surface py-12 md:py-16 border-b border-light-outline">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-center">
                        <div className="md:col-span-5 flex flex-col gap-gutter-sm">
                            <span className="font-mono text-mono-sm text-light-primary" data-design-text-token="mono-sm">WHO WE ARE</span>
                            <h2 className="font-headline text-headline-md md:text-headline-lg font-medium text-light-secondary text-balance" data-design-text-token="headline-lg">
                                Built for Enterprise Reliability and Long-Term Scale
                            </h2>
                        </div>
                        <div className="md:col-span-7 flex flex-col gap-gutter-md">
                            <p className="font-body text-body-sm md:text-body-lg text-light-on-surface-variant text-pretty" data-design-text-token="body-lg">
                                From early-stage product architecture to global enterprise modernization, our engineering teams combine clean software craftsmanship with disciplined agile delivery. We build systems that stay maintainable, secure, and ready for growth.
                            </p>
                            <div>
                                <Link to="/about" className="inline-flex items-center gap-gutter-xs font-body text-mono-sm md:text-label-lg font-medium text-light-primary hover:text-primary-10 transition-colors duration-state-change">
                                    <span data-design-text-token="label-lg">Learn More About ZenGs Software</span>
                                    <span
                                        className="material-symbols-outlined text-[2px]"
                                        aria-hidden="true"
                                    >
                                        arrow_forward
                                    </span>
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>

                {/* <!-- Services Overview (6 Services) --> */}
                <section id="services" className="bg-light-surface-subtle py-12 md:py-section-lg border-b border-light-outline">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 flex flex-col gap-8 md:gap-12">
                        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 md:gap-8">
                            <div className="flex flex-col gap-gutter-sm max-w-2xl">
                                <span className="font-mono text-mono-sm text-light-primary" data-design-text-token="mono-sm">OUR CAPABILITIES</span>
                                <h2 className="font-headline text-headline-md md:text-[clamp(1.875rem,7vw,3rem)] leading-tight text-light-secondary text-balance" data-design-text-token="display-md">
                                    End-to-End Technology Services
                                </h2>
                                <p className="font-body text-body-sm md:text-body-md text-light-on-surface-variant text-pretty" data-design-text-token="body-md">
                                    Six core engineering practices designed to take critical software initiatives from strategy to production.
                                </p>
                            </div>
                            <Link to="/services" className="inline-flex items-center gap-gutter-xs font-body text-mono-sm md:text-label-lg text-light-primary hover:text-primary-10 shrink-0 transition-colors duration-state-change">
                                <span data-design-text-token="label-lg">View All Services</span>
                                <span className="material-symbols-outlined text-[2px]" aria-hidden="true">arrow_forward</span>
                            </Link>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
                            {serviceCards.map((service) => (
                                <article
                                    key={service.id}
                                    data-component-id="card-elevated"
                                    data-component-type="card"
                                    data-component-variant="elevated"
                                    className="h-full bg-light-surface border border-light-outline rounded-lg p-6 shadow-sm hover:border-brand-blue transition-colors duration-state-change flex flex-col justify-between gap-gutter-md"
                                >
                                    <div className="flex flex-col gap-gutter-md">
                                        <header className="flex items-start justify-between gap-gutter-md">
                                            <div className="flex flex-col gap-gutter-xs">
                                                <h3 className="font-headline text-title-md md:text-title-lg text-light-on-surface">
                                                    {service.title}
                                                </h3>

                                                <p className="font-body text-body-sm text-light-on-surface-variant">
                                                    {service.subtitle}
                                                </p>
                                            </div>

                                            <span className="inline-flex items-center justify-center w-11 h-11 rounded-md bg-light-primary-container text-light-primary shrink-0">
                                                <span
                                                    className="material-symbols-outlined text-headline-sm md:text-headline-md"
                                                    aria-hidden="true"
                                                >
                                                    {service.icon}
                                                </span>
                                            </span>
                                        </header>

                                        <p className="font-body text-body-sm md:text-body-md text-light-on-surface-variant text-pretty">
                                            {service.description}
                                        </p>
                                    </div>

                                    <a
                                        href={service.link}
                                        className="inline-flex items-center gap-gutter-xs font-body text-label-md text-light-primary hover:text-primary-10 pt-2"
                                    >
                                        <span className="md:text-label-lg text-mono-sm">
                                            {service.linkText}
                                        </span>

                                        <span
                                            className="material-symbols-outlined text-title-md"
                                            aria-hidden="true"
                                        >
                                            chevron_right
                                        </span>
                                    </a>
                                </article>
                            ))}
                        </div>

                    </div>
                </section>


                {/* <!-- Why Choose Lala Infotech + Technology Expertise --> */}
                <section className="bg-light-surface py-12 md:py-section-lg border-b border-light-outline hidden md:block">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
                        {/* <!-- Why Choose Us --> */}
                        <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
                            <div className="flex flex-col gap-gutter-sm">
                                <span className="font-mono text-mono-sm text-light-primary" data-design-text-token="mono-sm">WHY ZENGS SOFTWARE SOLUTON</span>
                                <h2 className="font-headline text-headline-lg text-light-secondary text-balance" data-design-text-token="headline-lg">
                                    Engineering Discipline You Can Measure
                                </h2>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">
                                {whyChooseUs.map((item) => (
                                    <div
                                        key={item.id}
                                        className="flex flex-col gap-gutter-xs p-5 rounded-lg bg-light-surface-subtle border border-light-outline"
                                    >
                                        <span
                                            className="material-symbols-outlined text-headline-md text-light-primary"
                                            aria-hidden="true"
                                        >
                                            {item.icon}
                                        </span>

                                        <h3 className="font-headline text-title-md text-light-on-surface mt-1">
                                            {item.title}
                                        </h3>

                                        <p className="font-body text-body-sm text-light-on-surface-variant">
                                            {item.description}
                                        </p>
                                    </div>
                                ))}
                            </div>

                        </div>

                        {/* <!-- Technology Expertise --> */}
                        <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
                            <div className="flex flex-col gap-gutter-sm">
                                <span className="font-mono text-mono-sm text-light-primary" data-design-text-token="mono-sm">TECHNOLOGY EXPERTISE</span>
                                <h2 className="font-headline text-headline-lg text-light-secondary text-balance" data-design-text-token="headline-lg">
                                    Proven Modern Stack
                                </h2>
                            </div>
                            <div className="bg-light-surface-subtle border border-light-outline rounded-lg p-6 flex flex-col gap-gutter-lg">
                                {technologyStack.map((stack) => (
                                    <div
                                        key={stack.id}
                                        className="flex flex-col gap-gutter-sm"
                                    >
                                        <span className="font-mono text-mono-sm text-light-on-surface-variant">
                                            {stack.category}
                                        </span>

                                        <div className="flex flex-wrap gap-gutter-sm">
                                            {stack.technologies.map((technology, index) => (
                                                <span
                                                    key={index}
                                                    className="px-3.5 py-1.5 rounded bg-light-surface border border-light-outline font-body text-label-md text-light-on-surface"
                                                >
                                                    {technology}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>

                        </div>
                    </div>
                </section>

                {/* <!-- Company Statistics (Editable Placeholder Values) --> */}
                <section className="bg-brand-navy py-16">
                    <div className="max-w-7xl mx-auto px-10 flex flex-col gap-8">
                        <div className="flex items-center justify-between">
                            <span className="font-mono text-mono-sm text-brand-orange" data-design-text-token="mono-sm"> METRICS • PLACEHOLDER VALUES</span>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-gutter-lg">
                            {companyStats.map((stat) => (
                                <div
                                    key={stat.id}
                                    className="bg-dark-surface-container border border-dark-outline rounded-lg p-4 md:p-6 flex flex-col gap-gutter-xs"
                                >
                                    <span
                                        className={`font-headline text-2xl md:text-display-md ${stat.color} tabular-nums`}
                                    >
                                        {stat.value}
                                    </span>

                                    <span className="font-body text-mono-sm md:text-body-sm text-dark-on-surface-variant">
                                        {stat.label}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>


                {/* <!-- Featured Projects --> */}
                <section id="portfolio" className="bg-light-surface-subtle py-12 md:py-section-lg border-b border-light-outline">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 flex flex-col gap-8 md:gap-12">
                        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 md:gap-8">
                            <div className="flex flex-col gap-gutter-sm max-w-2xl">
                                <span className="font-mono text-mono-sm text-light-primary" data-design-text-token="mono-sm">FEATURED WORK</span>
                                <h2 className="font-headline text-headline-md md:text-[clamp(1.875rem,7vw,3rem)] leading-tight text-light-secondary text-balance" data-design-text-token="display-md">
                                    Selected Software &amp; Platform Case Studies
                                </h2>
                            </div>
                            <a href="#portfolio-page" className="inline-flex items-center gap-gutter-xs font-body text-label-lg text-light-primary hover:text-primary-10 shrink-0">
                                <span
                                    className='md:text-label-lg text-mono-sm'
                                    data-design-text-token="label-lg">Explore Full Portfolio</span>
                                <span className="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>
                            </a>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
                            {projects.map((project) => (
                                <article
                                    key={project.id}
                                    data-component-id="card-action"
                                    data-component-type="card"
                                    data-component-variant="action"
                                    className="h-full bg-light-surface border border-light-outline rounded-lg overflow-hidden shadow-sm flex flex-col justify-between"
                                >
                                    <div className="flex flex-col">
                                        <img
                                            src={project.image}
                                            alt={project.imageAlt}
                                            className="w-full h-52 object-cover border-b border-light-outline"
                                        />

                                        <div className="p-6 flex flex-col gap-gutter-sm">
                                            <span className="font-mono text-mono-sm text-light-primary">
                                                {project.category} • {project.type}
                                            </span>

                                            <h3 className="font-headline text-title-md md:text-title-lg text-light-on-surface">
                                                {project.title}
                                            </h3>

                                            <p className="font-body text-body-sm md:text-body-md text-light-on-surface-variant text-pretty">
                                                {project.description}
                                            </p>
                                        </div>
                                    </div>

                                    <footer className="px-6 py-4 border-t border-light-outline flex items-center justify-between">
                                        <a
                                            href={project.link}
                                            className="inline-flex items-center gap-gutter-xs font-body text-label-lg text-light-primary hover:text-primary-10"
                                        >
                                            <span className="md:text-label-lg text-mono-sm">
                                                {project.linkText}
                                            </span>

                                            <span
                                                className="material-symbols-outlined text-title-md"
                                                aria-hidden="true"
                                            >
                                                arrow_forward
                                            </span>
                                        </a>
                                    </footer>
                                </article>
                            ))}
                        </div>

                    </div>
                </section>

                {/* <!-- Industries We Serve --> */}
                <section id="industries" className="bg-light-surface py-12 md:py-section-lg border-b border-light-outline">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 flex flex-col gap-8 md:gap-10">
                        <div className="flex flex-col gap-gutter-sm max-w-2xl">
                            <span className="font-mono text-mono-sm text-light-primary" data-design-text-token="mono-sm">INDUSTRIES WE SERVE</span>
                            <h2 className="font-headline text-headline-md md:text-headline-lg text-light-secondary text-balance" data-design-text-token="headline-lg">
                                Domain-Focused Solutions Across Eight Core Sectors
                            </h2>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-gutter-md">
                            {industries.map((industry) => (
                                <div
                                    key={industry.id}
                                    className="p-3 md:p-5 rounded-lg bg-light-surface-subtle border border-light-outline flex items-center gap-gutter-md flex-auto"
                                >
                                    <span
                                        className="material-symbols-outlined text-headline-sm md:text-headline-md text-light-primary shrink-0"
                                        aria-hidden="true"
                                    >
                                        {industry.icon}
                                    </span>

                                    <span className="font-headline text-title-sm md:text-title-md text-light-on-surface">
                                        {industry.title}
                                    </span>
                                </div>
                            ))}
                        </div>

                    </div>
                </section>

                {/* <!-- Client Testimonials (Clearly Identified Sample Content) --> */}
                <section className="bg-light-surface-subtle py-12 md:py-section-lg border-b border-light-outline hidden md:block">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 flex flex-col gap-8 md:gap-10">
                        <div className="flex flex-col gap-gutter-sm max-w-2xl">
                            <span className="font-mono text-mono-sm text-light-primary" data-design-text-token="mono-sm">CLIENT TESTIMONIALS • SAMPLE CONTENT</span>
                            <h2 className="font-headline text-headline-lg text-light-secondary text-balance" data-design-text-token="headline-lg">
                                What Engineering &amp; Product Leaders Say
                            </h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
                            <blockquote className="h-full bg-light-surface border border-light-outline rounded-lg p-6 shadow-sm flex flex-col justify-between gap-gutter-lg">
                                <p className="font-body text-body-md text-light-on-surface text-pretty" data-design-text-token="body-md">
                                    &#34;ZenGs Software Solution delivered our multi-region settlement backend ahead of schedule with clean documentation our internal engineers could own immediately.&#34;
                                </p>
                                <footer className="pt-4 border-t border-light-outline flex flex-col gap-gutter-xs">
                                    <span className="font-headline text-title-md text-light-on-surface" data-design-text-token="title-md">Sample Client Representative A</span>
                                    <span className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">VP of Engineering, Sample FinTech Partner</span>
                                </footer>
                            </blockquote>

                            <blockquote className="h-full bg-light-surface border border-light-outline rounded-lg p-6 shadow-sm flex flex-col justify-between gap-gutter-lg">
                                <p className="font-body text-body-md text-light-on-surface text-pretty" data-design-text-token="body-md">
                                    &#34;Their AI workflow team automated our clinical document intake without disrupting existing compliance controls. Reliable communication every sprint.&#34;
                                </p>
                                <footer className="pt-4 border-t border-light-outline flex flex-col gap-gutter-xs">
                                    <span className="font-headline text-title-md text-light-on-surface" data-design-text-token="title-md">Sample Client Representative B</span>
                                    <span className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">Operations Director, Sample Healthcare Network</span>
                                </footer>
                            </blockquote>

                            <blockquote className="h-full bg-light-surface border border-light-outline rounded-lg p-6 shadow-sm flex flex-col justify-between gap-gutter-lg">
                                <p className="font-body text-body-md text-light-on-surface text-pretty" data-design-text-token="body-md">
                                    &#34;Migrating our legacy ERP and storefront to a modern React and Django stack cut page load times and gave our operations team real-time visibility.&#34;
                                </p>
                                <footer className="pt-4 border-t border-light-outline flex flex-col gap-gutter-xs">
                                    <span className="font-headline text-title-md text-light-on-surface" data-design-text-token="title-md">Sample Client Representative C</span>
                                    <span className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">Chief Technology Officer, Sample Retail Group</span>
                                </footer>
                            </blockquote>
                        </div>
                    </div>
                </section>

                {/* <!-- Strong Contact CTA --> */}
                <section id="contact" className="bg-light-surface py-12 md:py-section-lg">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
                        <div className="bg-brand-navy rounded-xl p-6 md:p-12 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 lg:gap-10">
                            <div className="flex flex-col gap-gutter-sm max-w-2xl">
                                <span className="font-mono text-mono-sm text-brand-orange" data-design-text-token="mono-sm">START A CONVERSATION</span>
                                <h2 className="font-headline text-headline-sm md:text-display-md text-dark-on-surface text-balance" data-design-text-token="display-md">
                                    Ready to Build Your Next Enterprise Platform?
                                </h2>
                                <p className="font-body text-body-sm md:text-body-lg text-dark-on-surface-variant text-pretty" data-design-text-token="body-lg">
                                    Share your technical goals with our solution architects and receive a clear roadmap, timeline, and team structure.
                                </p>
                            </div>
                            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-gutter-md shrink-0 w-full lg:w-fit">
                                <Link to="/contact" data-component-id="button-primary" data-component-type="button" data-component-variant="primary" className="inline-flex md:items-center justify-center gap-gutter-sm px-6 py-3.5 rounded bg-light-primary text-light-on-primary hover:bg-primary-10 transition-colors duration-state-change ">
                                    <span className="font-body text-label-lg" data-design-text-token="label-lg">Schedule a Consultation</span>
                                </Link>
                                <Link to="/products" className="md:inline-flex items-center justify-center gap-gutter-sm px-6 py-3.5 rounded bg-brand-orange text-light-secondary hover:bg-tertiary-90 transition-colors duration-state-change hidden">
                                    <span className="font-body text-label-lg" data-design-text-token="label-lg">Explore Products</span>

                                </Link>
                            </div>
                        </div>
                    </div>
                </section>

            </main>

        </>
    )
}

export default Hero