import React from 'react';
import { Link } from 'react-router-dom';
import {
  FaIndustry,
  FaCogs,
  FaShieldAlt,
  FaLeaf,
  FaTruck,
  FaWarehouse,
  FaTools,
  FaCheckCircle,
  FaArrowRight,
} from 'react-icons/fa';
import styles from './Infrastructure.module.css';

const Infrastructure = () => {
  const facilities = [
    {
      icon: FaIndustry,
      title: 'Manufacturing Plant',
      area: '50,000 sq ft',
      description: 'State-of-the-art production facility with modern machinery Biggest plant in Ludhianan',
      features: ['Latest weaving looms', 'Automated cutting systems', '24/7 operations'],
    },
    {
      icon: FaWarehouse,
      title: 'Warehousing Complex',
      area: '25,000 sq ft',
      description: 'Automatic inventory management system powered by AI',
      features: ['Raw material storage', 'Automatic inventory management', 'Packaging facility'],
    },
    {
      icon: FaTools,
      title: 'R&D Laboratory',
      area: '5,000 sq ft',
      description: 'Innovation center for product development and testing',
      features: ['Fabric testing lab', 'Design studio', 'Sample development'],
    },
  ];

  const equipment = [
    { name: 'Circular Knitting Machines', count: '50+', origin: 'Germany/Italy' },
    { name: 'Flat Knitting Machines', count: '25+', origin: 'Japan' },
    { name: 'Dyeing Machines', count: '15+', origin: 'Switzerland' },
    { name: 'Finishing Equipment', count: '30+', origin: 'Germany' },
    { name: 'Cutting Systems', count: '10+', origin: 'USA' },
    { name: 'Packaging Lines', count: '8+', origin: 'Italy' },
  ];

  const sustainability = [
    { icon: FaLeaf, title: 'Water Treatment', description: 'Zero liquid discharge system' },
    { icon: FaLeaf, title: 'Energy Efficiency', description: 'Solar power integration' },
    { icon: FaLeaf, title: 'Waste Management', description: '95% waste recycling program' },
    { icon: FaLeaf, title: 'Green Certification', description: 'LEED certified facilities' },
  ];

  return (
    <div className={styles.infrastructure}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.heroContent} data-aos="fade-up">
            <h1>World-Class Infrastructure</h1>
            <p>
              Modern facilities, advanced machinery, and sustainable practices
              driving manufacturing excellence and global competitiveness.
            </p>
          </div>
        </div>
      </section>

      {/* Facilities Overview */}
      <section className={`section ${styles.facilities}`}>
        <div className="container">
          <div className={styles.sectionHeader} data-aos="fade-up">
            <h2>Manufacturing Facilities</h2>
            <p>Comprehensive infrastructure supporting end-to-end production</p>
          </div>
          <div className={`grid grid-3 ${styles.facilitiesGrid}`}>
            {facilities.map((facility, index) => (
              <div
                key={index}
                className={styles.facilityCard}
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <facility.icon className={styles.facilityIcon} />
                <h3>{facility.title}</h3>
                <div className={styles.facilityArea}>{facility.area}</div>
                <p>{facility.description}</p>
                <ul className={styles.featureList}>
                  {facility.features.map((feature, idx) => (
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

      {/* Equipment */}
      <section className={`section ${styles.equipment}`}>
        <div className="container">
          <div className={styles.sectionHeader} data-aos="fade-up">
            <h2>Advanced Machinery & Equipment</h2>
            <p>Latest technology from leading global manufacturers</p>
          </div>
          <div className={styles.equipmentGrid}>
            {equipment.map((item, index) => (
              <div
                key={index}
                className={styles.equipmentCard}
                data-aos="fade-up"
                data-aos-delay={index * 50}
              >
                <div className={styles.equipmentCount}>{item.count}</div>
                <h4>{item.name}</h4>
                <p>Origin: {item.origin}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sustainability */}
      <section className={`section ${styles.sustainability}`}>
        <div className="container">
          <div className={styles.sectionHeader} data-aos="fade-up">
            <h2>Sustainable Manufacturing</h2>
            <p>Environmental responsibility at the core of our operations</p>
          </div>
          <div className={`grid grid-4 ${styles.sustainabilityGrid}`}>
            {sustainability.map((item, index) => (
              <div
                key={index}
                className={styles.sustainabilityCard}
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <item.icon className={styles.sustainabilityIcon} />
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={`section ${styles.cta}`}>
        <div className="container">
          <div className={styles.ctaContent} data-aos="zoom-in">
            <h2>Experience Our Infrastructure</h2>
            <p>
              Schedule a facility tour and see our world-class manufacturing
              capabilities firsthand.
            </p>
            <Link to="/contact" className="btn btn-primary">
              Schedule Visit
              <FaArrowRight className={styles.btnIcon} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Infrastructure;