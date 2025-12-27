import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import AdminContacts from './AdminContacts';
import styles from './Admin.module.css';

const Admin = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [recentContacts, setRecentContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  
  const { admin, logout, getAuthHeaders } = useAuth();

  useEffect(() => {
    fetchDashboardData();
    fetchRecentContacts();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const response = await fetch(`${process.env.REACT_APP_API_URL || 'http://localhost:5000'}/api/admin/dashboard`, {
        headers: getAuthHeaders()
      });
      const data = await response.json();
      
      if (data.success) {
        setDashboardData(data.data);
      } else {
        setError('Failed to fetch dashboard data');
      }
    } catch (err) {
      setError('Error connecting to server');
      console.error('Dashboard fetch error:', err);
    }
  };

  const fetchRecentContacts = async () => {
    try {
      const response = await fetch(`${process.env.REACT_APP_API_URL || 'http://localhost:5000'}/api/admin/contacts/recent?limit=10`, {
        headers: getAuthHeaders()
      });
      const data = await response.json();
      
      if (data.success) {
        setRecentContacts(data.data);
      }
      setLoading(false);
    } catch (err) {
      setError('Error fetching recent contacts');
      setLoading(false);
      console.error('Recent contacts fetch error:', err);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusBadge = (status) => {
    const statusColors = {
      new: '#e74c3c',
      'in-progress': '#f39c12',
      resolved: '#27ae60',
      closed: '#95a5a6'
    };
    
    return (
      <span 
        className={styles.statusBadge} 
        style={{ backgroundColor: statusColors[status] }}
      >
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  if (loading) {
    return (
      <div className={styles.adminContainer}>
        <div className={styles.loading}>Loading admin panel...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.adminContainer}>
        <div className={styles.error}>
          <h3>Error</h3>
          <p>{error}</p>
          <button onClick={() => window.location.reload()}>Retry</button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.adminContainer}>
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <h1>Admin Dashboard</h1>
          <p>Manage contacts and view business insights</p>
        </div>
        <div className={styles.headerRight}>
          <span className={styles.welcomeText}>Welcome, {admin?.username}</span>
          <button onClick={logout} className={styles.logoutBtn}>
            Logout
          </button>
        </div>
      </div>

      <div className={styles.tabNavigation}>
        <button 
          className={`${styles.tab} ${activeTab === 'dashboard' ? styles.active : ''}`}
          onClick={() => setActiveTab('dashboard')}
        >
          Dashboard
        </button>
        <button 
          className={`${styles.tab} ${activeTab === 'contacts' ? styles.active : ''}`}
          onClick={() => setActiveTab('contacts')}
        >
          Recent Contacts
        </button>
        <button 
          className={`${styles.tab} ${activeTab === 'manage' ? styles.active : ''}`}
          onClick={() => setActiveTab('manage')}
        >
          Manage Contacts
        </button>
      </div>

      {activeTab === 'dashboard' && dashboardData && (
        <div className={styles.dashboardContent}>
          {/* Summary Cards */}
          <div className={styles.summaryCards}>
            <div className={styles.card}>
              <h3>Total Contacts</h3>
              <p className={styles.cardNumber}>{dashboardData.summary.total}</p>
            </div>
            <div className={styles.card}>
              <h3>New Inquiries</h3>
              <p className={styles.cardNumber}>{dashboardData.summary.new}</p>
            </div>
            <div className={styles.card}>
              <h3>In Progress</h3>
              <p className={styles.cardNumber}>{dashboardData.summary.inProgress}</p>
            </div>
            <div className={styles.card}>
              <h3>Resolved</h3>
              <p className={styles.cardNumber}>{dashboardData.summary.resolved}</p>
            </div>
          </div>

          {/* Inquiry Types */}
          <div className={styles.section}>
            <h2>Inquiry Types</h2>
            <div className={styles.inquiryTypes}>
              {dashboardData.inquiryTypes.map((type, index) => (
                <div key={index} className={styles.inquiryType}>
                  <span className={styles.inquiryLabel}>
                    {type._id.charAt(0).toUpperCase() + type._id.slice(1)}
                  </span>
                  <span className={styles.inquiryCount}>{type.count}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Monthly Trends */}
          {dashboardData.monthlyTrends.length > 0 && (
            <div className={styles.section}>
              <h2>Monthly Trends</h2>
              <div className={styles.monthlyTrends}>
                {dashboardData.monthlyTrends.map((month, index) => (
                  <div key={index} className={styles.monthData}>
                    <span className={styles.monthLabel}>
                      {`${month._id.month}/${month._id.year}`}
                    </span>
                    <span className={styles.monthCount}>{month.count}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {activeTab === 'contacts' && (
        <div className={styles.contactsContent}>
          <div className={styles.section}>
            <h2>Recent Contacts</h2>
            {recentContacts.length > 0 ? (
              <div className={styles.contactsList}>
                {recentContacts.map((contact, index) => (
                  <div key={index} className={styles.contactCard}>
                    <div className={styles.contactHeader}>
                      <h4>{contact.name}</h4>
                      {getStatusBadge(contact.status)}
                    </div>
                    <div className={styles.contactDetails}>
                      <p><strong>Email:</strong> {contact.email}</p>
                      {contact.company && <p><strong>Company:</strong> {contact.company}</p>}
                      <p><strong>Subject:</strong> {contact.subject}</p>
                      <p><strong>Type:</strong> {contact.inquiryType}</p>
                      <p><strong>Submitted:</strong> {formatDate(contact.submittedAt)}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p>No recent contacts found.</p>
            )}
          </div>
        </div>
      )}

      {activeTab === 'manage' && (
        <AdminContacts />
      )}
    </div>
  );
};

export default Admin;