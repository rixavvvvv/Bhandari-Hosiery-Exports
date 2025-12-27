import React from 'react';
import { Link } from 'react-router-dom';
import {
    FaArrowRight,
    FaGlobe,
    FaIndustry,
    FaUsers,
    FaChartLine,
    FaCertificate,
    FaShieldAlt,
    FaAward,
} from 'react-icons/fa';
import styles from './Home.module.css';

const Home = () => {
    const stats = [
        { icon: FaGlobe, value: '25+', label: 'Countries Served' },
        { icon: FaIndustry, value: '25+', label: 'Years Experience' },
        { icon: FaUsers, value: '500+', label: 'Team Members' },
        { icon: FaChartLine, value: '100CR+', label: 'Annual Revenue' },
    ];

    const features = [
        {
            icon: FaCertificate,
            title: 'ISO Certified 9001:2015',
            description: 'Quality management systems certified to international standards',
        },
        {
            icon: FaShieldAlt,
            title: 'Trusted Export Partner GOTS',
            description: 'Reliable supply chain management with global reach and GOTS certification',
        },
        {
            icon: FaAward,
            title: 'Premium Quality',
            description: 'State-of-the-art manufacturing with strict quality control',
        },
    ];

    return (
        <div className={styles.home}>
            {/* Hero Section */}
            <section className={styles.hero}>
                <div className="container">
                    <div className={styles.heroContent}>
                        <div className={styles.heroText} data-aos="fade-right">
                            <h1 className={styles.heroTitle}>
                                Leading Global
                                <span className={styles.accent}> Textile & Hosiery</span>
                                <br />
                                Export Excellence
                            </h1>
                            <p className={styles.heroDescription}>
                                Bhandari Hosiery Exports delivers premium quality textile and hosiery
                                products to global markets with uncompromising standards, innovative
                                solutions, and sustainable practices.
                            </p>
                            <div className={styles.heroActions}>
                                <Link to="/business" className="btn btn-primary">
                                    Explore Our Business
                                    <FaArrowRight className={styles.btnIcon} />
                                </Link>
                                <Link to="/contact" className="btn btn-outline">
                                    Get Quote
                                </Link>
                            </div>
                        </div>
                        <div className={styles.heroVisual} data-aos="fade-left">
                            <div className={styles.heroCard}>
                                <div className={styles.cardHeader}>
                                    <h3>Global Export Excellence</h3>
                                </div>
                                <div className={styles.cardContent}>
                                    <div className={styles.statGrid}>
                                        {stats.map((stat, index) => (
                                            <div key={index} className={styles.statItem}>
                                                <stat.icon className={styles.statIcon} />
                                                <span className={styles.statValue}>{stat.value}</span>
                                                <span className={styles.statLabel}>{stat.label}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className={styles.heroBackground}></div>
            </section>

            {/* Features Section */}
            <section className={`section ${styles.features}`}>
                <div className="container">
                    <div className={styles.sectionHeader} data-aos="fade-up">
                        <h2>Why Choose Bhandari Hosiery Exports</h2>
                        <p>
                            Trusted by global brands for our commitment to quality, innovation,
                            and sustainable manufacturing practices.
                        </p>
                    </div>
                    <div className={`grid grid-3 ${styles.featureGrid}`}>
                        {features.map((feature, index) => (
                            <div
                                key={index}
                                className={styles.featureCard}
                                data-aos="fade-up"
                                data-aos-delay={index * 100}
                            >
                                <feature.icon className={styles.featureIcon} />
                                <h3>{feature.title}</h3>
                                <p>{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Business Overview */}
            <section className={`section ${styles.businessOverview}`}>
                <div className="container">
                    <div className={styles.overviewContent}>
                        <div className={styles.overviewText} data-aos="fade-right">
                            <h2>Comprehensive Textile & Hosiery Solutions</h2>
                            <p>
                                From raw material sourcing to finished product delivery, we manage
                                the entire value chain with precision and excellence. Our
                                state-of-the-art facilities and experienced team ensure consistent
                                quality across all product lines.
                            </p>
                            <div className={styles.overviewFeatures}>
                                <div className={styles.overviewFeature}>
                                    <h4>Manufacturing Excellence</h4>
                                    <p>Advanced machinery and skilled workforce for superior quality</p>
                                </div>
                                <div className={styles.overviewFeature}>
                                    <h4>Global Supply Chain</h4>
                                    <p>Efficient logistics and timely delivery worldwide</p>
                                </div>
                                <div className={styles.overviewFeature}>
                                    <h4>Sustainable Practices</h4>
                                    <p>Eco-friendly processes and responsible manufacturing</p>
                                </div>
                            </div>
                            <Link to="/business" className="btn btn-secondary">
                                Learn More About Our Business
                            </Link>
                        </div>
                        <div className={styles.overviewVisual} data-aos="fade-left">
                            <div className={styles.overviewCard}>
                                <h3>Our Product Range</h3>
                                <ul className={styles.productList}>
                                    <li>Premium Cotton Textiles</li>
                                    <li>High-Quality Hosiery Products</li>
                                    <li>Technical Fabrics</li>
                                    <li>Custom Manufacturing</li>
                                    <li>Private Label Solutions</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Call to Action */}
            <section className={`section ${styles.cta}`}>
                <div className="container">
                    <div className={styles.ctaContent} data-aos="zoom-in">
                        <h2>Ready to Partner with Industry Leaders?</h2>
                        <p>
                            Join hundreds of satisfied global clients who trust Bhandari Hosiery
                            Exports for their textile and hosiery needs.
                        </p>
                        <div className={styles.ctaActions}>
                            <Link to="/contact" className="btn btn-primary btn-lg">
                                Start Your Partnership
                            </Link>
                            <Link to="/investors" className="btn btn-outline btn-lg">
                                Investment Opportunities
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;