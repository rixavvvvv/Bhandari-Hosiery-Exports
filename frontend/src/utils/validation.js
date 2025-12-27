// Form validation utilities

export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePhone = (phone) => {
  // Basic international phone number validation
  const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
  return phoneRegex.test(phone.replace(/[\s\-\(\)]/g, ''));
};

export const validateRequired = (value) => {
  return value && value.toString().trim().length > 0;
};

export const validateMinLength = (value, minLength) => {
  return value && value.toString().trim().length >= minLength;
};

export const validateMaxLength = (value, maxLength) => {
  return !value || value.toString().trim().length <= maxLength;
};

// Contact form validation schema
export const contactFormValidation = {
  name: (value) => {
    const errors = [];
    if (!validateRequired(value)) {
      errors.push('Name is required');
    }
    if (!validateMinLength(value, 2)) {
      errors.push('Name must be at least 2 characters');
    }
    if (!validateMaxLength(value, 100)) {
      errors.push('Name cannot exceed 100 characters');
    }
    return errors;
  },
  
  email: (value) => {
    const errors = [];
    if (!validateRequired(value)) {
      errors.push('Email is required');
    }
    if (!validateEmail(value)) {
      errors.push('Please enter a valid email address');
    }
    return errors;
  },
  
  company: (value) => {
    const errors = [];
    if (value && !validateMaxLength(value, 200)) {
      errors.push('Company name cannot exceed 200 characters');
    }
    return errors;
  },
  
  phone: (value) => {
    const errors = [];
    if (value && !validatePhone(value)) {
      errors.push('Please enter a valid phone number');
    }
    return errors;
  },
  
  subject: (value) => {
    const errors = [];
    if (!validateRequired(value)) {
      errors.push('Subject is required');
    }
    if (!validateMinLength(value, 5)) {
      errors.push('Subject must be at least 5 characters');
    }
    if (!validateMaxLength(value, 200)) {
      errors.push('Subject cannot exceed 200 characters');
    }
    return errors;
  },
  
  message: (value) => {
    const errors = [];
    if (!validateRequired(value)) {
      errors.push('Message is required');
    }
    if (!validateMinLength(value, 10)) {
      errors.push('Message must be at least 10 characters');
    }
    if (!validateMaxLength(value, 2000)) {
      errors.push('Message cannot exceed 2000 characters');
    }
    return errors;
  },
  
  inquiryType: (value) => {
    const validTypes = ['general', 'export', 'manufacturing', 'investment', 'supplier', 'career'];
    const errors = [];
    if (!validateRequired(value)) {
      errors.push('Inquiry type is required');
    }
    if (!validTypes.includes(value)) {
      errors.push('Please select a valid inquiry type');
    }
    return errors;
  }
};

// Validate entire form
export const validateContactForm = (formData) => {
  const errors = {};
  let isValid = true;

  Object.keys(contactFormValidation).forEach(field => {
    const fieldErrors = contactFormValidation[field](formData[field]);
    if (fieldErrors.length > 0) {
      errors[field] = fieldErrors;
      isValid = false;
    }
  });

  return { isValid, errors };
};

// Format validation errors for display
export const formatValidationErrors = (errors) => {
  const formatted = {};
  Object.keys(errors).forEach(field => {
    formatted[field] = errors[field].join(', ');
  });
  return formatted;
};