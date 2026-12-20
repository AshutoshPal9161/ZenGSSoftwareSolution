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
            <PageBanner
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
            </section>
            <Footer />
        </>
    );
}


export default Products