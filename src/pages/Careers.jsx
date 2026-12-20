import React from 'react'
import PageBanner from '../components/hero/PageBanner';
import { Link } from 'react-router';
import SectionTitle from '../components/hero/SectionTitle';
import Header from '../components/Header';
import "./pages.css"
import Footer from '../components/Footer';

const jobs = [
    {
        title: "Python Developer",
        type: "Full Time",
        location: "Remote"
    },
    {
        title: "React JS Developer",
        type: "Internship",
        location: "India"
    }
];

function Careers() {
    return (
        <>
            <Header />
            <PageBanner
                subtitle="CAREERS AT ZENGS SOFTWARE SOLUTION"
                title="Grow Your Career With Us"
                description="Join a team of curious minds, creative thinkers and technology enthusiasts."
            />

            <section className="section">
                <div className="container">
                    <SectionTitle
                        subtitle="JOIN OUR TEAM"
                        title="Current Opportunities"
                    />

                    {jobs.map((job) => (
                        <div className="job-card" key={job.title}>
                            <div>
                                <h3>{job.title}</h3>
                                <p>{job.type} • {job.location}</p>
                            </div>

                            <Link
                                to="/contact"
                                className="primary-button"
                            >
                                Apply Now →
                            </Link>
                        </div>
                    ))}
                </div>
            </section>


            {/* footer */}
            <Footer />
        </>
    );
}


export default Careers