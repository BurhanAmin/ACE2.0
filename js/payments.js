// Payments Page Specific JavaScript

// Payment method selection
function initializePaymentMethods() {
    const methodCards = document.querySelectorAll('.method-card');
    methodCards.forEach(card => {
        card.addEventListener('click', () => {
            // Remove active class from all cards
            methodCards.forEach(c => c.classList.remove('active'));
            // Add active class to clicked card
            card.classList.add('active');
        });
    });
}

// Card number formatting
function formatCardNumber(input) {
    let value = input.value.replace(/\s/g, '').replace(/[^0-9]/gi, '');
    let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
    input.value = formattedValue;
}

// Expiry date formatting
function formatExpiryDate(input) {
    let value = input.value.replace(/\D/g, '');
    if (value.length >= 2) {
        value = value.substring(0, 2) + '/' + value.substring(2, 4);
    }
    input.value = value;
}

// CVV formatting
function formatCVV(input) {
    let value = input.value.replace(/\D/g, '');
    input.value = value.substring(0, 3);
}

// Form validation
function initializePaymentValidation() {
    const cardNumberInput = document.getElementById('card-number');
    const expiryDateInput = document.getElementById('expiry-date');
    const cvvInput = document.getElementById('cvv');
    
    if (cardNumberInput) {
        cardNumberInput.addEventListener('input', () => {
            formatCardNumber(cardNumberInput);
            validateCardNumber(cardNumberInput);
        });
    }
    
    if (expiryDateInput) {
        expiryDateInput.addEventListener('input', () => {
            formatExpiryDate(expiryDateInput);
            validateExpiryDate(expiryDateInput);
        });
    }
    
    if (cvvInput) {
        cvvInput.addEventListener('input', () => {
            formatCVV(cvvInput);
            validateCVV(cvvInput);
        });
    }
}

function validateCardNumber(input) {
    const value = input.value.replace(/\s/g, '');
    const cardPattern = /^[0-9]{16}$/;
    
    if (value.length === 16 && cardPattern.test(value)) {
        input.style.borderColor = '#28a745';
        showFieldMessage(input, 'Valid card number', 'success');
    } else if (value.length > 0) {
        input.style.borderColor = '#dc3545';
        showFieldMessage(input, 'Invalid card number', 'error');
    } else {
        input.style.borderColor = '#e1e8ed';
        clearFieldMessage(input);
    }
}

function validateExpiryDate(input) {
    const value = input.value;
    const expiryPattern = /^(0[1-9]|1[0-2])\/\d{2}$/;
    
    if (expiryPattern.test(value)) {
        const [month, year] = value.split('/');
        const currentDate = new Date();
        const currentYear = currentDate.getFullYear() % 100;
        const currentMonth = currentDate.getMonth() + 1;
        
        if (parseInt(year) > currentYear || (parseInt(year) === currentYear && parseInt(month) >= currentMonth)) {
            input.style.borderColor = '#28a745';
            showFieldMessage(input, 'Valid expiry date', 'success');
        } else {
            input.style.borderColor = '#dc3545';
            showFieldMessage(input, 'Card has expired', 'error');
        }
    } else if (value.length > 0) {
        input.style.borderColor = '#dc3545';
        showFieldMessage(input, 'Invalid format (MM/YY)', 'error');
    } else {
        input.style.borderColor = '#e1e8ed';
        clearFieldMessage(input);
    }
}

function validateCVV(input) {
    const value = input.value;
    const cvvPattern = /^[0-9]{3}$/;
    
    if (cvvPattern.test(value)) {
        input.style.borderColor = '#28a745';
        showFieldMessage(input, 'Valid CVV', 'success');
    } else if (value.length > 0) {
        input.style.borderColor = '#dc3545';
        showFieldMessage(input, 'CVV must be 3 digits', 'error');
    } else {
        input.style.borderColor = '#e1e8ed';
        clearFieldMessage(input);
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

// Payment form submission
function handlePaymentFormSubmission(form) {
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
        submitBtn.textContent = 'Processing Payment...';
        submitBtn.disabled = true;
        
        // Simulate payment processing
        setTimeout(() => {
            // Generate transaction ID
            const transactionId = 'TXN' + Date.now().toString().slice(-8);
            
            // Show success message with transaction ID
            showMessage(`Payment successful! Transaction ID: ${transactionId}`, 'success');
            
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

// Initialize payments page
document.addEventListener('DOMContentLoaded', () => {
    initializePaymentMethods();
    initializePaymentValidation();
    
    // Payment form
    const paymentForm = document.querySelector('.payment-form');
    if (paymentForm) {
        handlePaymentFormSubmission(paymentForm);
    }
});
