import React from 'react'
import { Link } from 'react-router';

function Footer() {
  return (
    <footer className="bg-brand-navy text-dark-on-surface border-t border-dark-outline">
      <div className="max-w-7xl mx-auto px-10 py-16 grid md:grid-cols-12 gap-10">
        <div className="col-span-4 flex flex-col gap-gutter-md">
          <div className="bg-light-surface rounded-md p-2.5 self-start">
            <img src="/images/ZenGsLogo.png" alt="company logo" className='h-10 w-auto object-contain' />
          </div>
          <p className="footer-description font-body text-body-sm text-dark-on-surface-variant max-w-xs text-pretty hidden md:block" data-design-text-token="body-sm ">
            International IT services and software engineering company building AI systems, custom software, and enterprise web platforms.
          </p>
          <div className="footer-social md:flex items-center gap-gutter-sm pt-2 hidden">
            <Link href="#linkedin" aria-label="LinkedIn" className="w-9 h-9 rounded bg-dark-surface-container border border-dark-outline flex items-center justify-center text-dark-on-surface hover:border-brand-blue transition-colors">
              <span className="font-mono text-mono-sm" data-design-text-token="mono-sm">in</span>
            </Link>
            <Link href="#x" aria-label="X" className="w-9 h-9 rounded bg-dark-surface-container border border-dark-outline flex items-center justify-center text-dark-on-surface hover:border-brand-blue transition-colors">
              <span className="font-mono text-mono-sm" data-design-text-token="mono-sm">X</span>
            </Link>
            <Link href="#github" aria-label="GitHub" className="w-9 h-9 rounded bg-dark-surface-container border border-dark-outline flex items-center justify-center text-dark-on-surface hover:border-brand-blue transition-colors">
              <span className="font-mono text-mono-sm" data-design-text-token="mono-sm">GH</span>
            </Link>
          </div>
        </div>

        <div className="footer-links col-span-2 md:flex flex-col gap-gutter-sm hidden">
          <h3 className="font-headline text-title-md text-dark-on-surface" data-design-text-token="title-md">Company</h3>
          <Link to="/" className="font-body text-body-sm text-dark-on-surface-variant hover:text-dark-on-surface" data-design-text-token="body-sm">Home</Link>
          <Link to="/about" className="font-body text-body-sm text-dark-on-surface-variant hover:text-dark-on-surface" data-design-text-token="body-sm">About Us</Link>
          <Link to="/portfolio" className="font-body text-body-sm text-dark-on-surface-variant hover:text-dark-on-surface" data-design-text-token="body-sm">Portfolio</Link>
          <Link to="/industries" className="font-body text-body-sm text-dark-on-surface-variant hover:text-dark-on-surface" data-design-text-token="body-sm">Industries</Link>
          <Link to="/careers" className="font-body text-body-sm text-dark-on-surface-variant hover:text-dark-on-surface" data-design-text-token="body-sm">Careers</Link>
        </div>

        <div className="footer-links col-span-3 md:flex flex-col gap-gutter-sm hidden">
          <h3 className="font-headline text-title-md text-dark-on-surface" data-design-text-token="title-md">Services</h3>
          <Link href="#services" className="font-body text-body-sm text-dark-on-surface-variant hover:text-dark-on-surface" data-design-text-token="body-sm">AI Development</Link>
          <Link href="#services" className="font-body text-body-sm text-dark-on-surface-variant hover:text-dark-on-surface" data-design-text-token="body-sm">Software Development</Link>
          <Link href="#services" className="font-body text-body-sm text-dark-on-surface-variant hover:text-dark-on-surface" data-design-text-token="body-sm">Web &amp; Mobile Apps</Link>
          <Link href="#services" className="font-body text-body-sm text-dark-on-surface-variant hover:text-dark-on-surface" data-design-text-token="body-sm">IT Consulting</Link>
          <Link href="#services" className="font-body text-body-sm text-dark-on-surface-variant hover:text-dark-on-surface" data-design-text-token="body-sm">Digital Transformation</Link>
        </div>

        <div className="col-span-3 flex flex-col gap-gutter-sm">
          <h3 className="footer-contact-title font-headline text-title-md text-dark-on-surface hidden md:block" data-design-text-token="title-md">Contact</h3>
          <p className="font-body text-body-sm text-dark-on-surface-variant" data-design-text-token="body-sm">hello@zengssoftware.com</p>
          <p className="font-body text-body-sm text-dark-on-surface-variant" data-design-text-token="body-sm">+1 (555) 010-2400 </p>
          <p className="font-body text-body-sm text-dark-on-surface-variant" data-design-text-token="body-sm">Enterprise Tech Park, Suite 400 </p>
        </div>
      </div>

      <div className="border-t border-dark-outline">
        <div className="max-w-7xl mx-auto px-10 py-6 flex items-center justify-between">
          <span className="font-body text-body-sm text-dark-on-surface-variant" data-design-text-token="body-sm">© 2026 ZenGs Software Solution. All rights reserved.</span>
          <span className="font-mono text-mono-sm text-dark-on-surface-variant hidden md:block" data-design-text-token="mono-sm">INNOVATE • DEVELOP • GROW</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;