import React from 'react';
import { Link } from 'react-router-dom';
import {
  FaChartLine,
  FaGlobeAmericas,
  FaIndustry,
  FaUsers,
  FaShieldAlt,
  FaLeaf,
  FaCogs,
  FaDownload,
  FaArrowRight,
  FaDollarSign,
  FaBuilding,
  FaAward,
  FaCertificate,
} from 'react-icons/fa';
import styles from './Investors.module.css';

const Investors = () => {
  const highlights = [
    { icon: FaChartLine, value: '100Cr+', label: 'Annual Revenue' },
    { icon: FaGlobeAmericas, value: '25+', label: 'Export Markets' },
    { icon: FaChartLine, value: '15%', label: 'YoY Growth' },
    { icon: FaUsers, value: '2000+', label: 'Employees' },
  ];

  const strengths = [
    {
      icon: FaGlobeAmericas,
      title: 'Global Market Presence',
      description: 'Established relationships with leading brands across 25+ countries with consistent export growth.',
    },
    {
      icon: FaCogs,
      title: 'Advanced Manufacturing',
      description: 'State-of-the-art production facilities with automated processes and quality control systems.',
    },
    {
      icon: FaLeaf,
      title: 'Sustainable Operations',
      description: 'Committed to environmental responsibility with sustainable practices throughout our operations.',
    },
    {
      icon: FaAward,
      title: 'Quality Certifications',
      description: 'ISO certified with international quality standards and compliance certifications.',
    },
  ];

  const opportunities = [
    {
      title: 'Capacity Expansion',
      description: 'Expand manufacturing capacity to meet growing international demand and secure larger contracts.',
      investment: '5 - 10Lac',
      returns: '18-22% IRR over 5 years',
    },
    {
      title: 'Technology Upgrade',
      description: 'Investment in Industry 4.0 technologies including automation, IoT, and AI-powered quality control.',
      investment: '3 - 5Lac',
      returns: '20-25% IRR over 4 years',
    },
    {
      title: 'Market Diversification',
      description: 'Entry into new geographical markets and expansion of product lines for premium segments.',
      investment: '2 - 4Lac',
      returns: '16-20% IRR over 3-5 years',
    },
  ];

  const reports = [
    { title: 'Annual Report 2023', type: 'PDF', size: '2.4 MB' },
    { title: 'Q4 2023 Financial Results', type: 'PDF', size: '1.8 MB' },
    { title: 'ESG Report 2023', type: 'PDF', size: '3.1 MB' },
    { title: 'Investor Presentation', type: 'PDF', size: '5.2 MB' },
    { title: 'Corporate Governance Report', type: 'PDF', size: '1.5 MB' },
    { title: 'Sustainability Report', type: 'PDF', size: '2.7 MB' },
  ];

  return (
    <div className={styles.investors}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.heroContent} data-aos="fade-up">
            <h1>Investor Relations</h1>
            <p>
              Partner with a leading textile export company driving growth
              through innovation, sustainability, and global market expansion.
            </p>
            <div className={styles.heroActions}>
              <Link to="/contact" className="btn btn-primary">
                Investor Inquiries
              </Link>
              <button className="btn btn-outline">
                Download Investor Deck
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Key Highlights */}
      <section className={`section ${styles.highlights}`}>
        <div className="container">
          <div className={styles.sectionHeader} data-aos="fade-up">
            <h2>Key Performance Highlights</h2>
            <p>Demonstrating consistent growth and strong financial performance</p>
          </div>
          <div className={`grid grid-4 ${styles.highlightsGrid}`}>
            {highlights.map((highlight, index) => (
              <div
                key={index}
                className={styles.highlightCard}
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <highlight.icon className={styles.highlightIcon} />
                <div className={styles.highlightValue}>{highlight.value}</div>
                <div className={styles.highlightLabel}>{highlight.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Investment Strengths */}
      <section className={`section ${styles.strengths}`}>
        <div className="container">
          <div className={styles.sectionHeader} data-aos="fade-up">
            <h2>Investment Strengths</h2>
            <p>Why Bhandari Hosiery Exports is an attractive investment opportunity</p>
          </div>
          <div className={`grid grid-2 ${styles.strengthsGrid}`}>
            {strengths.map((strength, index) => (
              <div
                key={index}
                className={styles.strengthCard}
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <strength.icon className={styles.strengthIcon} />
                <h3>{strength.title}</h3>
                <p>{strength.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Investment Opportunities */}
      <section className={`section ${styles.opportunities}`}>
        <div className="container">
          <div className={styles.sectionHeader} data-aos="fade-up">
            <h2>Investment Opportunities</h2>
            <p>Strategic initiatives offering attractive returns</p>
          </div>
          <div className={styles.opportunitiesGrid}>
            {opportunities.map((opportunity, index) => (
              <div
                key={index}
                className={styles.opportunityCard}
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <h3>{opportunity.title}</h3>
                <p>{opportunity.description}</p>
                <div className={styles.opportunityDetails}>
                  <div className={styles.investmentAmount}>
                    <strong>Investment:</strong> {opportunity.investment}
                  </div>
                  <div className={styles.expectedReturns}>
                    <strong>Expected Returns:</strong> {opportunity.returns}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reports & Downloads */}
      <section className={`section ${styles.reports}`}>
        <div className="container">
          <div className={styles.sectionHeader} data-aos="fade-up">
            <h2>Financial Reports & Documents</h2>
            <p>Access our latest financial information and corporate reports</p>
          </div>
          <div className={styles.reportsGrid}>
            {reports.map((report, index) => (
              <div
                key={index}
                className={styles.reportCard}
                data-aos="fade-up"
                data-aos-delay={index * 50}
              >
                <FaDownload className={styles.downloadIcon} />
                <div className={styles.reportInfo}>
                  <h4>{report.title}</h4>
                  <p>{report.type} • {report.size}</p>
                </div>
                <button className={styles.downloadBtn}>
                  Download
                </button>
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
              Explore investment opportunities and join our growth journey.
              Contact our investor relations team today.
            </p>
            <div className={styles.ctaActions}>
              <Link to="/contact" className="btn btn-primary">
                Contact Investors Team
                <FaArrowRight className={styles.btnIcon} />
              </Link>
              <a href="mailto:bhandariexport.com" className="btn btn-outline">
                bhandariexport.com
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Investors;