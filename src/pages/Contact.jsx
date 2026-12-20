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
            <PageBanner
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
            </section>

            {/* footer */}
                <Footer />

        </>
    );
}

export default Contact