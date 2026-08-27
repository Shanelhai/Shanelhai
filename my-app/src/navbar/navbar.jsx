import React, { useEffect, useState } from "react";
import "./navbar.css";
import { NavLink } from "react-router-dom";
import { GiHamburgerMenu } from "react-icons/gi";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    useEffect(() => {
        const handleResize = () => {
            setIsOpen(false);
        };

        window.addEventListener("resize", handleResize);

        return () => {
            window.removeEventListener("resize", handleResize);
        };
    }, []);

    const navClass = ({ isActive }) =>
        isActive ? "nav-links active-link" : "nav-links";

    return (
        <header className="header">
            <nav className="navbar">

                <NavLink to="/" className="nav-logo">
                  SHANELHAI SAIFI
                </NavLink>

                <ul className={`nav-menu ${isOpen ? "active" : ""}`}>

                    <li className="nav-item">
                        <NavLink to="/" className={navClass}>
                            Home
                        </NavLink>
                    </li>

                    <li className="nav-item">
                        <NavLink to="/about" className={navClass}>
                            About
                        </NavLink>
                    </li>

                    <li className="nav-item">
                        <NavLink to="/project" className={navClass}>
                            Project
                        </NavLink>
                    </li>

                    <li className="nav-item">
                        <NavLink to="/contact" className={navClass}>
                            Contact
                        </NavLink>
                    </li>

                </ul>

                <div className="hamburger" onClick={toggleMenu}>
                    <GiHamburgerMenu className="ham-item" />
                </div>

            </nav>
        </header>
    );
};

export default Navbar;
