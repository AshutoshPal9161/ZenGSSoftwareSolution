import React from 'react'
import { Link } from 'react-router';

function ServiceCard({ service }) {
  return (
    <div className="service-card">
      <div className="service-icon">{service[0]}</div>
      <h3>{service[1]}</h3>
      <p>{service[2]}</p>
      <Link to="/contact">Explore Service →</Link>
    </div>
  );
}


export default ServiceCard;