// Documents Page Specific JavaScript

// Tab functionality
function initializeTabs() {
    const docTabs = document.querySelectorAll('[data-doc-service]');
    docTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const service = tab.dataset.docService;
            switchDocumentService(service);
        });
    });
}

function switchDocumentService(service) {
    // Update active tab
    document.querySelectorAll('[data-doc-service]').forEach(tab => {
        tab.classList.remove('active');
    });
    document.querySelector(`[data-doc-service="${service}"]`).classList.add('active');
    
    // Show corresponding content
    document.querySelectorAll('.service-content').forEach(content => {
        content.classList.remove('active');
    });
    
    if (service === 'aadhar') {
        document.getElementById('aadhar-service').classList.add('active');
    } else if (service === 'pan') {
        document.getElementById('pan-service').classList.add('active');
    } else {
        document.getElementById('other-doc-service').classList.add('active');
    }
}

// Enhanced form validation
function initializeDocumentValidation() {
    // Aadhar number validation
    const aadharInput = document.getElementById('aadhar-number');
    if (aadharInput) {
        aadharInput.addEventListener('input', validateAadhar);
    }
    
    // PAN number validation
    const panInput = document.getElementById('existing-pan');
    if (panInput) {
        panInput.addEventListener('input', validatePAN);
    }
    
    // Mobile number validation
    const mobileInputs = document.querySelectorAll('input[type="tel"]');
    mobileInputs.forEach(input => {
        input.addEventListener('input', validateMobile);
    });
    
    // File size validation
    const fileInputs = document.querySelectorAll('input[type="file"]');
    fileInputs.forEach(input => {
        input.addEventListener('change', validateFileSize);
    });
}

function validateAadhar(e) {
    const value = e.target.value.replace(/\D/g, '');
    e.target.value = value;
    
    if (value.length === 12) {
        e.target.style.borderColor = '#28a745';
        showFieldMessage(e.target, 'Valid Aadhar number', 'success');
    } else if (value.length > 0) {
        e.target.style.borderColor = '#dc3545';
        showFieldMessage(e.target, 'Aadhar number must be 12 digits', 'error');
    } else {
        e.target.style.borderColor = '#e1e8ed';
        clearFieldMessage(e.target);
    }
}

function validateMobile(e) {
    const value = e.target.value.replace(/\D/g, '');
    e.target.value = value;
    
    if (value.length === 10) {
        e.target.style.borderColor = '#28a745';
        showFieldMessage(e.target, 'Valid mobile number', 'success');
    } else if (value.length > 0) {
        e.target.style.borderColor = '#dc3545';
        showFieldMessage(e.target, 'Mobile number must be 10 digits', 'error');
    } else {
        e.target.style.borderColor = '#e1e8ed';
        clearFieldMessage(e.target);
    }
}

function validatePAN(e) {
    const value = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '');
    e.target.value = value;
    
    const panPattern = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
    
    if (value.length === 10 && panPattern.test(value)) {
        e.target.style.borderColor = '#28a745';
        showFieldMessage(e.target, 'Valid PAN number', 'success');
    } else if (value.length > 0) {
        e.target.style.borderColor = '#dc3545';
        showFieldMessage(e.target, 'Invalid PAN format (e.g., ABCDE1234F)', 'error');
    } else {
        e.target.style.borderColor = '#e1e8ed';
        clearFieldMessage(e.target);
    }
}

function validateFileSize(e) {
    const file = e.target.files[0];
    const maxSize = 5 * 1024 * 1024; // 5MB
    
    if (file && file.size > maxSize) {
        e.target.style.borderColor = '#dc3545';
        showFieldMessage(e.target, 'File size must be less than 5MB', 'error');
        e.target.value = '';
    } else if (file) {
        e.target.style.borderColor = '#28a745';
        showFieldMessage(e.target, 'File uploaded successfully', 'success');
    }
}

function showFieldMessage(field, message, type) {
    clearFieldMessage(field);
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `field-message ${type}`;
    messageDiv.textContent = message;
    messageDiv.style.cssText = `
        font-size: 0.8rem;
        margin-top: 0.25rem;
        color: ${type === 'success' ? '#28a745' : '#dc3545'};
    `;
    
    field.parentNode.appendChild(messageDiv);
}

function clearFieldMessage(field) {
    const existingMessage = field.parentNode.querySelector('.field-message');
    if (existingMessage) {
        existingMessage.remove();
    }
}

// File upload handling
function initializeFileUploads() {
    const fileInputs = document.querySelectorAll('input[type="file"]');
    fileInputs.forEach(input => {
        input.addEventListener('change', handleFileUpload);
    });
}

function handleFileUpload(e) {
    const files = Array.from(e.target.files);
    const container = e.target.closest('.upload-item');
    
    // Clear previous file list
    const existingList = container.querySelector('.file-list');
    if (existingList) {
        existingList.remove();
    }
    
    if (files.length > 0) {
        const fileList = document.createElement('div');
        fileList.className = 'file-list';
        fileList.style.cssText = 'margin-top: 0.5rem; font-size: 0.8rem;';
        
        files.forEach(file => {
            const fileItem = document.createElement('div');
            fileItem.style.cssText = 'display: flex; justify-content: space-between; align-items: center; padding: 0.25rem 0;';
            fileItem.innerHTML = `
                <span>${file.name}</span>
                <span style="color: #28a745;">✓</span>
            `;
            fileList.appendChild(fileItem);
        });
        
        container.appendChild(fileList);
    }
}

// Draft saving functionality
function initializeDraftSaving() {
    const draftButtons = document.querySelectorAll('[id$="-draft"]');
    draftButtons.forEach(button => {
        button.addEventListener('click', saveDraft);
    });
}

function saveDraft(e) {
    const form = e.target.closest('form');
    const formData = new FormData(form);
    const formObject = {};
    
    for (let [key, value] of formData.entries()) {
        formObject[key] = value;
    }
    
    // Save to localStorage
    const formId = form.className;
    localStorage.setItem(`draft_${formId}`, JSON.stringify(formObject));
    
    showMessage('Draft saved successfully!', 'success');
}

// Enhanced form submission
function handleDocumentFormSubmission(form, successMessage) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Validate required fields
        const requiredFields = form.querySelectorAll('[required]');
        let isValid = true;
        
        requiredFields.forEach(field => {
            if (!field.value.trim()) {
                field.style.borderColor = '#dc3545';
                isValid = false;
            } else {
                field.style.borderColor = '#28a745';
            }
        });
        
        if (!isValid) {
            showMessage('Please fill in all required fields', 'error');
            return;
        }
        
        // Add loading state
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Processing...';
        submitBtn.disabled = true;
        
        // Simulate form processing
        setTimeout(() => {
            // Generate tracking ID
            const trackingId = 'DOC' + Date.now().toString().slice(-8);
            
            // Show success message with tracking ID
            showMessage(`${successMessage} Your tracking ID is: ${trackingId}`, 'success');
            
            // Reset form
            form.reset();
            
            // Reset button
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
            
            // Clear any field messages
            form.querySelectorAll('.field-message').forEach(msg => msg.remove());
            
            // Reset field borders
            form.querySelectorAll('input, select, textarea').forEach(field => {
                field.style.borderColor = '#e1e8ed';
            });
        }, 3000);
    });
}

// Initialize documents page
document.addEventListener('DOMContentLoaded', () => {
    initializeTabs();
    initializeDocumentValidation();
    initializeFileUploads();
    initializeDraftSaving();
    
    // Aadhar form
    const aadharForm = document.querySelector('.aadhar-form');
    if (aadharForm) {
        handleDocumentFormSubmission(aadharForm, 'Aadhar update request submitted successfully!');
    }
    
    // PAN form
    const panForm = document.querySelector('.pan-form');
    if (panForm) {
        handleDocumentFormSubmission(panForm, 'PAN application submitted successfully!');
    }
    
    // Document form
    const documentForm = document.querySelector('.document-form');
    if (documentForm) {
        handleDocumentFormSubmission(documentForm, 'Document request submitted successfully!');
    }
});
