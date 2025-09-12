// Common JavaScript functionality shared across all pages

// DOM Elements
const navLinks = document.querySelectorAll('.nav-link');

// Navigation functionality - now works with separate HTML files
function updateActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    console.log('Current page:', currentPage);
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        const linkHref = link.getAttribute('href');
        console.log('Checking link:', linkHref);
        
        // Check if this link matches the current page
        if (linkHref === currentPage || 
            (currentPage === '' && linkHref === 'index.html') ||
            (currentPage === 'index.html' && linkHref === 'index.html')) {
            link.classList.add('active');
            console.log('Active link set:', linkHref);
        }
    });
}

// Add click tracking for navigation
function addNavigationTracking() {
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            const pageName = this.textContent.trim();
            console.log(`Navigating to: ${pageName}`);
            
            // Add visual feedback
            this.style.opacity = '0.7';
            setTimeout(() => {
                this.style.opacity = '1';
            }, 150);
        });
    });
}

// Initialize navigation on page load
document.addEventListener('DOMContentLoaded', () => {
    console.log('Common.js loaded, initializing navigation...');
    console.log('Found nav links:', navLinks.length);
    
    if (navLinks.length === 0) {
        console.warn('No navigation links found!');
        return;
    }
    
    updateActiveNavLink();
    addNavigationTracking();
    console.log('Navigation initialized successfully');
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

// Add input formatting to payment forms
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

// Smooth scrolling for internal links (if any)
function smoothScrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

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
    const interactiveElements = document.querySelectorAll('.btn, .nav-link');
    
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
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

// Mobile menu functionality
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
            // Only close menu if it's an internal link (starts with #)
            if (link.getAttribute('href').startsWith('#')) {
                nav.classList.remove('mobile-open');
                const icon = menuButton.querySelector('i');
                icon.className = 'fas fa-bars';
            }
            // For external links (separate HTML files), let them navigate normally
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

// Authentication functionality
let auth, currentUser = null;

// Initialize Firebase Auth
function initializeAuth() {
    // Check if Firebase is available
    if (typeof firebase !== 'undefined') {
        const firebaseConfig = {
            apiKey: "AIzaSyAR5IFA9R4hhy78XGmDzUWeBJ2_lDhKdIo",
            authDomain: "acehackathon-b64f8.firebaseapp.com",
            projectId: "acehackathon-b64f8",
            storageBucket: "acehackathon-b64f8.firebasestorage.app",
            messagingSenderId: "162890840986",
            appId: "1:162890840986:web:dd3a5d480e74b40e7b5823",
            measurementId: "G-6CYPZYR40Z"
        };

        if (!firebase.apps.length) {
            firebase.initializeApp(firebaseConfig);
        }
        auth = firebase.auth();
        
        // Listen for auth state changes
        auth.onAuthStateChanged((user) => {
            currentUser = user;
            updateAuthUI();
        });
    }
}

// Update authentication UI
function updateAuthUI() {
    const nav = document.querySelector('.nav');
    if (!nav) return;
    
    // Remove existing auth buttons
    const existingAuthBtn = nav.querySelector('.auth-btn');
    if (existingAuthBtn) {
        existingAuthBtn.remove();
    }
    
    if (currentUser) {
        // User is logged in - show logout button
        const logoutBtn = document.createElement('a');
        logoutBtn.href = '#';
        logoutBtn.className = 'nav-link auth-btn';
        logoutBtn.innerHTML = '<i class="fas fa-sign-out-alt"></i> Logout';
        logoutBtn.addEventListener('click', handleLogout);
        nav.appendChild(logoutBtn);
        
        // Add user info to header
        addUserInfo();
    } else {
        // User is not logged in - show login button
        const loginBtn = document.createElement('a');
        loginBtn.href = 'login.html';
        loginBtn.className = 'nav-link auth-btn';
        loginBtn.innerHTML = '<i class="fas fa-sign-in-alt"></i> Login';
        nav.appendChild(loginBtn);
        
        // Remove user info if exists
        removeUserInfo();
    }
}

// Add user information to header
function addUserInfo() {
    const header = document.querySelector('.header .container');
    if (!header || header.querySelector('.user-info')) return;
    
    const userInfo = document.createElement('div');
    userInfo.className = 'user-info';
    userInfo.innerHTML = `
        <div class="user-avatar">
            <i class="fas fa-user"></i>
        </div>
        <div class="user-details">
            <span class="user-name">${currentUser.displayName || 'User'}</span>
            <span class="user-email">${currentUser.email}</span>
        </div>
    `;
    
    // Add styles for user info
    const style = document.createElement('style');
    style.textContent = `
        .user-info {
            display: flex;
            align-items: center;
            gap: 10px;
            color: white;
            margin-right: 20px;
        }
        
        .user-avatar {
            width: 40px;
            height: 40px;
            background: rgba(255,255,255,0.2);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 1.2rem;
        }
        
        .user-details {
            display: flex;
            flex-direction: column;
        }
        
        .user-name {
            font-weight: 600;
            font-size: 0.9rem;
        }
        
        .user-email {
            font-size: 0.8rem;
            opacity: 0.8;
        }
        
        @media (max-width: 768px) {
            .user-info {
                display: none;
            }
        }
    `;
    document.head.appendChild(style);
    
    header.insertBefore(userInfo, header.querySelector('.nav'));
}

// Remove user information from header
function removeUserInfo() {
    const userInfo = document.querySelector('.user-info');
    if (userInfo) {
        userInfo.remove();
    }
}

// Handle logout
function handleLogout(e) {
    e.preventDefault();
    
    if (auth) {
        auth.signOut().then(() => {
            console.log('User logged out successfully');
            // Redirect to home page
            window.location.href = 'index.html';
        }).catch((error) => {
            console.error('Logout error:', error);
            showMessage('Error logging out. Please try again.', 'error');
        });
    }
}

// Check if user is authenticated
function isAuthenticated() {
    return currentUser !== null;
}

// Get current user
function getCurrentUser() {
    return currentUser;
}

// Initialize authentication when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Load Firebase SDK if not already loaded
    if (typeof firebase === 'undefined') {
        const script = document.createElement('script');
        script.src = 'https://www.gstatic.com/firebasejs/9.22.0/firebase-app.js';
        script.onload = function() {
            const authScript = document.createElement('script');
            authScript.src = 'https://www.gstatic.com/firebasejs/9.22.0/firebase-auth.js';
            authScript.onload = initializeAuth;
            document.head.appendChild(authScript);
        };
        document.head.appendChild(script);
    } else {
        initializeAuth();
    }
});