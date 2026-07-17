(function() {
  'use strict';

  // Email validation regex (RFC 5322 simplified)
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Form elements
  const form = document.getElementById('contactForm');
  const nameInput = document.getElementById('nameInput');
  const emailInput = document.getElementById('emailInput');
  const messageInput = document.getElementById('messageInput');
  const successMessage = document.getElementById('successMessage');

  // Error elements
  const nameError = document.getElementById('nameError');
  const emailError = document.getElementById('emailError');
  const messageError = document.getElementById('messageError');

  // Validation functions
  function validateName(value) {
    if (!value.trim()) {
      return 'Please enter your name.';
    }
    return '';
  }

  function validateEmail(value) {
    if (!value.trim()) {
      return 'Please enter your email address.';
    }
    if (!emailRegex.test(value.trim())) {
      return 'Please enter a valid email address.';
    }
    return '';
  }

  function validateMessage(value) {
    if (!value.trim()) {
      return 'Please enter a message.';
    }
    return '';
  }

  // Display error for a field
  function setError(field, errorElement, errorMessage) {
    const formGroup = field.closest('.form-group');
    if (errorMessage) {
      formGroup.classList.add('has-error');
      errorElement.textContent = errorMessage;
    } else {
      formGroup.classList.remove('has-error');
      errorElement.textContent = '';
    }
  }

  // Clear all errors
  function clearAllErrors() {
    setError(nameInput, nameError, '');
    setError(emailInput, emailError, '');
    setError(messageInput, messageError, '');
  }

  // Validate all fields
  function validateForm() {
    const nameErr = validateName(nameInput.value);
    const emailErr = validateEmail(emailInput.value);
    const messageErr = validateMessage(messageInput.value);

    setError(nameInput, nameError, nameErr);
    setError(emailInput, emailError, emailErr);
    setError(messageInput, messageError, messageErr);

    return !nameErr && !emailErr && !messageErr;
  }

  // Show success message
  function showSuccessMessage() {
    successMessage.style.display = 'block';
    successMessage.setAttribute('aria-live', 'polite');
    
    // Hide after 5 seconds
    setTimeout(() => {
      successMessage.style.display = 'none';
    }, 5000);
  }

  // Clear form fields
  function clearForm() {
    nameInput.value = '';
    emailInput.value = '';
    messageInput.value = '';
  }

  // Form submit handler
  function handleSubmit(e) {
    e.preventDefault();
    clearAllErrors();

    if (validateForm()) {
      // Valid submission
      showSuccessMessage();
      clearForm();
      // Focus back to name field
      nameInput.focus();
    }
  }

  // Input change handlers - remove errors as user corrects them
  function handleInputChange(field, validator, errorElement) {
    const error = validator(field.value);
    if (!error) {
      // Remove error only if field is valid
      setError(field, errorElement, '');
    }
  }

  // Initialize form validation
  function initializeValidation() {
    // Submit handler
    form.addEventListener('submit', handleSubmit);

    // Real-time validation (only remove errors on correction)
    nameInput.addEventListener('change', () => {
      handleInputChange(nameInput, validateName, nameError);
    });

    emailInput.addEventListener('change', () => {
      handleInputChange(emailInput, validateEmail, emailError);
    });

    messageInput.addEventListener('change', () => {
      handleInputChange(messageInput, validateMessage, messageError);
    });
  }

  // Wait for DOM to be ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeValidation);
  } else {
    initializeValidation();
  }
})();
