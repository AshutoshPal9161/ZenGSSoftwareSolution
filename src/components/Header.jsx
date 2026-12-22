import React, { useState } from 'react'
import { Link, NavLink } from 'react-router';
import logo from '../assets/ZenGsLogo.png';

import "./Header.css";


function Header() {
  const [menu, setMenu] = useState(false);

  const links = [
    ["Home", "/"],
    ["About", "/about"],
    ["Services", "/services"],
    ["Products", "/products"],
    ["Portfolio", "/portfolio"],
    ["Industries", "/industries"],
    ["Careers", "/careers"],
    ["Contact", "/contact"]
  ];

  return (
    <header className="header">
      <div className="container navbar">
        <Link to="/" className="logo">
          <img src={logo} alt="Lala Infotech" />
        </Link>

        <button
          className="menu-button"
          type="button"
          aria-label={menu ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menu}
          aria-controls="primary-navigation"
          onClick={() => setMenu(!menu)}
        >
          {menu ? 'X' : '☰'}
        </button>


        <nav id="primary-navigation" className={menu ? "nav active" : "nav"}>
          {links.map(([name, path]) => (
            <NavLink
              key={path}
              to={path}
              onClick={() => setMenu(false)}
            >
              {name}
            </NavLink>
          ))}
          <Link
            to="/contact"
            className=" bg-light-primary text-light-on-primary p-2 border border-light-on-primary rounded-md"
            onClick={() => setMenu(false)}
          >
            Let's Talk
            <span className=" bg-light-primary px-1 font-normal ">
              ↗
            </span>
          </Link>
        </nav>
      </div>
    </header>
  );
}


export default Header;