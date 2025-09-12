// Local Business Page JavaScript

// Load API configuration
const API_CONFIG = window.API_CONFIG || {
    GOOGLE_PLACES_API_KEY: 'YOUR_GOOGLE_PLACES_API_KEY'
};

// Mock business data (fallback when API is not available)
const MOCK_BUSINESSES = [
    {
        id: 1,
        name: "Green Valley Restaurant",
        category: "restaurant",
        address: "123 Main Street, Downtown",
        phone: "+1-555-0123",
        rating: 4.5,
        price: "$$",
        hours: "Mon-Sun: 11:00 AM - 10:00 PM",
        description: "Fresh, locally-sourced ingredients with a modern twist on traditional cuisine.",
        amenities: ["WiFi", "Parking", "Delivery", "Takeout"],
        coordinates: { lat: 40.7128, lng: -74.0060 }
    },
    {
        id: 2,
        name: "Tech Solutions Hub",
        category: "professional",
        address: "456 Tech Avenue, Business District",
        phone: "+1-555-0456",
        rating: 4.8,
        price: "$$$",
        hours: "Mon-Fri: 9:00 AM - 6:00 PM",
        description: "Complete IT solutions for small and medium businesses.",
        amenities: ["Consultation", "Remote Support", "On-site Service"],
        coordinates: { lat: 40.7589, lng: -73.9851 }
    },
    {
        id: 3,
        name: "Fitness First Gym",
        category: "healthcare",
        address: "789 Fitness Lane, Health Center",
        phone: "+1-555-0789",
        rating: 4.2,
        price: "$$",
        hours: "Mon-Sun: 5:00 AM - 11:00 PM",
        description: "State-of-the-art equipment and personalized training programs.",
        amenities: ["Personal Training", "Group Classes", "Locker Room", "Sauna"],
        coordinates: { lat: 40.7505, lng: -73.9934 }
    },
    {
        id: 4,
        name: "Bookworm's Paradise",
        category: "retail",
        address: "321 Library Street, Cultural Quarter",
        phone: "+1-555-0321",
        rating: 4.6,
        price: "$",
        hours: "Mon-Sat: 10:00 AM - 8:00 PM, Sun: 12:00 PM - 6:00 PM",
        description: "Independent bookstore with rare books and cozy reading nooks.",
        amenities: ["Coffee Shop", "Reading Area", "Events", "Online Ordering"],
        coordinates: { lat: 40.7614, lng: -73.9776 }
    },
    {
        id: 5,
        name: "AutoCare Plus",
        category: "automotive",
        address: "654 Mechanic Road, Industrial Area",
        phone: "+1-555-0654",
        rating: 4.3,
        price: "$$",
        hours: "Mon-Fri: 7:00 AM - 6:00 PM, Sat: 8:00 AM - 4:00 PM",
        description: "Full-service automotive repair and maintenance.",
        amenities: ["Oil Change", "Brake Service", "Engine Repair", "Tire Service"],
        coordinates: { lat: 40.6892, lng: -74.0445 }
    },
    {
        id: 6,
        name: "Beauty & Beyond Spa",
        category: "beauty",
        address: "987 Wellness Way, Spa District",
        phone: "+1-555-0987",
        rating: 4.7,
        price: "$$$",
        hours: "Tue-Sun: 9:00 AM - 8:00 PM",
        description: "Luxury spa services for complete relaxation and rejuvenation.",
        amenities: ["Massage", "Facial", "Manicure", "Pedicure", "Sauna"],
        coordinates: { lat: 40.7505, lng: -73.9934 }
    },
    {
        id: 7,
        name: "Learning Academy",
        category: "education",
        address: "147 Education Drive, School Zone",
        phone: "+1-555-0147",
        rating: 4.4,
        price: "$$",
        hours: "Mon-Fri: 8:00 AM - 5:00 PM",
        description: "Comprehensive tutoring and test preparation services.",
        amenities: ["Online Classes", "One-on-One Tutoring", "Test Prep", "Homework Help"],
        coordinates: { lat: 40.7282, lng: -73.7949 }
    },
    {
        id: 8,
        name: "Garden Center Plus",
        category: "home",
        address: "258 Plant Street, Garden District",
        phone: "+1-555-0258",
        rating: 4.1,
        price: "$$",
        hours: "Mon-Sun: 8:00 AM - 7:00 PM",
        description: "Everything you need for your garden and home improvement projects.",
        amenities: ["Plant Care", "Garden Design", "Delivery", "Expert Advice"],
        coordinates: { lat: 40.6892, lng: -74.0445 }
    }
];

// Current state
let currentBusinesses = [...MOCK_BUSINESSES];
let currentView = 'grid';
let currentPage = 1;
let businessesPerPage = 6;

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    initializeSearch();
    initializeFilters();
    initializeViewToggle();
    initializeCategoryCards();
    initializeModal();
    displayBusinesses();
    updateResultsCount();
});

// Initialize search functionality
function initializeSearch() {
    const searchInput = document.getElementById('business-search');
    const searchButton = document.getElementById('search-button');
    
    searchInput.addEventListener('input', debounce(performSearch, 300));
    searchButton.addEventListener('click', performSearch);
}

// Initialize filter functionality
function initializeFilters() {
    const applyFiltersBtn = document.getElementById('apply-filters');
    const clearFiltersBtn = document.getElementById('clear-filters');
    
    applyFiltersBtn.addEventListener('click', applyFilters);
    clearFiltersBtn.addEventListener('click', clearFilters);
}

// Initialize view toggle
function initializeViewToggle() {
    const viewButtons = document.querySelectorAll('.view-btn');
    
    viewButtons.forEach(button => {
        button.addEventListener('click', function() {
            const view = this.getAttribute('data-view');
            toggleView(view);
        });
    });
}

// Initialize category cards
function initializeCategoryCards() {
    const categoryCards = document.querySelectorAll('.category-card');
    
    categoryCards.forEach(card => {
        card.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            filterByCategory(category);
        });
    });
}

// Initialize modal
function initializeModal() {
    const modal = document.getElementById('business-modal');
    const closeModal = document.getElementById('close-modal');
    
    closeModal.addEventListener('click', function() {
        modal.style.display = 'none';
    });
    
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });
}

// Perform search
async function performSearch() {
    const searchTerm = document.getElementById('business-search').value.toLowerCase();
    
    if (searchTerm === '') {
        currentBusinesses = [...MOCK_BUSINESSES];
    } else {
        try {
            // Try to use Google Places API
            const results = await searchBusinessesAPI(searchTerm);
            currentBusinesses = results;
        } catch (error) {
            console.error('API search failed, using mock data:', error);
            // Fallback to mock data
            currentBusinesses = MOCK_BUSINESSES.filter(business => 
                business.name.toLowerCase().includes(searchTerm) ||
                business.description.toLowerCase().includes(searchTerm) ||
                business.category.toLowerCase().includes(searchTerm) ||
                business.amenities.some(amenity => amenity.toLowerCase().includes(searchTerm))
            );
        }
    }
    
    currentPage = 1;
    displayBusinesses();
    updateResultsCount();
}

// Apply filters
function applyFilters() {
    const category = document.getElementById('category-filter').value;
    const location = document.getElementById('location-filter').value.toLowerCase();
    const rating = document.getElementById('rating-filter').value;
    const price = document.getElementById('price-filter').value;
    
    let filteredBusinesses = [...MOCK_BUSINESSES];
    
    // Filter by category
    if (category) {
        filteredBusinesses = filteredBusinesses.filter(business => business.category === category);
    }
    
    // Filter by location
    if (location) {
        filteredBusinesses = filteredBusinesses.filter(business => 
            business.address.toLowerCase().includes(location)
        );
    }
    
    // Filter by rating
    if (rating) {
        const minRating = parseFloat(rating);
        filteredBusinesses = filteredBusinesses.filter(business => business.rating >= minRating);
    }
    
    // Filter by price
    if (price) {
        const priceLevel = parseInt(price);
        filteredBusinesses = filteredBusinesses.filter(business => {
            const businessPriceLevel = business.price.length;
            return businessPriceLevel === priceLevel;
        });
    }
    
    currentBusinesses = filteredBusinesses;
    currentPage = 1;
    displayBusinesses();
    updateResultsCount();
}

// Clear filters
function clearFilters() {
    document.getElementById('category-filter').value = '';
    document.getElementById('location-filter').value = '';
    document.getElementById('rating-filter').value = '';
    document.getElementById('price-filter').value = '';
    document.getElementById('business-search').value = '';
    
    currentBusinesses = [...MOCK_BUSINESSES];
    currentPage = 1;
    displayBusinesses();
    updateResultsCount();
}

// Filter by category
function filterByCategory(category) {
    document.getElementById('category-filter').value = category;
    applyFilters();
}

// Toggle view
function toggleView(view) {
    currentView = view;
    
    // Update button states
    document.querySelectorAll('.view-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`[data-view="${view}"]`).classList.add('active');
    
    // Update container class
    const container = document.getElementById('businesses-container');
    if (view === 'list') {
        container.classList.add('list-view');
    } else {
        container.classList.remove('list-view');
    }
    
    displayBusinesses();
}

// Display businesses
function displayBusinesses() {
    const container = document.getElementById('businesses-container');
    const startIndex = (currentPage - 1) * businessesPerPage;
    const endIndex = startIndex + businessesPerPage;
    const businessesToShow = currentBusinesses.slice(startIndex, endIndex);
    
    if (businessesToShow.length === 0) {
        container.innerHTML = `
            <div class="no-results">
                <i class="fas fa-search"></i>
                <h3>No businesses found</h3>
                <p>Try adjusting your search criteria or filters</p>
            </div>
        `;
        return;
    }
    
    const businessesHTML = businessesToShow.map(business => createBusinessCard(business)).join('');
    container.innerHTML = businessesHTML;
    
    // Add click handlers to business cards
    container.querySelectorAll('.business-card').forEach(card => {
        card.addEventListener('click', function() {
            const businessId = parseInt(this.getAttribute('data-id'));
            showBusinessDetails(businessId);
        });
    });
    
    // Add click handlers to action buttons
    container.querySelectorAll('.btn-call').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const businessId = parseInt(this.getAttribute('data-id'));
            callBusiness(businessId);
        });
    });
    
    container.querySelectorAll('.btn-directions').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const businessId = parseInt(this.getAttribute('data-id'));
            getDirections(businessId);
        });
    });
    
    updatePagination();
}

// Create business card
function createBusinessCard(business) {
    const stars = '★'.repeat(Math.floor(business.rating)) + '☆'.repeat(5 - Math.floor(business.rating));
    
    return `
        <div class="business-card ${currentView === 'list' ? 'list-view' : ''}" data-id="${business.id}">
            <div class="business-image">
                <i class="fas fa-${getCategoryIcon(business.category)}"></i>
            </div>
            <div class="business-info">
                <div class="business-header">
                    <h3 class="business-name">${business.name}</h3>
                    <div class="business-rating">
                        <i class="fas fa-star"></i>
                        <span>${business.rating}</span>
                    </div>
                </div>
                <div class="business-category">${getCategoryName(business.category)}</div>
                <div class="business-address">
                    <i class="fas fa-map-marker-alt"></i>
                    <span>${business.address}</span>
                </div>
                <div class="business-hours">
                    <i class="fas fa-clock"></i>
                    <span>${business.hours}</span>
                </div>
                <div class="business-price">${business.price}</div>
                <div class="business-actions">
                    <button class="btn-call" data-id="${business.id}">
                        <i class="fas fa-phone"></i> Call
                    </button>
                    <button class="btn-directions" data-id="${business.id}">
                        <i class="fas fa-directions"></i> Directions
                    </button>
                </div>
            </div>
        </div>
    `;
}

// Get category icon
function getCategoryIcon(category) {
    const icons = {
        restaurant: 'utensils',
        retail: 'shopping-bag',
        healthcare: 'heartbeat',
        education: 'graduation-cap',
        automotive: 'car',
        beauty: 'spa',
        home: 'home',
        professional: 'briefcase',
        entertainment: 'film',
        other: 'store'
    };
    return icons[category] || 'store';
}

// Get category name
function getCategoryName(category) {
    const names = {
        restaurant: 'Restaurant',
        retail: 'Retail Shop',
        healthcare: 'Healthcare',
        education: 'Education',
        automotive: 'Automotive',
        beauty: 'Beauty & Wellness',
        home: 'Home & Garden',
        professional: 'Professional Services',
        entertainment: 'Entertainment',
        other: 'Other'
    };
    return names[category] || 'Business';
}

// Show business details modal
function showBusinessDetails(businessId) {
    const business = MOCK_BUSINESSES.find(b => b.id === businessId);
    if (!business) return;
    
    const modal = document.getElementById('business-modal');
    const modalName = document.getElementById('modal-business-name');
    const modalDetails = document.getElementById('modal-business-details');
    
    modalName.textContent = business.name;
    
    modalDetails.innerHTML = `
        <div class="business-detail-section">
            <h4>About</h4>
            <p>${business.description}</p>
        </div>
        
        <div class="business-detail-section">
            <h4>Contact Information</h4>
            <p><strong>Address:</strong> ${business.address}</p>
            <p><strong>Phone:</strong> ${business.phone}</p>
            <p><strong>Hours:</strong> ${business.hours}</p>
        </div>
        
        <div class="business-detail-section">
            <h4>Rating & Price</h4>
            <p><strong>Rating:</strong> ${business.rating}/5 ⭐</p>
            <p><strong>Price Range:</strong> ${business.price}</p>
        </div>
        
        <div class="business-detail-section">
            <h4>Amenities & Services</h4>
            <div class="amenities-list">
                ${business.amenities.map(amenity => `<span class="amenity-tag">${amenity}</span>`).join('')}
            </div>
        </div>
        
        <div class="business-detail-actions">
            <button class="btn btn-primary" onclick="callBusiness(${business.id})">
                <i class="fas fa-phone"></i> Call Now
            </button>
            <button class="btn btn-outline" onclick="getDirections(${business.id})">
                <i class="fas fa-directions"></i> Get Directions
            </button>
        </div>
    `;
    
    modal.style.display = 'block';
}

// Call business
function callBusiness(businessId) {
    const business = MOCK_BUSINESSES.find(b => b.id === businessId);
    if (business) {
        window.open(`tel:${business.phone}`);
    }
}

// Get directions
function getDirections(businessId) {
    const business = MOCK_BUSINESSES.find(b => b.id === businessId);
    if (business) {
        const address = encodeURIComponent(business.address);
        window.open(`https://www.google.com/maps/search/?api=1&query=${address}`);
    }
}

// Update results count
function updateResultsCount() {
    const countElement = document.getElementById('results-count');
    const total = currentBusinesses.length;
    const start = (currentPage - 1) * businessesPerPage + 1;
    const end = Math.min(currentPage * businessesPerPage, total);
    
    if (total === 0) {
        countElement.textContent = 'No businesses found';
    } else {
        countElement.textContent = `Showing ${start}-${end} of ${total} businesses`;
    }
}

// Update pagination
function updatePagination() {
    const pagination = document.getElementById('pagination');
    const totalPages = Math.ceil(currentBusinesses.length / businessesPerPage);
    
    if (totalPages <= 1) {
        pagination.innerHTML = '';
        return;
    }
    
    let paginationHTML = '';
    
    // Previous button
    paginationHTML += `
        <button ${currentPage === 1 ? 'disabled' : ''} onclick="changePage(${currentPage - 1})">
            <i class="fas fa-chevron-left"></i> Previous
        </button>
    `;
    
    // Page numbers
    for (let i = 1; i <= totalPages; i++) {
        if (i === 1 || i === totalPages || (i >= currentPage - 2 && i <= currentPage + 2)) {
            paginationHTML += `
                <button class="${i === currentPage ? 'active' : ''}" onclick="changePage(${i})">
                    ${i}
                </button>
            `;
        } else if (i === currentPage - 3 || i === currentPage + 3) {
            paginationHTML += '<span>...</span>';
        }
    }
    
    // Next button
    paginationHTML += `
        <button ${currentPage === totalPages ? 'disabled' : ''} onclick="changePage(${currentPage + 1})">
            Next <i class="fas fa-chevron-right"></i>
        </button>
    `;
    
    pagination.innerHTML = paginationHTML;
}

// Change page
function changePage(page) {
    const totalPages = Math.ceil(currentBusinesses.length / businessesPerPage);
    if (page >= 1 && page <= totalPages) {
        currentPage = page;
        displayBusinesses();
        updateResultsCount();
        
        // Scroll to top of results
        document.querySelector('.business-results').scrollIntoView({ 
            behavior: 'smooth' 
        });
    }
}

// Google Places API functions
async function searchBusinessesAPI(query) {
    if (!window.apiHelper) {
        throw new Error('API helper not available');
    }
    
    const response = await window.apiHelper.searchPlaces(query);
    return formatBusinessResults(response.results || []);
}

async function getBusinessDetailsAPI(placeId) {
    if (!window.apiHelper) {
        throw new Error('API helper not available');
    }
    
    const response = await window.apiHelper.getPlaceDetails(placeId);
    return formatBusinessDetails(response.result);
}

function formatBusinessResults(places) {
    return places.map(place => ({
        id: place.place_id || Math.random(),
        name: place.name || 'Unknown Business',
        category: getCategoryFromTypes(place.types || []),
        address: place.formatted_address || 'Address not available',
        phone: place.formatted_phone_number || 'Phone not available',
        rating: place.rating || 0,
        price: getPriceLevel(place.price_level),
        hours: formatOpeningHours(place.opening_hours),
        description: place.editorial_summary?.overview || 'No description available',
        amenities: place.types || [],
        coordinates: place.geometry?.location ? {
            lat: place.geometry.location.lat,
            lng: place.geometry.location.lng
        } : null,
        photos: place.photos || [],
        website: place.website || null,
        reviews: place.reviews || []
    }));
}

function formatBusinessDetails(place) {
    return {
        id: place.place_id || Math.random(),
        name: place.name || 'Unknown Business',
        category: getCategoryFromTypes(place.types || []),
        address: place.formatted_address || 'Address not available',
        phone: place.formatted_phone_number || 'Phone not available',
        rating: place.rating || 0,
        price: getPriceLevel(place.price_level),
        hours: formatOpeningHours(place.opening_hours),
        description: place.editorial_summary?.overview || 'No description available',
        amenities: place.types || [],
        coordinates: place.geometry?.location ? {
            lat: place.geometry.location.lat,
            lng: place.geometry.location.lng
        } : null,
        photos: place.photos || [],
        website: place.website || null,
        reviews: place.reviews || []
    };
}

function getCategoryFromTypes(types) {
    const categoryMap = {
        'restaurant': 'restaurant',
        'food': 'restaurant',
        'meal_takeaway': 'restaurant',
        'meal_delivery': 'restaurant',
        'store': 'retail',
        'shopping_mall': 'retail',
        'clothing_store': 'retail',
        'electronics_store': 'retail',
        'hospital': 'healthcare',
        'pharmacy': 'healthcare',
        'doctor': 'healthcare',
        'dentist': 'healthcare',
        'school': 'education',
        'university': 'education',
        'library': 'education',
        'car_repair': 'automotive',
        'gas_station': 'automotive',
        'beauty_salon': 'beauty',
        'spa': 'beauty',
        'gym': 'beauty',
        'home_goods_store': 'home',
        'furniture_store': 'home',
        'garden_center': 'home',
        'lawyer': 'professional',
        'accounting': 'professional',
        'insurance_agency': 'professional',
        'movie_theater': 'entertainment',
        'amusement_park': 'entertainment',
        'zoo': 'entertainment'
    };
    
    for (const type of types) {
        if (categoryMap[type]) {
            return categoryMap[type];
        }
    }
    
    return 'other';
}

function getPriceLevel(priceLevel) {
    const priceMap = {
        0: '$',
        1: '$$',
        2: '$$$',
        3: '$$$$',
        4: '$$$$'
    };
    
    return priceMap[priceLevel] || '$$';
}

function formatOpeningHours(openingHours) {
    if (!openingHours || !openingHours.weekday_text) {
        return 'Hours not available';
    }
    
    return openingHours.weekday_text.join(', ');
}

// Debounce function
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}
