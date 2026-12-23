import React, { useState } from 'react'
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

            <section classNameName="section">
                <div classNameName="container contact-layout">
                    <div>
                        <h2>Let's Connect</h2>
                        <p>We would love to hear from you.</p>
                        <p>✉ hello@zengssoftware.com</p>
                        <p>Innovate • Develop • Grow</p>
                    </div>

                    <form classNameName="contact-form" onSubmit={handleSubmit}>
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

                        <button classNameName="primary-button">
                            Send Message ↗
                        </button>

                        {submitted && (
                            <p classNameName="success-message">
                                Demo form submitted. Connect an API to receive enquiries.
                            </p>
                        )}
                    </form>
                </div>
            </section> */}

            {/* main section */}

            <main id="contact" className="flex-1">

                {/* <!-- Contact Hero --> */}
                <section className="bg-light-surface-subtle border-b border-light-outline py-section-lg">
                    <div className="max-w-7xl mx-auto px-10 flex flex-col gap-gutter-md">
                        <div className="inline-flex items-center gap-gutter-sm self-start px-3.5 py-1.5 rounded-full bg-light-primary-container border border-primary-90">
                            <span className="w-2 h-2 rounded-full bg-brand-orange" aria-hidden="true"></span>
                            <span className="font-mono text-mono-sm text-light-on-primary-container" data-design-text-token="mono-sm">GET IN TOUCH</span>
                        </div>
                        <h1 data-component-id="typography-display" data-component-type="typography" data-component-variant="display" data-design-text-token="display-lg" className="font-headline text-display-sm md:text-display-lg text-light-secondary text-balance max-w-4xl">
                            Let&#39;s Discuss Your Next Software or AI Initiative
                        </h1>
                        <p className="font-body text-body-md md:text-body-lg text-light-on-surface-variant max-w-prose" data-design-text-token="body-lg">
                            Reach out to our engineering and solution architecture team for project estimates, product demos, or advisory consultations.
                        </p>
                    </div>
                </section>

                {/* <!-- Contact Form & Info --> */}
                <section id="contact-form" className="bg-light-surface py-section-lg border-b border-light-outline">
                    <div className="max-w-7xl mx-auto px-10 grid grid-cols-1 md:grid-cols-2 gap-12">

                        {/* <!-- Left Column: Info & Map Placeholder --> */}
                        <div className="flex flex-col gap-gutter-lg">
                            <div className="bg-light-surface-subtle border border-light-outline rounded-lg p-6 flex flex-col gap-gutter-md">
                                <h2 className="font-headline text-title-md md:text-headline-sm text-light-secondary" data-design-text-token="headline-sm">Direct Contact Information</h2>
                                <div className="flex items-start gap-gutter-sm">
                                    <span className="material-symbols-outlined text-title-lg text-light-primary shrink-0" aria-hidden="true">mail</span>
                                    <div>
                                        <span className="font-body text-label-md text-light-on-surface hidden md:block" data-design-text-token="label-md">Email</span>
                                        <span className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">contact@zengssoftware.com </span>
                                    </div>
                                </div>
                                <div className="flex items-start gap-gutter-sm">
                                    <span className="material-symbols-outlined text-title-lg text-light-primary shrink-0" aria-hidden="true">call</span>
                                    <div>
                                        <span className="font-body text-label-md text-light-on-surface hidden md:block" data-design-text-token="label-md">Phone</span>
                                        <span className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">+1 (555) 010-2400</span>
                                    </div>
                                </div>
                                <div className="flex items-start gap-gutter-sm">
                                    <span className="material-symbols-outlined text-title-lg text-light-primary shrink-0" aria-hidden="true">location_on</span>
                                    <div>
                                        <span className="font-body text-label-md text-light-on-surface hidden md:block" data-design-text-token="label-md">Office Address</span>
                                        <span className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">Enterprise Tech Park, Suite 400 </span>
                                    </div>
                                </div>

                                <div className="border-t border-light-outline pt-4 md:flex items-center gap-gutter-sm hidden">
                                    <span className="font-body text-label-md text-light-on-surface" data-design-text-token="label-md">Social:</span>
                                    <a href="#linkedin" className="px-3 py-1 rounded bg-light-surface border border-light-outline font-mono text-mono-sm text-light-on-surface hover:border-brand-blue" data-design-text-token="mono-sm">LinkedIn</a>
                                    <a href="#x" className="px-3 py-1 rounded bg-light-surface border border-light-outline font-mono text-mono-sm text-light-on-surface hover:border-brand-blue" data-design-text-token="mono-sm">X</a>
                                    <a href="#github" className="px-3 py-1 rounded bg-light-surface border border-light-outline font-mono text-mono-sm text-light-on-surface hover:border-brand-blue" data-design-text-token="mono-sm">GitHub</a>
                                </div>
                            </div>

                            {/* <!-- Map Placeholder --> */}
                            <div className="bg-light-surface-subtle border border-light-outline rounded-lg p-8 md:flex flex-col items-center justify-center text-center gap-gutter-xs min-h-55 hidden">
                                <span className="material-symbols-outlined text-display-md text-light-primary" aria-hidden="true">map</span>
                                <span className="font-headline text-title-md text-light-on-surface" data-design-text-token="title-md">Interactive Office Map Placeholder</span>
                                <span className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">Embed Google Maps or location coordinates here</span>
                            </div>

                        </div>

                        {/* <!-- Right Column: Contact Form --> */}
                        <div className="bg-light-surface border border-light-outline rounded-xl p-8 shadow-sm flex flex-col gap-gutter-md">
                            <h2 className="font-headline text-headline-md text-light-secondary" data-design-text-token="headline-md">Send an Enquiry</h2>

                            <div id="contact-success" hidden role="status" className="p-4 rounded-lg bg-light-primary-container border border-brand-blue flex items-start gap-gutter-sm">
                                <span className="material-symbols-outlined text-headline-sm text-light-primary shrink-0" aria-hidden="true">check_circle</span>
                                <div>
                                    <h3 className="font-headline text-title-md text-light-on-primary-container" data-design-text-token="title-md">Enquiry Received</h3>
                                    <p className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">Thank you for contacting Lala Infotech. A solution architect will respond within one business day.</p>
                                </div>
                            </div>

                            <form id="contact-enquiry-form" novalidate className="flex flex-col gap-gutter-md">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
                                    <label className="flex flex-col gap-gutter-xs">
                                        <span className="font-body text-label-md text-light-on-surface" data-design-text-token="label-md">Full Name</span>
                                        <input id="c-name" type="text" required placeholder="Your full name" className="w-full rounded border border-light-outline bg-light-surface px-4 py-3 font-body text-body-sm md:text-body-md text-light-on-surface focus:border-brand-blue focus:ring-2 focus:ring-primary-90" />
                                    </label>
                                    <label className="flex flex-col gap-gutter-xs">
                                        <span className="font-body text-label-md text-light-on-surface" data-design-text-token="label-md">Email Address</span>
                                        <input id="c-email" type="email" required placeholder="you@company.com" className="w-full rounded border border-light-outline bg-light-surface px-4 py-3 font-body text-body-sm md:text-body-md text-light-on-surface focus:border-brand-blue focus:ring-2 focus:ring-primary-90" />
                                    </label>
                                </div>

                                <div className="grid  grid-cols-1 md:grid-cols-2 gap-gutter-md">
                                    <label className="flex flex-col gap-gutter-xs">
                                        <span className="font-body text-label-md text-light-on-surface" data-design-text-token="label-md">Phone Number</span>
                                        <input id="c-phone" type="tel" placeholder="+1 (555) 000-0000" className="w-full rounded border border-light-outline bg-light-surface px-4 py-3 font-body text-body-sm md:text-body-md text-light-on-surface focus:border-brand-blue focus:ring-2 focus:ring-primary-90" />
                                    </label>
                                    <label className="flex flex-col gap-gutter-xs">
                                        <span className="font-body text-label-md text-light-on-surface" data-design-text-token="label-md">Subject</span>
                                        <input id="c-subject" type="text" required placeholder="e.g., Custom AI &amp; Web Platform" className="w-full rounded border border-light-outline bg-light-surface px-4 py-3 font-body text-mono-sm md:text-body-md text-light-on-surface focus:border-brand-blue focus:ring-2 focus:ring-primary-90" />
                                    </label>
                                </div>

                                <label className="flex flex-col gap-gutter-xs">
                                    <span className="font-body text-label-md text-light-on-surface" data-design-text-token="label-md">Message</span>
                                    <textarea id="c-message" rows="5" required placeholder="Share your project scope, timeline, or product enquiry..." className="w-full rounded border border-light-outline bg-light-surface px-4 py-3 font-body text-body-sm md:text-body-md text-light-on-surface focus:border-brand-blue focus:ring-2 focus:ring-primary-90"></textarea>
                                </label>

                                <p id="contact-error" hidden role="alert" className="font-body text-body-sm text-error" data-design-text-token="body-sm">
                                    Please enter your name, email, subject, and message before submitting.
                                </p>

                                <div className="pt-2">
                                    <button type="submit" data-component-id="button-primary" data-component-type="button" data-component-variant="primary" className="inline-flex items-center justify-center px-8 py-3.5 rounded bg-light-primary text-light-on-primary hover:bg-primary-10 transition-colors w-full md:w-fit">
                                        <span className="font-body text-label-md md:text-label-lg" data-design-text-token="label-lg">Send Enquiry</span>
                                    </button>
                                </div>
                            </form>
                        </div>

                        {/* mobile view map */}
                        <div className="bg-light-surface-subtle border border-light-outline rounded-lg p-8 flex flex-col items-center justify-center text-center gap-gutter-xs min-h-55 md:hidden">
                            <span className="material-symbols-outlined text-display-md text-light-primary" aria-hidden="true">map</span>
                            <span className="font-headline text-title-md md:text-title-md text-light-on-surface" data-design-text-token="title-md">Interactive Office Map Placeholder</span>
                            <span className="font-body text-mono-sm md:text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">Embed Google Maps or location coordinates here</span>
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