import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaBars, FaTimes, FaGlobe } from 'react-icons/fa';
import styles from './Header.module.css';

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navItems = [
        { path: '/', label: 'Home' },
        { path: '/about', label: 'About Us' },
        { path: '/business', label: 'Business' },
        { path: '/infrastructure', label: 'Infrastructure' },
        { path: '/investors', label: 'Investors' },
        { path: '/contact', label: 'Contact' },
    ];

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    return (
        <header className={`${styles.header} ${isScrolled ? styles.scrolled : ''}`}>
            <div className="container">
                <div className={styles.headerContent}>
                    {/* Logo */}
                    <Link to="/" className={styles.logo}>
                        <FaGlobe className={styles.logoIcon} />
                        <div className={styles.logoText}>
                            <span className={styles.companyName}>Bhandari Hosiery</span>
                            <span className={styles.companyTagline}>Exports</span>
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className={styles.nav}>
                        {navItems.map((item) => (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={`${styles.navLink} ${location.pathname === item.path ? styles.active : ''
                                    }`}
                            >
                                {item.label}
                            </Link>
                        ))}
                    </nav>

                    {/* CTA Button */}
                    <div className={styles.headerCta}>
                        <Link to="/contact" className="btn btn-primary">
                            Get Quote
                        </Link>
                    </div>

                    {/* Mobile Menu Toggle */}
                    <button
                        className={styles.menuToggle}
                        onClick={toggleMenu}
                        aria-label="Toggle menu"
                    >
                        {isMenuOpen ? <FaTimes /> : <FaBars />}
                    </button>
                </div>

                {/* Mobile Navigation */}
                <nav className={`${styles.mobileNav} ${isMenuOpen ? styles.open : ''}`}>
                    {navItems.map((item) => (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`${styles.mobileNavLink} ${location.pathname === item.path ? styles.active : ''
                                }`}
                            onClick={() => setIsMenuOpen(false)}
                        >
                            {item.label}
                        </Link>
                    ))}
                    <Link
                        to="/contact"
                        className={`btn btn-primary ${styles.mobileCta}`}
                        onClick={() => setIsMenuOpen(false)}
                    >
                        Get Quote
                    </Link>
                </nav>
            </div>
        </header>
    );
};

export default Header;