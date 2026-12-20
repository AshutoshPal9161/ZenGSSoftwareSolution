import React from 'react'
import "./CompanyMetric.css"


const companyStats = [
    {
        value: "120+",
        label: "Enterprise Projects Delivered",
    },
    {
        value: "98%",
        label: "Client Retention Rate",
    },
    {
        value: "80+",
        label: "Engineers & Architects",
    },
    {
        value: "8+",
        label: "Core Industry Verticals",
    },
];

const CompanyMetric = () => {
    return (
        <>
            <section className='companystate'>
                <div className='commetric'>
                    <span>COMPANY METRICS • EDITABLE PLACEHOLDER VALUES</span>
                    <div className='commetricbottom'>
                        {companyStats.map((item, index) => (
                            <div key={index}>
                                <h2>{item.value}</h2>
                                <p>{item.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    )
}

export default CompanyMetric