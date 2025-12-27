import React from 'react';
import { Link } from 'react-router-dom';
import {
    FaGlobe,
    FaMapMarkerAlt,
    FaPhone,
    FaEnvelope,
    FaLinkedin,
    FaTwitter,
    FaFacebook,
    FaInstagram,
    FaArrowRight,
} from 'react-icons/fa';
import styles from './Footer.module.css';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const quickLinks = [
        { path: '/', label: 'Home' },
        { path: '/about', label: 'About Us' },
        { path: '/business', label: 'Business' },
        { path: '/infrastructure', label: 'Infrastructure' },
        { path: '/investors', label: 'Investors' },
        { path: '/contact', label: 'Contact' },
    ];

    const businessLinks = [
        { path: '/business#textiles', label: 'Textile Manufacturing' },
        { path: '/business#hosiery', label: 'Hosiery Products' },
        { path: '/business#quality', label: 'Quality Assurance' },
        { path: '/business#export', label: 'Export Services' },
    ];

    const socialLinks = [
        { icon: FaLinkedin, href: '#', label: 'LinkedIn' },
        { icon: FaTwitter, href: '#', label: 'Twitter' },
        { icon: FaFacebook, href: '#', label: 'Facebook' },
        { icon: FaInstagram, href: '#', label: 'Instagram' },
    ];

    return (
        <footer className={styles.footer}>
            <div className="container">
                <div className={styles.footerContent}>
                    {/* Company Info */}
                    <div className={styles.footerSection}>
                        <Link to="/" className={styles.footerLogo}>
                            <FaGlobe className={styles.logoIcon} />
                            <div className={styles.logoText}>
                                <span className={styles.companyName}>Bhandari Hosiery</span>
                                <span className={styles.companyTagline}>Exports</span>
                            </div>
                        </Link>
                        <p className={styles.companyDescription}>
                            Leading textile and hosiery export company committed to delivering
                            premium quality products to global markets with excellence and
                            sustainability.
                        </p>
                        <div className={styles.socialLinks}>
                            {socialLinks.map((social, index) => (
                                <a
                                    key={index}
                                    //href={social.href}
                                    className={styles.socialLink}
                                    aria-label={social.label}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <social.icon />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className={styles.footerSection}>
                        <h3 className={styles.sectionTitle}>Quick Links</h3>
                        <ul className={styles.linkList}>
                            {quickLinks.map((link) => (
                                <li key={link.path}>
                                    <Link to={link.path} className={styles.footerLink}>
                                        <FaArrowRight className={styles.linkIcon} />
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Business Links */}
                    <div className={styles.footerSection}>
                        <h3 className={styles.sectionTitle}>Our Business</h3>
                        <ul className={styles.linkList}>
                            {businessLinks.map((link, index) => (
                                <li key={index}>
                                    <Link to={link.path} className={styles.footerLink}>
                                        <FaArrowRight className={styles.linkIcon} />
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className={styles.footerSection}>
                        <h3 className={styles.sectionTitle}>Contact Info</h3>
                        <div className={styles.contactInfo}>
                            <div className={styles.contactItem}>
                                <FaMapMarkerAlt className={styles.contactIcon} />
                                <div>
                                    <p>Ludhiana </p>
                                    <p>Ludhiana</p>
                                    <p>Punjab, India</p>
                                </div>
                            </div>
                            <div className={styles.contactItem}>
                                <FaPhone className={styles.contactIcon} />
                                <div>
                                    <p>+91 8872016419</p>
                                    <p>+91 8872016409</p>
                                </div>
                            </div>
                            <div className={styles.contactItem}>
                                <FaEnvelope className={styles.contactIcon} />
                                <div>
                                    <p>info@bhandariexport.com</p>
                                    
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer Bottom */}
                <div className={styles.footerBottom}>
                    <div className={styles.footerBottomContent}>
                        <p className={styles.copyright}>
                            © {currentYear} Bhandari Hosiery Exports. All rights reserved.
                        </p>
                        <div className={styles.legalLinks}>
                            <Link to="/privacy" className={styles.legalLink}>
                                Privacy Policy
                            </Link>
                            <Link to="/terms" className={styles.legalLink}>
                                Terms of Service
                            </Link>
                            <Link to="/cookie-policy" className={styles.legalLink}>
                                Cookie Policy
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;