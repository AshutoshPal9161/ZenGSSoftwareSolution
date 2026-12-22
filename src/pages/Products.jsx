import React from 'react'
import PageBanner from '../components/hero/PageBanner';

import "./pages.css"
import { Link } from 'react-router';
import Header from '../components/Header';
import Footer from '../components/Footer';

function Products() {
    const products = [
        ["Business Management System", "Manage business operations in one place."],
        ["E-Commerce Platform", "Build and manage online shopping experiences."],
        ["Custom Web Applications", "Digital tools designed for specific workflows."]
    ];

    return (
        <>
            <Header />
            {/* <PageBanner
                subtitle="OUR PRODUCTS"
                title="Digital Products That Make Work Easier"
                description="Explore software products and digital platforms from ZenGs Software Solution."
            />

            <section className="section">
                <div className="container grid1">
                    {products.map((product) => (
                        <div className="service-card" key={product[0]}>
                            <div className="service-icon">✦</div>
                            <h3>{product[0]}</h3>
                            <p>{product[1]}</p>
                            <Link to="/contact">Enquire Now →</Link>
                        </div>
                    ))}
                </div>
            </section> */}

            {/* main section  */}

            <main id="products" class="flex-1">

                {/* <!-- Products Hero --> */}
                <section class="bg-light-surface-subtle border-b border-light-outline py-section-lg">
                    <div class="max-w-7xl mx-auto px-10 flex flex-col gap-gutter-md">
                        <div class="inline-flex items-center gap-gutter-sm self-start px-3.5 py-1.5 rounded-full bg-light-primary-container border border-primary-90">
                            <span class="w-2 h-2 rounded-full bg-brand-orange" aria-hidden="true"></span>
                            <span class="font-mono text-mono-sm text-light-on-primary-container" data-design-text-token="mono-sm">ENTERPRISE PRODUCT SUITE</span>
                        </div>
                        <h1 data-component-id="typography-display" data-component-type="typography" data-component-variant="display" data-design-text-token="display-lg" class="font-headline text-display-lg text-light-secondary text-balance max-w-4xl">
                            Production-Ready Software Platforms Built to Deploy &amp; Customize
                        </h1>
                        <p class="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty" data-design-text-token="body-lg">
                            Accelerate time-to-value with our modular enterprise systems—backed by full source customization, Django REST APIs, and dedicated deployment support.
                        </p>
                    </div>
                </section>

                {/* <!-- Product 1: Business Management System --> */}
                <section class="bg-light-surface py-16 border-b border-light-outline">
                    <div class="max-w-7xl mx-auto px-10 grid grid-cols-12 gap-12 items-center">
                        <div class="col-span-6">
                            <div class="bg-light-surface-subtle border border-light-outline rounded-xl p-3 shadow-sm">
                                <img src="images/image_1.png" alt="Business Management System interface preview" class="w-full h-auto rounded-lg object-cover" />
                            </div>
                        </div>
                        <div class="col-span-6 flex flex-col gap-gutter-md">
                            <span class="font-mono text-mono-sm text-light-primary" data-design-text-token="mono-sm">OPERATIONS &amp; ERP</span>
                            <h2 class="font-headline text-headline-lg text-light-secondary" data-design-text-token="headline-lg">Business Management System</h2>
                            <p class="font-body text-body-md text-light-on-surface-variant text-pretty" data-design-text-token="body-md">
                                A unified operations hub combining invoicing, inventory tracking, HR attendance, and executive reporting in one role-based dashboard.
                            </p>
                            <ul class="grid grid-cols-2 gap-gutter-sm pt-1">
                                <li class="flex items-center gap-gutter-xs font-body text-body-sm text-light-on-surface"><span class="material-symbols-outlined text-title-md text-light-primary" aria-hidden="true">check_circle</span><span data-design-text-token="body-sm">Automated billing &amp; tax</span></li>
                                <li class="flex items-center gap-gutter-xs font-body text-body-sm text-light-on-surface"><span class="material-symbols-outlined text-title-md text-light-primary" aria-hidden="true">check_circle</span><span data-design-text-token="body-sm">Multi-branch inventory</span></li>
                                <li class="flex items-center gap-gutter-xs font-body text-body-sm text-light-on-surface"><span class="material-symbols-outlined text-title-md text-light-primary" aria-hidden="true">check_circle</span><span data-design-text-token="body-sm">Role-based permissions</span></li>
                                <li class="flex items-center gap-gutter-xs font-body text-body-sm text-light-on-surface"><span class="material-symbols-outlined text-title-md text-light-primary" aria-hidden="true">check_circle</span><span data-design-text-token="body-sm">Real-time KPI exports</span></li>
                            </ul>
                            <div class="flex items-center gap-gutter-md pt-3">
                                <a href="#contact" data-component-id="button-primary" data-component-type="button" data-component-variant="primary" class="inline-flex items-center justify-center px-6 py-3 rounded bg-light-primary text-light-on-primary hover:bg-primary-10 transition-colors">
                                    <span class="font-body text-label-lg" data-design-text-token="label-lg">Request Product Demo</span>
                                </a>
                                <a href="#contact" data-component-id="button-secondary" data-component-type="button" data-component-variant="secondary" class="inline-flex items-center justify-center px-6 py-3 rounded bg-light-surface text-light-secondary border border-light-secondary hover:bg-light-primary-container transition-colors">
                                    <span class="font-body text-label-lg" data-design-text-token="label-lg">Enquire Now</span>
                                </a>
                            </div>
                        </div>
                    </div>
                </section>

                {/* <!-- Product 2: E-Commerce Platform --> */}
                <section class="bg-light-surface-subtle py-16 border-b border-light-outline">
                    <div class="max-w-7xl mx-auto px-10 grid grid-cols-12 gap-12 items-center">
                        <div class="col-span-6 flex flex-col gap-gutter-md">
                            <span class="font-mono text-mono-sm text-light-primary" data-design-text-token="mono-sm">DIGITAL COMMERCE</span>
                            <h2 class="font-headline text-headline-lg text-light-secondary" data-design-text-token="headline-lg">E-Commerce Platform</h2>
                            <p class="font-body text-body-md text-light-on-surface-variant text-pretty" data-design-text-token="body-md">
                                High-conversion B2B and B2C commerce engine with multi-vendor catalog management, payment gateway orchestration, and order fulfillment tracking.
                            </p>
                            <ul class="grid grid-cols-2 gap-gutter-sm pt-1">
                                <li class="flex items-center gap-gutter-xs font-body text-body-sm text-light-on-surface"><span class="material-symbols-outlined text-title-md text-light-primary" aria-hidden="true">check_circle</span><span data-design-text-token="body-sm">Omnichannel catalog sync</span></li>
                                <li class="flex items-center gap-gutter-xs font-body text-body-sm text-light-on-surface"><span class="material-symbols-outlined text-title-md text-light-primary" aria-hidden="true">check_circle</span><span data-design-text-token="body-sm">Tiered B2B pricing rules</span></li>
                                <li class="flex items-center gap-gutter-xs font-body text-body-sm text-light-on-surface"><span class="material-symbols-outlined text-title-md text-light-primary" aria-hidden="true">check_circle</span><span data-design-text-token="body-sm">Automated tax &amp; shipping</span></li>
                                <li class="flex items-center gap-gutter-xs font-body text-body-sm text-light-on-surface"><span class="material-symbols-outlined text-title-md text-light-primary" aria-hidden="true">check_circle</span><span data-design-text-token="body-sm">Mobile-first checkout</span></li>
                            </ul>
                            <div class="flex items-center gap-gutter-md pt-3">
                                <a href="#contact" data-component-id="button-primary" data-component-type="button" data-component-variant="primary" class="inline-flex items-center justify-center px-6 py-3 rounded bg-light-primary text-light-on-primary hover:bg-primary-10 transition-colors">
                                    <span class="font-body text-label-lg" data-design-text-token="label-lg">Request Product Demo</span>
                                </a>
                                <a href="#contact" data-component-id="button-secondary" data-component-type="button" data-component-variant="secondary" class="inline-flex items-center justify-center px-6 py-3 rounded bg-light-surface text-light-secondary border border-light-secondary hover:bg-light-primary-container transition-colors">
                                    <span class="font-body text-label-lg" data-design-text-token="label-lg">Enquire Now</span>
                                </a>
                            </div>
                        </div>
                        <div class="col-span-6">
                            <div class="bg-light-surface border border-light-outline rounded-xl p-3 shadow-sm">
                                <img src="images/image_2.png" alt="E-Commerce Platform interface preview" class="w-full h-auto rounded-lg object-cover" />
                            </div>
                        </div>
                    </div>
                </section>

                {/* <!-- Products 3 & 4: Custom Web Applications & Software Solutions --> */}
                <section class="bg-light-surface py-16 border-b border-light-outline">
                    <div class="max-w-7xl mx-auto px-10 grid grid-cols-2 gap-gutter-lg items-stretch">
                        <article class="h-full bg-light-surface-subtle border border-light-outline rounded-lg overflow-hidden shadow-sm flex flex-col justify-between">
                            <div class="flex flex-col">
                                <img src="images/image_3.png" alt="Custom Web Applications interface preview" class="w-full h-56 object-cover border-b border-light-outline" />
                                    <div class="p-6 flex flex-col gap-gutter-sm">
                                        <span class="font-mono text-mono-sm text-light-primary" data-design-text-token="mono-sm">CLOUD PORTALS</span>
                                        <h2 class="font-headline text-headline-md text-light-secondary" data-design-text-token="headline-md">Custom Web Applications</h2>
                                        <p class="font-body text-body-md text-light-on-surface-variant text-pretty" data-design-text-token="body-md">
                                            Bespoke React.js and Django web portals engineered for client onboarding, compliance workflows, and real-time operational visibility.
                                        </p>
                                    </div>
                            </div>
                            <footer class="px-6 py-4 border-t border-light-outline bg-light-surface flex items-center justify-between">
                                <a href="#contact" class="inline-flex items-center justify-center px-5 py-2.5 rounded bg-light-primary text-light-on-primary hover:bg-primary-10 transition-colors">
                                    <span class="font-body text-label-md" data-design-text-token="label-md">Enquire About Web Apps</span>
                                </a>
                            </footer>
                        </article>

                        <article class="h-full bg-light-surface-subtle border border-light-outline rounded-lg overflow-hidden shadow-sm flex flex-col justify-between">
                            <div class="flex flex-col">
                                <img src="images/image_4.png" alt="Enterprise Software Solutions interface preview" class="w-full h-56 object-cover border-b border-light-outline" />
                                    <div class="p-6 flex flex-col gap-gutter-sm">
                                        <span class="font-mono text-mono-sm text-light-primary" data-design-text-token="mono-sm">TAILORED SYSTEMS</span>
                                        <h2 class="font-headline text-headline-md text-light-secondary" data-design-text-token="headline-md">Software Solutions</h2>
                                        <p class="font-body text-body-md text-light-on-surface-variant text-pretty" data-design-text-token="body-md">
                                            Modular middleware, automated data connectors, and AI-enabled desktop or cloud tools built to bridge legacy and modern infrastructure.
                                        </p>
                                    </div>
                            </div>
                            <footer class="px-6 py-4 border-t border-light-outline bg-light-surface flex items-center justify-between">
                                <a href="#contact" class="inline-flex items-center justify-center px-5 py-2.5 rounded bg-light-primary text-light-on-primary hover:bg-primary-10 transition-colors">
                                    <span class="font-body text-label-md" data-design-text-token="label-md">Enquire About Software</span>
                                </a>
                            </footer>
                        </article>
                    </div>
                </section>

            </main>

            {/* main end */}

            <Footer />
        </>
    );
}


export default Products