import React, { useState } from 'react'
import PageBanner from '../components/hero/PageBanner';
import "./pages.css"
import Header from '../components/Header';
import Footer from '../components/Footer';

function Contact() {
    const [submitted, setSubmitted] = useState(false);

    function handleSubmit(e) {
        e.preventDefault();
        setSubmitted(true);
    }

    return (
        <>
            <Header />
            {/* <PageBanner
                subtitle="CONTACT US"
                title="Let's Discuss Your Next Project"
                description="Tell us about your business goals and technology requirements."
            />

            <section className="section">
                <div className="container contact-layout">
                    <div>
                        <h2>Let's Connect</h2>
                        <p>We would love to hear from you.</p>
                        <p>✉ hello@zengssoftware.com</p>
                        <p>Innovate • Develop • Grow</p>
                    </div>

                    <form className="contact-form" onSubmit={handleSubmit}>
                        <h2>Send an Enquiry</h2>

                        <input
                            type="text"
                            placeholder="Your Name"
                            required
                        />

                        <input
                            type="email"
                            placeholder="Email Address"
                            required
                        />

                        <input
                            type="text"
                            placeholder="Subject"
                            required
                        />

                        <textarea
                            placeholder="Tell us about your project"
                            rows="5"
                            required
                        />

                        <button className="primary-button">
                            Send Message ↗
                        </button>

                        {submitted && (
                            <p className="success-message">
                                Demo form submitted. Connect an API to receive enquiries.
                            </p>
                        )}
                    </form>
                </div>
            </section> */}

            {/* main section */}

            <main id="contact" class="flex-1">

                {/* <!-- Contact Hero --> */}
                <section class="bg-light-surface-subtle border-b border-light-outline py-section-lg">
                    <div class="max-w-7xl mx-auto px-10 flex flex-col gap-gutter-md">
                        <div class="inline-flex items-center gap-gutter-sm self-start px-3.5 py-1.5 rounded-full bg-light-primary-container border border-primary-90">
                            <span class="w-2 h-2 rounded-full bg-brand-orange" aria-hidden="true"></span>
                            <span class="font-mono text-mono-sm text-light-on-primary-container" data-design-text-token="mono-sm">GET IN TOUCH</span>
                        </div>
                        <h1 data-component-id="typography-display" data-component-type="typography" data-component-variant="display" data-design-text-token="display-lg" class="font-headline text-display-lg text-light-secondary text-balance max-w-4xl">
                            Let&#39;s Discuss Your Next Software or AI Initiative
                        </h1>
                        <p class="font-body text-body-lg text-light-on-surface-variant max-w-prose" data-design-text-token="body-lg">
                            Reach out to our engineering and solution architecture team for project estimates, product demos, or advisory consultations.
                        </p>
                    </div>
                </section>

                {/* <!-- Contact Form & Info --> */}
                <section id="contact-form" class="bg-light-surface py-section-lg border-b border-light-outline">
                    <div class="max-w-7xl mx-auto px-10 grid grid-cols-12 gap-12">

                        {/* <!-- Left Column: Info & Map Placeholder --> */}
                        <div class="col-span-5 flex flex-col gap-gutter-lg">
                            <div class="bg-light-surface-subtle border border-light-outline rounded-lg p-6 flex flex-col gap-gutter-md">
                                <h2 class="font-headline text-headline-sm text-light-secondary" data-design-text-token="headline-sm">Direct Contact Information</h2>
                                <div class="flex items-start gap-gutter-sm">
                                    <span class="material-symbols-outlined text-title-lg text-light-primary shrink-0" aria-hidden="true">mail</span>
                                    <div>
                                        <span class="font-body text-label-md text-light-on-surface block" data-design-text-token="label-md">Email</span>
                                        <span class="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">contact@lalainfotech.com (Sample)</span>
                                    </div>
                                </div>
                                <div class="flex items-start gap-gutter-sm">
                                    <span class="material-symbols-outlined text-title-lg text-light-primary shrink-0" aria-hidden="true">call</span>
                                    <div>
                                        <span class="font-body text-label-md text-light-on-surface block" data-design-text-token="label-md">Phone</span>
                                        <span class="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">+1 (555) 010-2400 (Placeholder)</span>
                                    </div>
                                </div>
                                <div class="flex items-start gap-gutter-sm">
                                    <span class="material-symbols-outlined text-title-lg text-light-primary shrink-0" aria-hidden="true">location_on</span>
                                    <div>
                                        <span class="font-body text-label-md text-light-on-surface block" data-design-text-token="label-md">Office Address</span>
                                        <span class="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">Enterprise Tech Park, Suite 400 (Address Placeholder)</span>
                                    </div>
                                </div>

                                <div class="border-t border-light-outline pt-4 flex items-center gap-gutter-sm">
                                    <span class="font-body text-label-md text-light-on-surface" data-design-text-token="label-md">Social:</span>
                                    <a href="#linkedin" class="px-3 py-1 rounded bg-light-surface border border-light-outline font-mono text-mono-sm text-light-on-surface hover:border-brand-blue" data-design-text-token="mono-sm">LinkedIn</a>
                                    <a href="#x" class="px-3 py-1 rounded bg-light-surface border border-light-outline font-mono text-mono-sm text-light-on-surface hover:border-brand-blue" data-design-text-token="mono-sm">X</a>
                                    <a href="#github" class="px-3 py-1 rounded bg-light-surface border border-light-outline font-mono text-mono-sm text-light-on-surface hover:border-brand-blue" data-design-text-token="mono-sm">GitHub</a>
                                </div>
                            </div>

                            {/* <!-- Map Placeholder --> */}
                            <div class="bg-light-surface-subtle border border-light-outline rounded-lg p-8 flex flex-col items-center justify-center text-center gap-gutter-xs min-h-55">
                                <span class="material-symbols-outlined text-display-md text-light-primary" aria-hidden="true">map</span>
                                <span class="font-headline text-title-md text-light-on-surface" data-design-text-token="title-md">Interactive Office Map Placeholder</span>
                                <span class="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">Embed Google Maps or location coordinates here</span>
                            </div>
                        </div>

                        {/* <!-- Right Column: Contact Form --> */}
                        <div class="col-span-7 bg-light-surface border border-light-outline rounded-xl p-8 shadow-sm flex flex-col gap-gutter-md">
                            <h2 class="font-headline text-headline-md text-light-secondary" data-design-text-token="headline-md">Send an Enquiry</h2>

                            <div id="contact-success" hidden role="status" class="p-4 rounded-lg bg-light-primary-container border border-brand-blue flex items-start gap-gutter-sm">
                                <span class="material-symbols-outlined text-headline-sm text-light-primary shrink-0" aria-hidden="true">check_circle</span>
                                <div>
                                    <h3 class="font-headline text-title-md text-light-on-primary-container" data-design-text-token="title-md">Enquiry Received</h3>
                                    <p class="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">Thank you for contacting Lala Infotech. A solution architect will respond within one business day.</p>
                                </div>
                            </div>

                            <form id="contact-enquiry-form" novalidate class="flex flex-col gap-gutter-md">
                                <div class="grid grid-cols-2 gap-gutter-md">
                                    <label class="flex flex-col gap-gutter-xs">
                                        <span class="font-body text-label-md text-light-on-surface" data-design-text-token="label-md">Full Name</span>
                                        <input id="c-name" type="text" required placeholder="Your full name" class="w-full rounded border border-light-outline bg-light-surface px-4 py-3 font-body text-body-md text-light-on-surface focus:border-brand-blue focus:ring-2 focus:ring-primary-90" />
                                    </label>
                                    <label class="flex flex-col gap-gutter-xs">
                                        <span class="font-body text-label-md text-light-on-surface" data-design-text-token="label-md">Email Address</span>
                                        <input id="c-email" type="email" required placeholder="you@company.com" class="w-full rounded border border-light-outline bg-light-surface px-4 py-3 font-body text-body-md text-light-on-surface focus:border-brand-blue focus:ring-2 focus:ring-primary-90" />
                                    </label>
                                </div>

                                <div class="grid grid-cols-2 gap-gutter-md">
                                    <label class="flex flex-col gap-gutter-xs">
                                        <span class="font-body text-label-md text-light-on-surface" data-design-text-token="label-md">Phone Number</span>
                                        <input id="c-phone" type="tel" placeholder="+1 (555) 000-0000" class="w-full rounded border border-light-outline bg-light-surface px-4 py-3 font-body text-body-md text-light-on-surface focus:border-brand-blue focus:ring-2 focus:ring-primary-90" />
                                    </label>
                                    <label class="flex flex-col gap-gutter-xs">
                                        <span class="font-body text-label-md text-light-on-surface" data-design-text-token="label-md">Subject</span>
                                        <input id="c-subject" type="text" required placeholder="e.g., Custom AI &amp; Web Platform" class="w-full rounded border border-light-outline bg-light-surface px-4 py-3 font-body text-body-md text-light-on-surface focus:border-brand-blue focus:ring-2 focus:ring-primary-90" />
                                    </label>
                                </div>

                                <label class="flex flex-col gap-gutter-xs">
                                    <span class="font-body text-label-md text-light-on-surface" data-design-text-token="label-md">Message</span>
                                    <textarea id="c-message" rows="5" required placeholder="Share your project scope, timeline, or product enquiry..." class="w-full rounded border border-light-outline bg-light-surface px-4 py-3 font-body text-body-md text-light-on-surface focus:border-brand-blue focus:ring-2 focus:ring-primary-90"></textarea>
                                </label>

                                <p id="contact-error" hidden role="alert" class="font-body text-body-sm text-error" data-design-text-token="body-sm">
                                    Please enter your name, email, subject, and message before submitting.
                                </p>

                                <div class="pt-2">
                                    <button type="submit" data-component-id="button-primary" data-component-type="button" data-component-variant="primary" class="inline-flex items-center justify-center px-8 py-3.5 rounded bg-light-primary text-light-on-primary hover:bg-primary-10 transition-colors">
                                        <span class="font-body text-label-lg" data-design-text-token="label-lg">Send Enquiry</span>
                                    </button>
                                </div>
                            </form>
                        </div>

                    </div>
                </section>

            </main>
            {/* end main */}

            {/* footer */}
            <Footer />

        </>
    );
}

export default Contact