import React, { useState } from 'react';
import {
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
  FaClock,
  FaGlobeAmericas,
  FaBuilding,
  FaPaperPlane,
  FaUser,
  FaIndustry,
} from 'react-icons/fa';
import styles from './Contact.module.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    subject: '',
    message: '',
    inquiryType: 'general',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState({ type: '', message: '' });

  const offices = [
    {
      title: 'Head Office',
      location: 'Ludhiana, India',
      address: 'Ludhiana Punjab, India',
      phone: '+91 8872016419',
      email: 'bhandariexport.com',
      hours: 'Mon-Fri: 9:00 AM - 6:00 PM IST',
    },
    {
      title: 'Manufacturing Facility',
      location: 'Ludhiana , India',
      address: 'Ludhiana Punjab, India',
      phone: '+91 8872016419',
      email: 'bhandariexport.com',
      hours: 'Mon-Sat: 8:00 AM - 8:00 PM IST',
    },
    {
      title: 'Export Division',
      location: 'Ludhiana , India',
      address: 'Ludhiana Punjab, India',
      phone: '+91 8872016419',
      email: 'bhandariexport.com',
      hours: 'Mon-Fri: 9:00 AM - 7:00 PM IST',
    },
  ];

  const inquiryTypes = [
    { value: 'general', label: 'General Inquiry' },
    { value: 'export', label: 'Export Partnership' },
    { value: 'manufacturing', label: 'Manufacturing Services' },
    { value: 'investment', label: 'Investment Opportunity' },
    { value: 'supplier', label: 'Become a Supplier' },
    { value: 'career', label: 'Career Opportunities' },
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus({ type: '', message: '' });

    // Debug: Log the form data being sent
    console.log('Form data being sent:', formData);

    try {
      const response = await fetch(`${process.env.REACT_APP_API_URL || 'http://localhost:5000'}/api/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        setSubmitStatus({
          type: 'success',
          message: 'Thank you for your inquiry! We will get back to you within 24 hours.'
        });
        
        // Reset form
        setFormData({
          name: '',
          email: '',
          company: '',
          phone: '',
          subject: '',
          message: '',
          inquiryType: 'general',
        });
      } else {
        // Handle validation errors specifically
        if (data.errors && data.errors.length > 0) {
          const errorMessages = data.errors.map(err => err.msg).join(', ');
          setSubmitStatus({
            type: 'error',
            message: `Validation Error: ${errorMessages}`
          });
        } else {
          setSubmitStatus({
            type: 'error',
            message: data.message || 'There was an error submitting your inquiry. Please try again.'
          });
        }
      }
    } catch (error) {
      console.error('Form submission error:', error);
      setSubmitStatus({
        type: 'error',
        message: 'Network error. Please check your connection and try again.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={styles.contact}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.heroContent} data-aos="fade-up">
            <h1>Contact Us</h1>
            <p>
              Ready to partner with us? Get in touch with our team to discuss
              your textile and hosiery requirements.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className={`section ${styles.contactSection}`}>
        <div className="container">
          <div className={styles.contactContent}>
            {/* Contact Form */}
            <div className={styles.formContainer} data-aos="fade-right">
              <h2>Send us a Message</h2>
              
              {/* Status Message */}
              {submitStatus.message && (
                <div className={`${styles.statusMessage} ${styles[submitStatus.type]}`}>
                  {submitStatus.message}
                </div>
              )}

              <form className={styles.contactForm} onSubmit={handleSubmit}>
                <div className={styles.formRow}>
                  <div className={styles.formGroup}>
                    <label htmlFor="name">
                      <FaUser className={styles.inputIcon} />
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      placeholder="Your full name"
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label htmlFor="email">
                      <FaEnvelope className={styles.inputIcon} />
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      placeholder="your.email@company.com"
                    />
                  </div>
                </div>

                <div className={styles.formRow}>
                  <div className={styles.formGroup}>
                    <label htmlFor="company">
                      <FaBuilding className={styles.inputIcon} />
                      Company Name
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleInputChange}
                      placeholder="Your company name"
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label htmlFor="phone">
                      <FaPhone className={styles.inputIcon} />
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="Enter your phone number"
                    />
                  </div>
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="inquiryType">
                    <FaIndustry className={styles.inputIcon} />
                    Inquiry Type *
                  </label>
                  <select
                    id="inquiryType"
                    name="inquiryType"
                    value={formData.inquiryType}
                    onChange={handleInputChange}
                    required
                  >
                    {inquiryTypes.map(type => (
                      <option key={type.value} value={type.value}>
                        {type.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="subject">
                    Subject *
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                    placeholder="Brief subject of your inquiry"
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="message">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows="6"
                    placeholder="Please provide details about your requirements, quantity, specifications, etc."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className={`btn btn-primary ${styles.submitBtn}`}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <span className="loading"></span>
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <FaPaperPlane className={styles.btnIcon} />
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Quick Contact Info */}
            <div className={styles.quickContact} data-aos="fade-left">
              <h3>Get in Touch</h3>
              <p>
                Have a specific question or need immediate assistance?
                Contact us directly through any of these channels.
              </p>

              <div className={styles.contactMethods}>
                <div className={styles.contactMethod}>
                  <FaPhone className={styles.methodIcon} />
                  <div>
                    <strong>Call Us</strong>
                    <p>+91 22 1234 5678</p>
                    <p>Mon-Fri: 9:00 AM - 6:00 PM IST</p>
                  </div>
                </div>

                <div className={styles.contactMethod}>
                  <FaEnvelope className={styles.methodIcon} />
                  <div>
                    <strong>Email Us</strong>
                    <p>info@bhandarihosiery.com</p>
                    <p>Response within 24 hours</p>
                  </div>
                </div>

                <div className={styles.contactMethod}>
                  <FaGlobeAmericas className={styles.methodIcon} />
                  <div>
                    <strong>Export Inquiries</strong>
                    <p>exports@bhandarihosiery.com</p>
                    <p>International business only</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Office Locations */}
      <section className={`section ${styles.offices}`}>
        <div className="container">
          <div className={styles.sectionHeader} data-aos="fade-up">
            <h2>Our Offices</h2>
            <p>Visit us at any of our locations across India</p>
          </div>

          <div className={`grid grid-3 ${styles.officesGrid}`}>
            {offices.map((office, index) => (
              <div
                key={index}
                className={styles.officeCard}
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <h3>{office.title}</h3>
                <div className={styles.officeLocation}>{office.location}</div>

                <div className={styles.officeDetails}>
                  <div className={styles.officeDetail}>
                    <FaMapMarkerAlt className={styles.detailIcon} />
                    <p>{office.address}</p>
                  </div>

                  <div className={styles.officeDetail}>
                    <FaPhone className={styles.detailIcon} />
                    <p>{office.phone}</p>
                  </div>

                  <div className={styles.officeDetail}>
                    <FaEnvelope className={styles.detailIcon} />
                    <p>{office.email}</p>
                  </div>

                  <div className={styles.officeDetail}>
                    <FaClock className={styles.detailIcon} />
                    <p>{office.hours}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;