import React from 'react';
import { FaHistory, FaEye, FaBullseye, FaUsers, FaAward, FaHandshake } from 'react-icons/fa';
import styles from './About.module.css';

const About = () => {
    const timeline = [
        { year: '2001', event: 'Company founded with vision to serve global textile markets' },
        { year: '2012', event: 'Expanded manufacturing capabilities and ISO certification' },
        { year: '2016', event: 'Entered hosiery manufacturing and established export partnerships' },
        { year: '2020', event: 'Achieved 15Cr+ annual revenue milestone' },
        { year: '2023', event: 'Expanded to 25+ countries with sustainable manufacturing' },
    ];

    const values = [
        {
            icon: FaAward,
            title: 'Excellence',
            description: 'Committed to delivering superior quality in every product and service',
        },
        {
            icon: FaHandshake,
            title: 'Integrity',
            description: 'Building lasting relationships through transparent and ethical practices',
        },
        {
            icon: FaUsers,
            title: 'Innovation',
            description: 'Continuously improving processes and embracing new technologies',
        },
    ];

    const leadership = [
        {
            name: 'Nitin Bhandari',
            position: 'Chairman',
            description: 'Leading the company with 25+ years of textile industry experience',
        },
        {
            name: 'XX Bhandari',
            position: 'Chief Operating Officer',
            description: 'Overseeing operations and quality assurance across all facilities',
        },
        {
            name: 'YY Sharma',
            position: 'Head of Exports',
            description: 'Managing international partnerships and global market expansion',
        },
    ];

    return (
        <div className={styles.about}>
            {/* Hero Section */}
            <section className={styles.hero}>
                <div className="container">
                    <div className={styles.heroContent} data-aos="fade-up">
                        <h1>About Bhandari Hosiery Exports</h1>
                        <p>
                            Building bridges between Indian manufacturing excellence and global markets
                            through quality, innovation, and sustainable business practices.
                        </p>
                    </div>
                </div>
            </section>

            {/* Company Story */}
            <section className={`section ${styles.story}`}>
                <div className="container">
                    <div className={styles.storyContent}>
                        <div className={styles.storyText} data-aos="fade-right">
                            <div className={styles.iconHeader}>
                                <FaHistory className={styles.sectionIcon} />
                                <h2>Our Story</h2>
                            </div>
                            <p>
                                Founded in 2001 with a vision to bridge the gap between Indian manufacturing
                                excellence and global market demands, Bhandari Hosiery Exports has grown
                                from a small textile operation to a leading export house serving 25+ countries.
                            </p>
                            <p>
                                Our journey began with a simple belief: that Indian craftsmanship and
                                modern manufacturing techniques could create world-class products that
                                meet the highest international standards. Today, we stand as a testament
                                to that vision.
                            </p>
                            <p>
                                With state-of-the-art facilities, a skilled workforce of 500+ professionals,
                                and an unwavering commitment to quality, we continue to push the boundaries
                                of what's possible in textile and hosiery manufacturing.
                            </p>
                        </div>
                        <div className={styles.timeline} data-aos="fade-left">
                            <h3>Our Journey</h3>
                            {timeline.map((item, index) => (
                                <div key={index} className={styles.timelineItem}>
                                    <div className={styles.timelineYear}>{item.year}</div>
                                    <div className={styles.timelineEvent}>{item.event}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className={`section ${styles.missionVision}`}>
                <div className="container">
                    <div className={styles.mvContent}>
                        <div className={styles.mvCard} data-aos="fade-up">
                            <FaEye className={styles.mvIcon} />
                            <h3>Our Vision</h3>
                            <p>
                                To be the most trusted global partner for premium textile and hosiery
                                products, setting new standards for quality, sustainability, and
                                customer satisfaction in the international market.
                            </p>
                        </div>
                        <div className={styles.mvCard} data-aos="fade-up" data-aos-delay="200">
                            <FaBullseye className={styles.mvIcon} />
                            <h3>Our Mission</h3>
                            <p>
                                To deliver exceptional textile and hosiery solutions through innovative
                                manufacturing processes, sustainable practices, and unwavering commitment
                                to quality while fostering long-term partnerships with our global clients.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Values */}
            <section className={`section ${styles.values}`}>
                <div className="container">
                    <div className={styles.sectionHeader} data-aos="fade-up">
                        <h2>Our Core Values</h2>
                        <p>The principles that guide every decision and drive our success</p>
                    </div>
                    <div className={`grid grid-3 ${styles.valuesGrid}`}>
                        {values.map((value, index) => (
                            <div
                                key={index}
                                className={styles.valueCard}
                                data-aos="fade-up"
                                data-aos-delay={index * 100}
                            >
                                <value.icon className={styles.valueIcon} />
                                <h3>{value.title}</h3>
                                <p>{value.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Leadership */}
            <section className={`section ${styles.leadership}`}>
                <div className="container">
                    <div className={styles.sectionHeader} data-aos="fade-up">
                        <h2>Leadership Team</h2>
                        <p>Experienced professionals driving our vision forward</p>
                    </div>
                    <div className={`grid grid-3 ${styles.leadershipGrid}`}>
                        {leadership.map((leader, index) => (
                            <div
                                key={index}
                                className={styles.leaderCard}
                                data-aos="fade-up"
                                data-aos-delay={index * 100}
                            >
                                <div className={styles.leaderAvatar}>
                                    <FaUsers />
                                </div>
                                <h3>{leader.name}</h3>
                                <h4>{leader.position}</h4>
                                <p>{leader.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Company Stats */}
            <section className={`section ${styles.stats}`}>
                <div className="container">
                    <div className={styles.statsContent} data-aos="zoom-in">
                        <h2>Bhandari Hosiery Exports by Numbers</h2>
                        <div className={styles.statsGrid}>
                            <div className={styles.statCard}>
                                <span className={styles.statNumber}>25+</span>
                                <span className={styles.statLabel}>Years of Excellence</span>
                            </div>
                            <div className={styles.statCard}>
                                <span className={styles.statNumber}>25+</span>
                                <span className={styles.statLabel}>Countries Served</span>
                            </div>
                            <div className={styles.statCard}>
                                <span className={styles.statNumber}>500+</span>
                                <span className={styles.statLabel}>Team Members</span>
                            </div>
                            <div className={styles.statCard}>
                                <span className={styles.statNumber}>100Cr+</span>
                                <span className={styles.statLabel}>Annual Revenue</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;