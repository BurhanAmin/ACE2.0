// DOM Elements
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('.section');
const serviceCards = document.querySelectorAll('.service-card');

// Navigation functionality
function showSection(sectionId) {
    // Hide all sections
    sections.forEach(section => {
        section.classList.remove('active');
    });
    
    // Show target section
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
    }
    
    // Update active nav link
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
        }
    });
}

// Event listeners for navigation
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const sectionId = link.getAttribute('href').substring(1);
        showSection(sectionId);
    });
});

// Service card click handlers
serviceCards.forEach(card => {
    card.addEventListener('click', () => {
        const sectionId = card.getAttribute('data-section');
        showSection(sectionId);
    });
});

// Form handling
function handleFormSubmission(form, successMessage) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Add loading state
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Processing...';
        submitBtn.disabled = true;
        
        // Simulate form processing
        setTimeout(() => {
            // Show success message
            showMessage(successMessage, 'success');
            
            // Reset form
            form.reset();
            
            // Reset button
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }, 2000);
    });
}

// Show success/error messages
function showMessage(message, type) {
    // Remove existing messages
    const existingMessages = document.querySelectorAll('.message');
    existingMessages.forEach(msg => msg.remove());
    
    // Create new message
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;
    messageDiv.textContent = message;
    
    // Insert at the top of the current section
    const activeSection = document.querySelector('.section.active');
    const container = activeSection.querySelector('.container');
    container.insertBefore(messageDiv, container.firstChild);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        messageDiv.remove();
    }, 5000);
}

// Initialize form handlers
document.addEventListener('DOMContentLoaded', () => {
    // Complaint form
    const complaintForm = document.querySelector('.complaint-form');
    if (complaintForm) {
        handleFormSubmission(complaintForm, 'Complaint submitted successfully! You will receive a confirmation email shortly.');
    }
    
    // Appointment form
    const appointmentForm = document.querySelector('.booking-form');
    if (appointmentForm) {
        handleFormSubmission(appointmentForm, 'Appointment booked successfully! You will receive a confirmation email with details.');
    }
    
    // Document request form
    const documentForm = document.querySelector('.document-form');
    if (documentForm) {
        handleFormSubmission(documentForm, 'Document request submitted successfully! You will be notified when your document is ready.');
    }
    
    // Payment form
    const paymentForm = document.querySelector('.payment-form');
    if (paymentForm) {
        handleFormSubmission(paymentForm, 'Payment processed successfully! You will receive a receipt via email.');
    }
});

// Payment method selection
const methodCards = document.querySelectorAll('.method-card');
methodCards.forEach(card => {
    card.addEventListener('click', () => {
        methodCards.forEach(c => c.classList.remove('active'));
        card.classList.add('active');
    });
});

// Calendar time slot selection
const timeSlots = document.querySelectorAll('.time-slot.available');
timeSlots.forEach(slot => {
    slot.addEventListener('click', () => {
        // Remove previous selection
        timeSlots.forEach(s => s.classList.remove('selected'));
        
        // Add selection to clicked slot
        slot.classList.add('selected');
        
        // Update the time input
        const timeInput = document.getElementById('appointment-time');
        if (timeInput) {
            timeInput.value = slot.textContent.trim();
        }
    });
});

// Document card selection
const documentCards = document.querySelectorAll('.document-card');
documentCards.forEach(card => {
    card.addEventListener('click', () => {
        // Remove previous selection
        documentCards.forEach(c => c.classList.remove('selected'));
        
        // Add selection to clicked card
        card.classList.add('selected');
        
        // Update the document type input
        const docTypeInput = document.getElementById('document-type');
        if (docTypeInput) {
            const docType = card.querySelector('h4').textContent.toLowerCase().replace(/\s+/g, '-');
            docTypeInput.value = docType;
        }
    });
});

// Input formatting
function formatCardNumber(input) {
    let value = input.value.replace(/\s/g, '').replace(/[^0-9]/gi, '');
    let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
    input.value = formattedValue;
}

function formatExpiryDate(input) {
    let value = input.value.replace(/\D/g, '');
    if (value.length >= 2) {
        value = value.substring(0, 2) + '/' + value.substring(2, 4);
    }
    input.value = value;
}

// Add input formatting to payment form
document.addEventListener('DOMContentLoaded', () => {
    const cardNumberInput = document.getElementById('card-number');
    const expiryDateInput = document.getElementById('expiry-date');
    
    if (cardNumberInput) {
        cardNumberInput.addEventListener('input', () => formatCardNumber(cardNumberInput));
    }
    
    if (expiryDateInput) {
        expiryDateInput.addEventListener('input', () => formatExpiryDate(expiryDateInput));
    }
});

// Smooth scrolling for navigation
function smoothScrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// Add smooth scrolling to nav links
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const sectionId = link.getAttribute('href').substring(1);
        showSection(sectionId);
        smoothScrollToSection(sectionId);
    });
});

// Add visual feedback for form validation
function addValidationFeedback() {
    const inputs = document.querySelectorAll('input[required], select[required], textarea[required]');
    
    inputs.forEach(input => {
        input.addEventListener('blur', () => {
            if (input.value.trim() === '') {
                input.style.borderColor = '#dc3545';
            } else {
                input.style.borderColor = '#28a745';
            }
        });
        
        input.addEventListener('input', () => {
            if (input.value.trim() !== '') {
                input.style.borderColor = '#28a745';
            }
        });
    });
}

// Initialize validation feedback
document.addEventListener('DOMContentLoaded', addValidationFeedback);

// Add loading animation for buttons
function addLoadingAnimation() {
    const buttons = document.querySelectorAll('.btn-primary');
    
    buttons.forEach(button => {
        button.addEventListener('click', function() {
            if (this.type === 'submit') {
                this.style.opacity = '0.7';
                this.style.cursor = 'not-allowed';
            }
        });
    });
}

// Initialize loading animations
document.addEventListener('DOMContentLoaded', addLoadingAnimation);

// Add hover effects for interactive elements
function addHoverEffects() {
    const interactiveElements = document.querySelectorAll('.service-card, .document-card, .method-card, .time-slot.available');
    
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });
        
        element.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
}

// Initialize hover effects
document.addEventListener('DOMContentLoaded', addHoverEffects);

// Add keyboard navigation support
function addKeyboardNavigation() {
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
            // Add focus styles for keyboard navigation
            const focusedElement = document.activeElement;
        if (focusedElement.classList.contains('nav-link')) {
            focusedElement.style.outline = '2px solid #ff8c00';
        }
        }
    });
}

// Initialize keyboard navigation
document.addEventListener('DOMContentLoaded', addKeyboardNavigation);

// Add responsive menu for mobile
function addMobileMenu() {
    const header = document.querySelector('.header');
    const nav = document.querySelector('.nav');
    
    // Create mobile menu button
    const menuButton = document.createElement('button');
    menuButton.className = 'mobile-menu-btn';
    menuButton.innerHTML = '<i class="fas fa-bars"></i>';
    menuButton.setAttribute('aria-label', 'Toggle mobile menu');
    menuButton.style.cssText = `
        display: none;
        background: none;
        border: none;
        color: white;
        font-size: 1.5rem;
        cursor: pointer;
        padding: 0.5rem;
        border-radius: 5px;
        transition: background-color 0.3s ease;
    `;
    
    // Add hover effect
    menuButton.addEventListener('mouseenter', () => {
        menuButton.style.backgroundColor = 'rgba(255,255,255,0.1)';
    });
    
    menuButton.addEventListener('mouseleave', () => {
        menuButton.style.backgroundColor = 'transparent';
    });
    
    header.querySelector('.container').appendChild(menuButton);
    
    // Toggle mobile menu
    menuButton.addEventListener('click', () => {
        nav.classList.toggle('mobile-open');
        const icon = menuButton.querySelector('i');
        if (nav.classList.contains('mobile-open')) {
            icon.className = 'fas fa-times';
        } else {
            icon.className = 'fas fa-bars';
        }
    });
    
    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('mobile-open');
            const icon = menuButton.querySelector('i');
            icon.className = 'fas fa-bars';
        });
    });
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!nav.contains(e.target) && !menuButton.contains(e.target)) {
            nav.classList.remove('mobile-open');
            const icon = menuButton.querySelector('i');
            icon.className = 'fas fa-bars';
        }
    });
    
    // Add mobile styles
    const style = document.createElement('style');
    style.textContent = `
        @media (max-width: 768px) {
            .mobile-menu-btn {
                display: block !important;
                order: 2;
            }
            
            .header .container {
                position: relative;
            }
            
            .nav {
                position: absolute;
                top: 100%;
                left: 0;
                right: 0;
                background: linear-gradient(135deg, #ff8c00 0%, #32cd32 100%);
                flex-direction: column;
                padding: 1rem;
                transform: translateY(-100%);
                opacity: 0;
                visibility: hidden;
                transition: all 0.3s ease;
                z-index: 1000;
                box-shadow: 0 5px 15px rgba(0,0,0,0.2);
                border-radius: 0 0 10px 10px;
            }
            
            .nav.mobile-open {
                transform: translateY(0);
                opacity: 1;
                visibility: visible;
            }
            
            .nav-link {
                padding: 1rem;
                border-bottom: 1px solid rgba(255,255,255,0.1);
                text-align: center;
                font-size: 1rem;
                font-weight: 500;
            }
            
            .nav-link:last-child {
                border-bottom: none;
            }
            
            .nav-link:hover {
                background-color: rgba(255,255,255,0.1);
                transform: none;
            }
        }
        
        @media (max-width: 480px) {
            .mobile-menu-btn {
                font-size: 1.3rem;
                padding: 0.4rem;
            }
            
            .nav {
                padding: 0.8rem;
            }
            
            .nav-link {
                padding: 0.8rem;
                font-size: 0.9rem;
            }
        }
    `;
    document.head.appendChild(style);
}

// Initialize mobile menu
document.addEventListener('DOMContentLoaded', addMobileMenu);

// News and Updates functionality
class NewsManager {
    constructor() {
        this.currentFilter = 'all';
        this.newsData = [];
        this.init();
    }

    init() {
        this.loadMockNewsData();
        this.setupEventListeners();
        this.displayNews();
    }

    loadMockNewsData() {
        // Mock data simulating real government news
        this.newsData = [
            {
                id: 1,
                source: 'india-gov',
                title: 'New Digital India Initiative for Document Verification',
                summary: 'The government has launched a new digital platform for seamless document verification across all departments. This will reduce processing time by 70% and eliminate the need for physical document submission.',
                date: '2024-01-15',
                tags: ['Digital India', 'Document Verification', 'E-Governance'],
                link: 'https://www.india.gov.in/news/new-digital-india-initiative'
            },
            {
                id: 2,
                source: 'mygov',
                title: 'Income Tax Filing Deadline Extended for FY 2023-24',
                summary: 'The Income Tax Department has extended the deadline for filing returns for the financial year 2023-24 to March 31, 2024. Late filing penalties have been reduced by 50% to encourage compliance.',
                date: '2024-01-12',
                tags: ['Income Tax', 'Deadline Extension', 'Tax Filing'],
                link: 'https://www.mygov.in/income-tax-deadline-extension'
            },
            {
                id: 3,
                source: 'pib',
                title: 'Aadhar Card Update Process Simplified',
                summary: 'UIDAI has introduced a simplified process for updating Aadhar card details. Citizens can now update their information online without visiting Aadhar centers, with biometric verification at home.',
                date: '2024-01-10',
                tags: ['Aadhar', 'UIDAI', 'Biometric Verification'],
                link: 'https://pib.gov.in/newsite/PrintRelease.aspx?relid=123456'
            },
            {
                id: 4,
                source: 'india-gov',
                title: 'New GST Portal Features for Small Businesses',
                summary: 'The GST portal has been updated with new features specifically designed for small businesses, including simplified return filing and automated tax calculations.',
                date: '2024-01-08',
                tags: ['GST', 'Small Business', 'Tax Portal'],
                link: 'https://www.india.gov.in/gst-portal-updates'
            },
            {
                id: 5,
                source: 'mygov',
                title: 'Digital Locker Integration with Government Services',
                summary: 'All government services will now be integrated with DigiLocker, allowing citizens to store and share documents digitally without physical copies.',
                date: '2024-01-05',
                tags: ['DigiLocker', 'Digital Storage', 'E-Services'],
                link: 'https://www.mygov.in/digilocker-integration'
            },
            {
                id: 6,
                source: 'pib',
                title: 'PAN Card Application Process Made Online-Only',
                summary: 'Starting February 1, 2024, all PAN card applications must be submitted online through the NSDL or UTIITSL portals. Physical applications will no longer be accepted.',
                date: '2024-01-03',
                tags: ['PAN Card', 'Online Application', 'NSDL'],
                link: 'https://pib.gov.in/newsite/PrintRelease.aspx?relid=123457'
            },
            {
                id: 7,
                source: 'india-gov',
                title: 'Passport Application Processing Time Reduced',
                summary: 'The Ministry of External Affairs has announced that passport processing time has been reduced from 30 days to 15 days for normal applications and 7 days for tatkal applications.',
                date: '2024-01-01',
                tags: ['Passport', 'MEA', 'Processing Time'],
                link: 'https://www.india.gov.in/passport-processing-update'
            },
            {
                id: 8,
                source: 'mygov',
                title: 'New Mobile App for Government Services',
                summary: 'A unified mobile application has been launched that provides access to all major government services including bill payments, document requests, and complaint filing.',
                date: '2023-12-28',
                tags: ['Mobile App', 'E-Services', 'Unified Platform'],
                link: 'https://www.mygov.in/unified-mobile-app'
            }
        ];
    }

    setupEventListeners() {
        // Filter buttons
        const filterButtons = document.querySelectorAll('.filter-btn');
        filterButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.setActiveFilter(e.target.dataset.source);
            });
        });

        // Refresh button
        const refreshBtn = document.getElementById('refresh-news');
        if (refreshBtn) {
            refreshBtn.addEventListener('click', () => {
                this.refreshNews();
            });
        }
    }

    setActiveFilter(source) {
        this.currentFilter = source;
        
        // Update active button
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-source="${source}"]`).classList.add('active');
        
        // Display filtered news
        this.displayNews();
    }

    displayNews() {
        const newsGrid = document.getElementById('news-grid');
        if (!newsGrid) return;

        const filteredNews = this.currentFilter === 'all' 
            ? this.newsData 
            : this.newsData.filter(news => news.source === this.currentFilter);

        newsGrid.innerHTML = '';

        if (filteredNews.length === 0) {
            newsGrid.innerHTML = '<p class="no-news">No news available for the selected source.</p>';
            return;
        }

        filteredNews.forEach(news => {
            const newsItem = this.createNewsItem(news);
            newsGrid.appendChild(newsItem);
        });
    }

    createNewsItem(news) {
        const newsItem = document.createElement('div');
        newsItem.className = 'news-item';
        
        const sourceName = this.getSourceName(news.source);
        const formattedDate = this.formatDate(news.date);
        
        newsItem.innerHTML = `
            <div class="news-item-header">
                <span class="news-source">${sourceName}</span>
                <span class="news-date">${formattedDate}</span>
            </div>
            <h4 class="news-title">${news.title}</h4>
            <p class="news-summary">${news.summary}</p>
            <div class="news-tags">
                ${news.tags.map(tag => `<span class="news-tag">${tag}</span>`).join('')}
            </div>
            <div class="news-actions">
                <a href="${news.link}" target="_blank" class="news-link">Read More</a>
                <button class="news-link" onclick="newsManager.shareNews(${news.id})">Share</button>
            </div>
        `;
        
        return newsItem;
    }

    getSourceName(source) {
        const sourceNames = {
            'india-gov': 'India.gov.in',
            'mygov': 'MyGov.in',
            'pib': 'PIB'
        };
        return sourceNames[source] || source;
    }

    formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-IN', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    }

    refreshNews() {
        const loadingSpinner = document.getElementById('loading-spinner');
        const newsGrid = document.getElementById('news-grid');
        
        // Show loading spinner
        if (loadingSpinner) loadingSpinner.style.display = 'block';
        if (newsGrid) newsGrid.style.display = 'none';
        
        // Simulate API call
        setTimeout(() => {
            // Add some new mock data
            this.addNewMockData();
            
            // Hide loading spinner
            if (loadingSpinner) loadingSpinner.style.display = 'none';
            if (newsGrid) newsGrid.style.display = 'grid';
            
            // Refresh display
            this.displayNews();
            
            // Show success message
            showMessage('News updated successfully!', 'success');
        }, 2000);
    }

    addNewMockData() {
        // Add a new news item to simulate fresh data
        const newNews = {
            id: this.newsData.length + 1,
            source: ['india-gov', 'mygov', 'pib'][Math.floor(Math.random() * 3)],
            title: 'Latest Government Update - ' + new Date().toLocaleDateString(),
            summary: 'This is a simulated news update to demonstrate the refresh functionality. In a real implementation, this would fetch actual data from government APIs.',
            date: new Date().toISOString().split('T')[0],
            tags: ['Update', 'Government', 'News'],
            link: '#'
        };
        
        this.newsData.unshift(newNews);
    }

    shareNews(newsId) {
        const news = this.newsData.find(n => n.id === newsId);
        if (news && navigator.share) {
            navigator.share({
                title: news.title,
                text: news.summary,
                url: news.link
            });
        } else {
            // Fallback for browsers that don't support Web Share API
            const shareText = `${news.title}\n\n${news.summary}\n\nRead more: ${news.link}`;
            navigator.clipboard.writeText(shareText).then(() => {
                showMessage('News link copied to clipboard!', 'success');
            });
        }
    }
}

// Initialize news manager
let newsManager;
document.addEventListener('DOMContentLoaded', () => {
    newsManager = new NewsManager();
    initializeEnhancedForms();
});

// Enhanced Form Functionality
function initializeEnhancedForms() {
    // Tab functionality for appointments and documents
    initializeTabs();
    
    // Enhanced form validation
    initializeFormValidation();
    
    // File upload handling
    initializeFileUploads();
    
    // Draft saving functionality
    initializeDraftSaving();
    
    // Tracking functionality
    initializeTracking();
}

// Tab functionality
function initializeTabs() {
    // Appointment service tabs
    const appointmentTabs = document.querySelectorAll('[data-service]');
    appointmentTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const service = tab.dataset.service;
            switchAppointmentService(service);
        });
    });
    
    // Document service tabs
    const docTabs = document.querySelectorAll('[data-doc-service]');
    docTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const service = tab.dataset.docService;
            switchDocumentService(service);
        });
    });
}

function switchAppointmentService(service) {
    // Update active tab
    document.querySelectorAll('[data-service]').forEach(tab => {
        tab.classList.remove('active');
    });
    document.querySelector(`[data-service="${service}"]`).classList.add('active');
    
    // Show corresponding content
    document.querySelectorAll('.service-content').forEach(content => {
        content.classList.remove('active');
    });
    
    if (service === 'passport') {
        document.getElementById('passport-service').classList.add('active');
    } else {
        document.getElementById('other-service').classList.add('active');
    }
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
function initializeFormValidation() {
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

// Load draft data
function loadDraft(formId) {
    const draftData = localStorage.getItem(`draft_${formId}`);
    if (draftData) {
        const formObject = JSON.parse(draftData);
        const form = document.querySelector(`.${formId}`);
        
        Object.keys(formObject).forEach(key => {
            const field = form.querySelector(`[name="${key}"]`);
            if (field) {
                field.value = formObject[key];
            }
        });
        
        showMessage('Draft loaded successfully!', 'success');
    }
}

// Tracking functionality
function initializeTracking() {
    const trackButton = document.getElementById('track-complaint');
    if (trackButton) {
        trackButton.addEventListener('click', trackComplaint);
    }
}

function trackComplaint() {
    const trackingId = document.getElementById('tracking-id').value;
    
    if (!trackingId) {
        showMessage('Please enter a tracking ID', 'error');
        return;
    }
    
    // Simulate tracking API call
    showMessage('Tracking complaint status...', 'success');
    
    setTimeout(() => {
        const statuses = ['Under Review', 'In Progress', 'Resolved', 'Closed'];
        const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
        
        showMessage(`Status: ${randomStatus}`, 'success');
    }, 2000);
}

// Enhanced form submission
function handleEnhancedFormSubmission(form, successMessage) {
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
            const trackingId = 'CPG' + Date.now().toString().slice(-8);
            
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

// Initialize enhanced form handlers
document.addEventListener('DOMContentLoaded', () => {
    // Complaint form
    const complaintForm = document.querySelector('.complaint-form');
    if (complaintForm) {
        handleEnhancedFormSubmission(complaintForm, 'Grievance submitted successfully!');
    }
    
    // Passport form
    const passportForm = document.querySelector('.passport-form');
    if (passportForm) {
        handleEnhancedFormSubmission(passportForm, 'Passport application submitted successfully!');
    }
    
    // Aadhar form
    const aadharForm = document.querySelector('.aadhar-form');
    if (aadharForm) {
        handleEnhancedFormSubmission(aadharForm, 'Aadhar update request submitted successfully!');
    }
    
    // PAN form
    const panForm = document.querySelector('.pan-form');
    if (panForm) {
        handleEnhancedFormSubmission(panForm, 'PAN application submitted successfully!');
    }
    
    // Other appointment form
    const otherAppointmentForm = document.querySelector('.other-appointment-form');
    if (otherAppointmentForm) {
        handleEnhancedFormSubmission(otherAppointmentForm, 'Appointment booked successfully!');
    }
    
    // Document form
    const documentForm = document.querySelector('.document-form');
    if (documentForm) {
        handleEnhancedFormSubmission(documentForm, 'Document request submitted successfully!');
    }
});
