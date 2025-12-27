import React from 'react';
import { Link } from 'react-router-dom';
import {
    FaIndustry,
    FaCog,
    FaShieldAlt,
    FaGlobeAmericas,
    FaTshirt,
    FaSocks,
    FaTshirt as FaFabric,
    FaTools,
    FaCheckCircle,
    FaArrowRight,
} from 'react-icons/fa';
import styles from './Business.module.css';

const Business = () => {
    const businessAreas = [
        {
            icon: FaTshirt,
            title: 'Textile Manufacturing',
            description: 'Premium cotton and synthetic textile production with advanced machinery',
            features: ['High-quality fabrics', 'Custom designs', 'Bulk production', 'Quick turnaround'],
        },
        {
            icon: FaSocks,
            title: 'Hosiery Products',
            description: 'Complete range of hosiery including socks, undergarments, and accessories',
            features: ['Premium materials', 'Comfort fit', 'Durability tested', 'Fashion-forward'],
        },
        {
            icon: FaFabric,
            title: 'Technical Fabrics',
            description: 'Specialized fabrics for industrial and technical applications',
            features: ['Performance materials', 'Custom specifications', 'Quality certified', 'Innovation-driven'],
        },
        {
            icon: FaTools,
            title: 'Custom Manufacturing',
            description: 'Tailored manufacturing solutions for specific client requirements',
            features: ['Design consultation', 'Prototype development', 'Volume production', 'Quality assurance'],
        },
    ];

    const capabilities = [
        {
            icon: FaIndustry,
            title: 'Manufacturing Excellence',
            stats: '50,000+ units/month',
            description: 'State-of-the-art production facilities with latest technology',
        },
        {
            icon: FaCog,
            title: 'Process Optimization',
            stats: '99.5% efficiency',
            description: 'Lean manufacturing processes for optimal resource utilization',
        },
        {
            icon: FaShieldAlt,
            title: 'Quality Assurance',
            stats: 'ISO 9001:2015',
            description: 'Rigorous quality control at every stage of production',
        },
        {
            icon: FaGlobeAmericas,
            title: 'Global Reach',
            stats: '25+ countries',
            description: 'Established export networks and logistics partnerships  GOTS certified',
        },
    ];

    const qualityStandards = [
        'ISO 9001:2015 Quality Management',
        'GOTS (Global Organic Textile Standard)',
        'amfori BSCI Membership for Social Compliance',
        'Sedex Membership for Ethical Trade',
    ];

    const markets = [
        { region: 'Asia Pacific', countries: ['Japan', 'South Korea', 'Singapore'] },
        { region: 'Middle East', countries: ['UAE', 'Saudi Arabia', 'Qatar', 'Turkey'] },
        { region: 'Africa', countries: ['South Africa', 'Egypt', 'Morocco', 'Nigeria'] },
    ];

    return (
        <div className={styles.business}>
            {/* Hero Section */}
            <section className={styles.hero}>
                <div className="container">
                    <div className={styles.heroContent} data-aos="fade-up">
                        <h1>Our Business & Capabilities</h1>
                        <p>
                            Comprehensive textile and hosiery solutions backed by advanced manufacturing,
                            stringent quality controls, and global export expertise.
                        </p>
                    </div>
                </div>
            </section>

            {/* Business Areas */}
            <section className={`section ${styles.businessAreas}`}>
                <div className="container">
                    <div className={styles.sectionHeader} data-aos="fade-up">
                        <h2>Core Business Areas</h2>
                        <p>Specialized expertise across multiple textile and hosiery segments</p>
                    </div>
                    <div className={`grid grid-2 ${styles.areasGrid}`}>
                        {businessAreas.map((area, index) => (
                            <div
                                key={index}
                                className={styles.areaCard}
                                data-aos="fade-up"
                                data-aos-delay={index * 100}
                            >
                                <area.icon className={styles.areaIcon} />
                                <h3>{area.title}</h3>
                                <p>{area.description}</p>
                                <ul className={styles.featureList}>
                                    {area.features.map((feature, idx) => (
                                        <li key={idx}>
                                            <FaCheckCircle className={styles.checkIcon} />
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Capabilities */}
            <section className={`section ${styles.capabilities}`}>
                <div className="container">
                    <div className={styles.sectionHeader} data-aos="fade-up">
                        <h2>Manufacturing Capabilities</h2>
                        <p>Advanced infrastructure and processes delivering exceptional results</p>
                    </div>
                    <div className={`grid grid-4 ${styles.capabilitiesGrid}`}>
                        {capabilities.map((capability, index) => (
                            <div
                                key={index}
                                className={styles.capabilityCard}
                                data-aos="fade-up"
                                data-aos-delay={index * 100}
                            >
                                <capability.icon className={styles.capabilityIcon} />
                                <div className={styles.capabilityStats}>{capability.stats}</div>
                                <h3>{capability.title}</h3>
                                <p>{capability.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Quality Standards */}
            <section className={`section ${styles.quality}`}>
                <div className="container">
                    <div className={styles.qualityContent}>
                        <div className={styles.qualityText} data-aos="fade-right">
                            <h2>Quality & Compliance</h2>
                            <p>
                                Our commitment to quality is unwavering. We adhere to the highest
                                international standards and continuously invest in quality assurance
                                processes to ensure every product meets or exceeds client expectations.
                            </p>
                            <p>
                                From raw material inspection to final packaging, our quality control
                                systems ensure consistency, reliability, and excellence in every shipment.
                            </p>
                            <Link to="/infrastructure" className="btn btn-primary">
                                View Our Infrastructure
                                <FaArrowRight className={styles.btnIcon} />
                            </Link>
                        </div>
                        <div className={styles.qualityStandards} data-aos="fade-left">
                            <h3>Certifications & Standards</h3>
                            <ul className={styles.standardsList}>
                                {qualityStandards.map((standard, index) => (
                                    <li key={index} className={styles.standardItem}>
                                        <FaCheckCircle className={styles.checkIcon} />
                                        {standard}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Global Markets */}
            <section className={`section ${styles.markets}`}>
                <div className="container">
                    <div className={styles.sectionHeader} data-aos="fade-up">
                        <h2>Global Market Presence</h2>
                        <p>Serving clients across 25+ countries with reliable supply chains</p>
                    </div>
                    <div className={`grid grid-3 ${styles.marketsGrid}`}>
                        {markets.map((market, index) => (
                            <div
                                key={index}
                                className={styles.marketCard}
                                data-aos="fade-up"
                                data-aos-delay={index * 100}
                            >
                                <h3>{market.region}</h3>
                                <ul className={styles.countriesList}>
                                    {market.countries.map((country, idx) => (
                                        <li key={idx}>{country}</li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Call to Action */}
            <section className={`section ${styles.cta}`}>
                <div className="container">
                    <div className={styles.ctaContent} data-aos="zoom-in">
                        <h2>Ready to Partner with Us?</h2>
                        <p>
                            Discover how our manufacturing expertise and global reach can
                            support your textile and hosiery requirements.
                        </p>
                        <div className={styles.ctaActions}>
                            <Link to="/contact" className="btn btn-primary">
                                Request Quote
                            </Link>
                            <Link to="/infrastructure" className="btn btn-outline">
                                View Facilities
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Business;