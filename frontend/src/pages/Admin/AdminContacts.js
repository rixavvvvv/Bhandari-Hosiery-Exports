import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import styles from './AdminContacts.module.css';

const AdminContacts = () => {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedContact, setSelectedContact] = useState(null);
  const [updating, setUpdating] = useState(null);
  
  const { getAuthHeaders } = useAuth();

  useEffect(() => {
    fetchAllContacts();
  }, []);

  const fetchAllContacts = async () => {
    try {
      const response = await fetch(`${process.env.REACT_APP_API_URL || 'http://localhost:5000'}/api/admin/contacts?limit=100`, {
        headers: getAuthHeaders()
      });
      const data = await response.json();
      
      if (data.success) {
        setContacts(data.data);
      } else {
        setError('Failed to fetch contacts');
      }
      setLoading(false);
    } catch (err) {
      setError('Error connecting to server');
      setLoading(false);
      console.error('Contacts fetch error:', err);
    }
  };

  const updateContactStatus = async (contactId, newStatus) => {
    setUpdating(contactId);
    try {
      const response = await fetch(
        `${process.env.REACT_APP_API_URL || 'http://localhost:5000'}/api/admin/contacts/${contactId}/status`,
        {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            ...getAuthHeaders()
          },
          body: JSON.stringify({ status: newStatus }),
        }
      );

      const data = await response.json();

      if (data.success) {
        // Update the local state
        setContacts(prevContacts => 
          prevContacts.map(contact => 
            contact._id === contactId 
              ? { ...contact, status: newStatus, updatedAt: new Date().toISOString() }
              : contact
          )
        );
        
        // Update selected contact if it's open
        if (selectedContact && selectedContact._id === contactId) {
          setSelectedContact(prev => ({ ...prev, status: newStatus }));
        }
      } else {
        setError('Failed to update contact status');
      }
    } catch (err) {
      setError('Error updating contact status');
      console.error('Status update error:', err);
    } finally {
      setUpdating(null);
    }
  };

  const filteredContacts = contacts.filter(contact => {
    const matchesFilter = filter === 'all' || contact.status === filter;
    const matchesSearch = contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         contact.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         contact.subject.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const getStatusColor = (status) => {
    const colors = {
      new: '#e74c3c',
      'in-progress': '#f39c12',
      resolved: '#27ae60',
      closed: '#95a5a6'
    };
    return colors[status] || '#95a5a6';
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

  const openContactDetails = (contact) => {
    setSelectedContact(contact);
  };

  const closeContactDetails = () => {
    setSelectedContact(null);
  };

  if (loading) {
    return <div className={styles.loading}>Loading contacts...</div>;
  }

  if (error) {
    return (
      <div className={styles.error}>
        <h3>Error</h3>
        <p>{error}</p>
        <button onClick={fetchAllContacts}>Retry</button>
      </div>
    );
  }

  return (
    <div className={styles.contactsManager}>
      <div className={styles.header}>
        <h2>Contact Management</h2>
        <p>Manage and track all customer inquiries</p>
      </div>

      <div className={styles.controls}>
        <div className={styles.searchBox}>
          <input
            type="text"
            placeholder="Search contacts..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div className={styles.filters}>
          <button 
            className={`${styles.filterBtn} ${filter === 'all' ? styles.active : ''}`}
            onClick={() => setFilter('all')}
          >
            All ({contacts.length})
          </button>
          <button 
            className={`${styles.filterBtn} ${filter === 'new' ? styles.active : ''}`}
            onClick={() => setFilter('new')}
          >
            New ({contacts.filter(c => c.status === 'new').length})
          </button>
          <button 
            className={`${styles.filterBtn} ${filter === 'in-progress' ? styles.active : ''}`}
            onClick={() => setFilter('in-progress')}
          >
            In Progress ({contacts.filter(c => c.status === 'in-progress').length})
          </button>
          <button 
            className={`${styles.filterBtn} ${filter === 'resolved' ? styles.active : ''}`}
            onClick={() => setFilter('resolved')}
          >
            Resolved ({contacts.filter(c => c.status === 'resolved').length})
          </button>
        </div>
      </div>

      <div className={styles.contactsGrid}>
        {filteredContacts.map((contact, index) => (
          <div key={index} className={styles.contactCard} onClick={() => openContactDetails(contact)}>
            <div className={styles.contactHeader}>
              <h4>{contact.name}</h4>
              <span 
                className={styles.statusBadge} 
                style={{ backgroundColor: getStatusColor(contact.status) }}
              >
                {contact.status}
              </span>
            </div>
            <div className={styles.contactInfo}>
              <p><strong>Email:</strong> {contact.email}</p>
              <p><strong>Subject:</strong> {contact.subject}</p>
              <p><strong>Type:</strong> {contact.inquiryType}</p>
              <p><strong>Date:</strong> {formatDate(contact.submittedAt)}</p>
            </div>
          </div>
        ))}
      </div>

      {filteredContacts.length === 0 && (
        <div className={styles.noResults}>
          <h3>No contacts found</h3>
          <p>Try adjusting your search or filter criteria</p>
        </div>
      )}

      {/* Contact Details Modal */}
      {selectedContact && (
        <div className={styles.modal} onClick={closeContactDetails}>
          <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <h3>Contact Details</h3>
              <button className={styles.closeBtn} onClick={closeContactDetails}>×</button>
            </div>
            <div className={styles.modalBody}>
              <div className={styles.contactDetail}>
                <h4>{selectedContact.name}</h4>
                <span 
                  className={styles.statusBadge} 
                  style={{ backgroundColor: getStatusColor(selectedContact.status) }}
                >
                  {selectedContact.status}
                </span>
              </div>
              <div className={styles.detailGrid}>
                <div className={styles.detailItem}>
                  <strong>Email:</strong>
                  <span>{selectedContact.email}</span>
                </div>
                {selectedContact.company && (
                  <div className={styles.detailItem}>
                    <strong>Company:</strong>
                    <span>{selectedContact.company}</span>
                  </div>
                )}
                {selectedContact.phone && (
                  <div className={styles.detailItem}>
                    <strong>Phone:</strong>
                    <span>{selectedContact.phone}</span>
                  </div>
                )}
                <div className={styles.detailItem}>
                  <strong>Subject:</strong>
                  <span>{selectedContact.subject}</span>
                </div>
                <div className={styles.detailItem}>
                  <strong>Inquiry Type:</strong>
                  <span>{selectedContact.inquiryType}</span>
                </div>
                <div className={styles.detailItem}>
                  <strong>Submitted:</strong>
                  <span>{formatDate(selectedContact.submittedAt)}</span>
                </div>
              </div>
              {selectedContact.message && (
                <div className={styles.messageSection}>
                  <strong>Message:</strong>
                  <p className={styles.message}>{selectedContact.message}</p>
                </div>
              )}
              <div className={styles.statusActions}>
                <strong>Update Status:</strong>
                <div className={styles.statusButtons}>
                  {['new', 'in-progress', 'resolved', 'closed'].map(status => (
                    <button
                      key={status}
                      className={`${styles.statusBtn} ${selectedContact.status === status ? styles.active : ''}`}
                      onClick={() => updateContactStatus(selectedContact._id, status)}
                      disabled={updating === selectedContact._id}
                    >
                      {updating === selectedContact._id ? 'Updating...' : status}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminContacts;