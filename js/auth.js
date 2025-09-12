// Authentication JavaScript

// Firebase imports (for module usage)
// In a real implementation, you would import these from Firebase SDK
// For now, we'll use the Firebase web SDK loaded via CDN

// Initialize Firebase (this will be loaded via CDN in the HTML)
let auth, db;

// Initialize Firebase when the page loads
document.addEventListener('DOMContentLoaded', function() {
    // Check if Firebase is loaded
    if (typeof firebase !== 'undefined') {
        initializeFirebase();
    } else {
        // Load Firebase SDK dynamically
        loadFirebaseSDK();
    }
    
    initializeAuth();
});

function loadFirebaseSDK() {
    const script = document.createElement('script');
    script.src = 'https://www.gstatic.com/firebasejs/9.22.0/firebase-app.js';
    script.onload = function() {
        const authScript = document.createElement('script');
        authScript.src = 'https://www.gstatic.com/firebasejs/9.22.0/firebase-auth.js';
        authScript.onload = function() {
            const firestoreScript = document.createElement('script');
            firestoreScript.src = 'https://www.gstatic.com/firebasejs/9.22.0/firebase-firestore.js';
            firestoreScript.onload = initializeFirebase;
            document.head.appendChild(firestoreScript);
        };
        document.head.appendChild(authScript);
    };
    document.head.appendChild(script);
}

function initializeFirebase() {
    const firebaseConfig = {
        apiKey: "AIzaSyAR5IFA9R4hhy78XGmDzUWeBJ2_lDhKdIo",
        authDomain: "acehackathon-b64f8.firebaseapp.com",
        projectId: "acehackathon-b64f8",
        storageBucket: "acehackathon-b64f8.firebasestorage.app",
        messagingSenderId: "162890840986",
        appId: "1:162890840986:web:dd3a5d480e74b40e7b5823",
        measurementId: "G-6CYPZYR40Z"
    };

    // Initialize Firebase
    firebase.initializeApp(firebaseConfig);
    auth = firebase.auth();
    db = firebase.firestore();
    
    console.log('Firebase initialized successfully');
}

function initializeAuth() {
    // Check if user is already logged in
    if (auth) {
        auth.onAuthStateChanged((user) => {
            if (user && window.location.pathname.includes('login.html')) {
                // User is logged in and on login page, redirect to home
                window.location.href = 'index.html';
            }
        });
    }

    // Initialize form handlers
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');
    
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    if (signupForm) {
        signupForm.addEventListener('submit', handleSignup);
    }

    // Initialize password toggles
    initializePasswordToggles();
    
    // Initialize password strength checker
    initializePasswordStrength();
    
    // Initialize form validation
    initializeFormValidation();
}

function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    if (!validateEmail(email)) {
        showError('Please enter a valid email address');
        return;
    }
    
    if (password.length < 6) {
        showError('Password must be at least 6 characters long');
        return;
    }
    
    showLoading(true);
    
    if (auth) {
        auth.signInWithEmailAndPassword(email, password)
            .then((userCredential) => {
                // Login successful
                console.log('User logged in:', userCredential.user);
                showLoading(false);
                window.location.href = 'index.html';
            })
            .catch((error) => {
                // Login failed
                console.error('Login error:', error);
                showLoading(false);
                showError(getErrorMessage(error.code));
            });
    } else {
        showLoading(false);
        showError('Authentication service not available. Please try again later.');
    }
}

function handleSignup(e) {
    e.preventDefault();
    
    const firstName = document.getElementById('firstName').value;
    const lastName = document.getElementById('lastName').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const phone = document.getElementById('phone').value;
    const address = document.getElementById('address').value;
    const aadhar = document.getElementById('aadhar').value;
    
    // Validation
    if (!validateEmail(email)) {
        showError('Please enter a valid email address');
        return;
    }
    
    if (password.length < 6) {
        showError('Password must be at least 6 characters long');
        return;
    }
    
    if (password !== confirmPassword) {
        showError('Passwords do not match');
        return;
    }
    
    if (aadhar && !validateAadhar(aadhar)) {
        showError('Please enter a valid 12-digit Aadhar number');
        return;
    }
    
    showLoading(true);
    
    if (auth) {
        auth.createUserWithEmailAndPassword(email, password)
            .then((userCredential) => {
                // Update user profile
                return userCredential.user.updateProfile({
                    displayName: `${firstName} ${lastName}`
                }).then(() => {
                    // Save additional user data to Firestore
                    return db.collection('users').doc(userCredential.user.uid).set({
                        firstName: firstName,
                        lastName: lastName,
                        email: email,
                        phone: phone,
                        address: address,
                        aadhar: aadhar,
                        createdAt: firebase.firestore.FieldValue.serverTimestamp(),
                        lastLogin: firebase.firestore.FieldValue.serverTimestamp()
                    });
                });
            })
            .then(() => {
                // Signup successful
                console.log('User created successfully');
                showLoading(false);
                showSuccess();
            })
            .catch((error) => {
                // Signup failed
                console.error('Signup error:', error);
                showLoading(false);
                showError(getErrorMessage(error.code));
            });
    } else {
        showLoading(false);
        showError('Authentication service not available. Please try again later.');
    }
}

function initializePasswordToggles() {
    const toggleButtons = document.querySelectorAll('.password-toggle');
    
    toggleButtons.forEach(button => {
        button.addEventListener('click', function() {
            const input = this.parentElement.querySelector('input');
            const icon = this.querySelector('i');
            
            if (input.type === 'password') {
                input.type = 'text';
                icon.classList.remove('fa-eye');
                icon.classList.add('fa-eye-slash');
            } else {
                input.type = 'password';
                icon.classList.remove('fa-eye-slash');
                icon.classList.add('fa-eye');
            }
        });
    });
}

function initializePasswordStrength() {
    const passwordInput = document.getElementById('password');
    const strengthFill = document.getElementById('strengthFill');
    const strengthText = document.getElementById('strengthText');
    
    if (passwordInput && strengthFill && strengthText) {
        passwordInput.addEventListener('input', function() {
            const password = this.value;
            const strength = calculatePasswordStrength(password);
            
            // Update strength bar
            strengthFill.className = 'strength-fill ' + strength.level;
            strengthText.textContent = strength.text;
        });
    }
}

function calculatePasswordStrength(password) {
    let score = 0;
    let feedback = [];
    
    if (password.length >= 8) score++;
    else feedback.push('at least 8 characters');
    
    if (/[a-z]/.test(password)) score++;
    else feedback.push('lowercase letters');
    
    if (/[A-Z]/.test(password)) score++;
    else feedback.push('uppercase letters');
    
    if (/[0-9]/.test(password)) score++;
    else feedback.push('numbers');
    
    if (/[^A-Za-z0-9]/.test(password)) score++;
    else feedback.push('special characters');
    
    if (score < 2) {
        return { level: 'weak', text: 'Weak password' };
    } else if (score < 4) {
        return { level: 'fair', text: 'Fair password' };
    } else if (score < 5) {
        return { level: 'good', text: 'Good password' };
    } else {
        return { level: 'strong', text: 'Strong password' };
    }
}

function initializeFormValidation() {
    const inputs = document.querySelectorAll('input[required], textarea[required]');
    
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });
        
        input.addEventListener('input', function() {
            clearFieldError(this);
        });
    });
}

function validateField(field) {
    const value = field.value.trim();
    const fieldName = field.name || field.id;
    
    if (!value) {
        showFieldError(field, `${getFieldLabel(fieldName)} is required`);
        return false;
    }
    
    if (field.type === 'email' && !validateEmail(value)) {
        showFieldError(field, 'Please enter a valid email address');
        return false;
    }
    
    if (field.type === 'tel' && !validatePhone(value)) {
        showFieldError(field, 'Please enter a valid phone number');
        return false;
    }
    
    if (fieldName === 'aadhar' && value && !validateAadhar(value)) {
        showFieldError(field, 'Please enter a valid 12-digit Aadhar number');
        return false;
    }
    
    clearFieldError(field);
    return true;
}

function showFieldError(field, message) {
    clearFieldError(field);
    
    const errorDiv = document.createElement('div');
    errorDiv.className = 'field-error';
    errorDiv.textContent = message;
    errorDiv.style.color = '#dc3545';
    errorDiv.style.fontSize = '0.85rem';
    errorDiv.style.marginTop = '5px';
    
    field.parentElement.appendChild(errorDiv);
    field.style.borderColor = '#dc3545';
}

function clearFieldError(field) {
    const existingError = field.parentElement.querySelector('.field-error');
    if (existingError) {
        existingError.remove();
    }
    field.style.borderColor = '#e1e8ed';
}

function getFieldLabel(fieldName) {
    const labels = {
        firstName: 'First name',
        lastName: 'Last name',
        email: 'Email address',
        phone: 'Phone number',
        password: 'Password',
        confirmPassword: 'Confirm password',
        address: 'Address',
        aadhar: 'Aadhar number'
    };
    return labels[fieldName] || fieldName;
}

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePhone(phone) {
    const re = /^[\+]?[1-9][\d]{0,15}$/;
    return re.test(phone.replace(/\s/g, ''));
}

function validateAadhar(aadhar) {
    const re = /^[0-9]{12}$/;
    return re.test(aadhar);
}

function getErrorMessage(errorCode) {
    const errorMessages = {
        'auth/user-not-found': 'No account found with this email address',
        'auth/wrong-password': 'Incorrect password',
        'auth/email-already-in-use': 'An account with this email already exists',
        'auth/weak-password': 'Password is too weak',
        'auth/invalid-email': 'Invalid email address',
        'auth/too-many-requests': 'Too many failed attempts. Please try again later',
        'auth/network-request-failed': 'Network error. Please check your connection',
        'auth/user-disabled': 'This account has been disabled'
    };
    
    return errorMessages[errorCode] || 'An error occurred. Please try again';
}

function showLoading(show) {
    const modal = document.getElementById('loadingModal');
    if (modal) {
        modal.style.display = show ? 'flex' : 'none';
    }
}

function showError(message) {
    const modal = document.getElementById('errorModal');
    const messageElement = document.getElementById('errorMessage');
    
    if (modal && messageElement) {
        messageElement.textContent = message;
        modal.style.display = 'flex';
    }
}

function showSuccess() {
    const modal = document.getElementById('successModal');
    if (modal) {
        modal.style.display = 'flex';
    }
}

function closeErrorModal() {
    const modal = document.getElementById('errorModal');
    if (modal) {
        modal.style.display = 'none';
    }
}

function redirectToHome() {
    window.location.href = 'index.html';
}

// Social login handlers (placeholder)
function handleGoogleLogin() {
    // Implement Google OAuth
    console.log('Google login clicked');
}

function handleFacebookLogin() {
    // Implement Facebook OAuth
    console.log('Facebook login clicked');
}

// Add social login event listeners
document.addEventListener('DOMContentLoaded', function() {
    const googleBtn = document.querySelector('.google-btn');
    const facebookBtn = document.querySelector('.facebook-btn');
    
    if (googleBtn) {
        googleBtn.addEventListener('click', handleGoogleLogin);
    }
    
    if (facebookBtn) {
        facebookBtn.addEventListener('click', handleFacebookLogin);
    }
});
