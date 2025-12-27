// API configuration and utilities

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Create API client with default configuration
export class ApiClient {
  constructor(baseURL = API_BASE_URL) {
    this.baseURL = baseURL;
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    if (config.body && typeof config.body !== 'string') {
      config.body = JSON.stringify(config.body);
    }

    try {
      const response = await fetch(url, config);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  get(endpoint, options = {}) {
    return this.request(endpoint, { method: 'GET', ...options });
  }

  post(endpoint, data, options = {}) {
    return this.request(endpoint, {
      method: 'POST',
      body: data,
      ...options,
    });
  }

  put(endpoint, data, options = {}) {
    return this.request(endpoint, {
      method: 'PUT',
      body: data,
      ...options,
    });
  }

  delete(endpoint, options = {}) {
    return this.request(endpoint, { method: 'DELETE', ...options });
  }
}

// Default API client instance
export const apiClient = new ApiClient();

// Contact API methods
export const contactApi = {
  submit: (formData) => apiClient.post('/contact', formData),
  getAll: (page = 1, limit = 10) => 
    apiClient.get(`/contact/all?page=${page}&limit=${limit}`),
  updateStatus: (id, status) => 
    apiClient.put(`/contact/${id}/status`, { status }),
};

// Newsletter API methods
export const newsletterApi = {
  subscribe: (email) => apiClient.post('/newsletter', { email }),
};

// Business inquiry API methods
export const inquiryApi = {
  submit: (type, data) => apiClient.post('/inquiries', { type, data }),
};

// Admin API methods
export const adminApi = {
  getDashboard: () => apiClient.get('/admin/dashboard'),
  getRecentContacts: (limit = 5) => 
    apiClient.get(`/admin/contacts/recent?limit=${limit}`),
};