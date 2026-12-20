import React from 'react'

import "./pages.css"
import PageBanner from '../components/hero/PageBanner';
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
            <PageBanner
                subtitle="INDUSTRIES"
                title="Technology Across Industries"
                description="Digital solutions designed for different business sectors."
            />

            <section className="section">
                <div className="container grid1">
                    {industries.map((industry) => (
                        <div className="service-card" key={industry}>
                            <div className="service-icon">◎</div>
                            <h3>{industry}</h3>
                            <p>
                                Technology solutions designed to
                                support your industry requirements.
                            </p>
                        </div>
                    ))}
                </div>
            </section>


            <Footer />
        </>
    );
}


export default Industries