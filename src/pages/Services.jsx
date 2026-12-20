import React from 'react'
import ServiceCard from '../components/hero/ServiceCard';
import PageBanner from '../components/hero/PageBanner';

import "./pages.css"
import Header from '../components/Header';
import Footer from '../components/Footer';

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
            <PageBanner
                subtitle="OUR SERVICES"
                title="Technology Solutions for Your Business"
                description="End-to-end technology services to support your digital journey."
            />


            <section className="section">
                <div className="container grid1">
                    {services.map((service) => (
                        <ServiceCard
                            key={service[1]}
                            service={service}
                        />
                    ))}
                </div>
            </section>
            <Footer />
        </>
    );
}


export default Services