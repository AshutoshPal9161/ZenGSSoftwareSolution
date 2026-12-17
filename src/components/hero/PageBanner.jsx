import React from 'react'

function PageBanner({ subtitle, title, description }) {
  return (
    <section className="page-banner">
      <div className="container">
        <span className="eyebrow">{subtitle}</span>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </section>
  );
}

export default PageBanner