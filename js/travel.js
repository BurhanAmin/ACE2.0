// Travel Page JavaScript

// Load API configuration
const API_CONFIG = window.API_CONFIG || {
    YATRA_API_KEY: 'YOUR_YATRA_API_KEY',
    YATRA_BASE_URL: 'https://api.yatra.com/v1',
    IRCTC_API_KEY: 'YOUR_IRCTC_API_KEY',
    IRCTC_BASE_URL: 'https://api.irctc.com/v1',
    CORS_PROXY: 'https://cors-anywhere.herokuapp.com/'
};

// Mock data for demonstration (replace with actual API calls)
const MOCK_DATA = {
    cities: [
        'Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Kolkata', 'Hyderabad',
        'Pune', 'Ahmedabad', 'Jaipur', 'Surat', 'Lucknow', 'Kanpur',
        'Nagpur', 'Indore', 'Thane', 'Bhopal', 'Visakhapatnam', 'Pimpri-Chinchwad',
        'Patna', 'Vadodara', 'Ghaziabad', 'Ludhiana', 'Agra', 'Nashik',
        'Faridabad', 'Meerut', 'Rajkot', 'Kalyan-Dombivali', 'Vasai-Virar', 'Varanasi'
    ],
    stations: [
        'Mumbai Central', 'New Delhi', 'Bangalore City', 'Chennai Central', 'Howrah',
        'Secunderabad', 'Pune', 'Ahmedabad', 'Jaipur', 'Surat', 'Lucknow', 'Kanpur',
        'Nagpur', 'Indore', 'Bhopal', 'Visakhapatnam', 'Patna', 'Vadodara',
        'Ghaziabad', 'Ludhiana', 'Agra', 'Nashik', 'Faridabad', 'Meerut',
        'Rajkot', 'Varanasi', 'Kochi', 'Coimbatore', 'Madurai', 'Tiruchirapalli'
    ]
};

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    initializeTabs();
    initializeSearchForms();
    initializeDateInputs();
    initializeSuggestions();
    initializeSearchButtons();
    initializeSorting();
});

// Tab functionality
function initializeTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const searchForms = document.querySelectorAll('.search-form');

    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const tabName = this.getAttribute('data-tab');
            
            // Remove active class from all tabs and forms
            tabButtons.forEach(btn => btn.classList.remove('active'));
            searchForms.forEach(form => form.classList.remove('active'));
            
            // Add active class to clicked tab and corresponding form
            this.classList.add('active');
            document.getElementById(`${tabName}-search`).classList.add('active');
        });
    });
}

// Initialize search forms
function initializeSearchForms() {
    const searchForms = document.querySelectorAll('.search-form');
    
    searchForms.forEach(form => {
        const inputs = form.querySelectorAll('input, select');
        inputs.forEach(input => {
            input.addEventListener('change', validateForm);
        });
    });
}

// Initialize date inputs with minimum date as today
function initializeDateInputs() {
    const today = new Date().toISOString().split('T')[0];
    const dateInputs = document.querySelectorAll('input[type="date"]');
    
    dateInputs.forEach(input => {
        input.setAttribute('min', today);
    });
}

// Initialize city/station suggestions
function initializeSuggestions() {
    const suggestionInputs = document.querySelectorAll('input[placeholder*="city"], input[placeholder*="station"]');
    
    suggestionInputs.forEach(input => {
        input.addEventListener('input', function() {
            const query = this.value.toLowerCase();
            const suggestionsContainer = document.getElementById(this.id + '-suggestions');
            
            if (query.length < 2) {
                suggestionsContainer.style.display = 'none';
                return;
            }
            
            const data = this.id.includes('train') ? MOCK_DATA.stations : MOCK_DATA.cities;
            const filteredData = data.filter(item => 
                item.toLowerCase().includes(query)
            );
            
            displaySuggestions(suggestionsContainer, filteredData, this);
        });
        
        // Hide suggestions when clicking outside
        input.addEventListener('blur', function() {
            setTimeout(() => {
                const suggestionsContainer = document.getElementById(this.id + '-suggestions');
                suggestionsContainer.style.display = 'none';
            }, 200);
        });
    });
}

// Display suggestions
function displaySuggestions(container, suggestions, input) {
    if (suggestions.length === 0) {
        container.style.display = 'none';
        return;
    }
    
    container.innerHTML = suggestions.map(suggestion => 
        `<div class="suggestion-item" data-value="${suggestion}">${suggestion}</div>`
    ).join('');
    
    container.style.display = 'block';
    
    // Add click handlers to suggestions
    container.querySelectorAll('.suggestion-item').forEach(item => {
        item.addEventListener('click', function() {
            input.value = this.getAttribute('data-value');
            container.style.display = 'none';
        });
    });
}

// Initialize search buttons
function initializeSearchButtons() {
    document.getElementById('search-flights').addEventListener('click', searchFlights);
    document.getElementById('search-trains').addEventListener('click', searchTrains);
    document.getElementById('search-buses').addEventListener('click', searchBuses);
}

// Search flights
async function searchFlights() {
    const form = document.getElementById('flight-search');
    const formData = getFormData(form);
    
    if (!validateFlightForm(formData)) {
        return;
    }
    
    showLoading(true);
    
    try {
        // Use real Yatra API
        const results = await searchFlightsAPI(formData);
        displayResults(results, 'flight');
    } catch (error) {
        console.error('Flight search error:', error);
        // Fallback to mock data if API fails
        console.log('Falling back to mock data...');
        const results = await mockFlightSearch(formData);
        displayResults(results, 'flight');
        showError('Using sample data. Please check your API configuration.');
    } finally {
        showLoading(false);
    }
}

// Search trains
async function searchTrains() {
    const form = document.getElementById('train-search');
    const formData = getFormData(form);
    
    if (!validateTrainForm(formData)) {
        return;
    }
    
    showLoading(true);
    
    try {
        // Use real IRCTC API
        const results = await searchTrainsAPI(formData);
        displayResults(results, 'train');
    } catch (error) {
        console.error('Train search error:', error);
        // Fallback to mock data if API fails
        console.log('Falling back to mock data...');
        const results = await mockTrainSearch(formData);
        displayResults(results, 'train');
        showError('Using sample data. Please check your API configuration.');
    } finally {
        showLoading(false);
    }
}

// Search buses
async function searchBuses() {
    const form = document.getElementById('bus-search');
    const formData = getFormData(form);
    
    if (!validateBusForm(formData)) {
        return;
    }
    
    showLoading(true);
    
    try {
        // In a real implementation, you would call the bus API here
        const results = await mockBusSearch(formData);
        displayResults(results, 'bus');
    } catch (error) {
        console.error('Bus search error:', error);
        showError('Failed to search buses. Please try again.');
    } finally {
        showLoading(false);
    }
}

// Get form data
function getFormData(form) {
    const formData = {};
    const inputs = form.querySelectorAll('input, select');
    
    inputs.forEach(input => {
        if (input.type === 'date' && input.value) {
            formData[input.id] = new Date(input.value).toISOString().split('T')[0];
        } else if (input.value) {
            formData[input.id] = input.value;
        }
    });
    
    return formData;
}

// Validate forms
function validateFlightForm(data) {
    if (!data['flight-from'] || !data['flight-to'] || !data['flight-departure']) {
        showError('Please fill in all required fields for flight search.');
        return false;
    }
    
    if (data['flight-from'] === data['flight-to']) {
        showError('Departure and destination cities cannot be the same.');
        return false;
    }
    
    return true;
}

function validateTrainForm(data) {
    if (!data['train-from'] || !data['train-to'] || !data['train-date']) {
        showError('Please fill in all required fields for train search.');
        return false;
    }
    
    if (data['train-from'] === data['train-to']) {
        showError('Departure and destination stations cannot be the same.');
        return false;
    }
    
    return true;
}

function validateBusForm(data) {
    if (!data['bus-from'] || !data['bus-to'] || !data['bus-date']) {
        showError('Please fill in all required fields for bus search.');
        return false;
    }
    
    if (data['bus-from'] === data['bus-to']) {
        showError('Departure and destination cities cannot be the same.');
        return false;
    }
    
    return true;
}

// Real API functions
async function searchFlightsAPI(data) {
    if (!window.apiHelper) {
        throw new Error('API helper not available');
    }
    
    const searchParams = {
        from: data['flight-from'],
        to: data['flight-to'],
        departureDate: data['flight-departure'],
        returnDate: data['flight-return'] || null,
        passengers: parseInt(data['flight-passengers']) || 1,
        class: 'Economy'
    };
    
    const response = await window.apiHelper.searchFlights(searchParams);
    return formatFlightResults(response);
}

async function searchTrainsAPI(data) {
    if (!window.apiHelper) {
        throw new Error('API helper not available');
    }
    
    const searchParams = {
        from: data['train-from'],
        to: data['train-to'],
        date: data['train-date'],
        class: data['train-class'] || 'ALL'
    };
    
    const response = await window.apiHelper.searchTrains(searchParams);
    return formatTrainResults(response);
}

// Format API responses
function formatFlightResults(apiResponse) {
    // Format Yatra API response to match our display format
    if (!apiResponse || !apiResponse.flights) {
        return [];
    }
    
    return apiResponse.flights.map(flight => ({
        id: flight.id || Math.random(),
        airline: flight.airline || 'Unknown Airline',
        flightNumber: flight.flightNumber || 'N/A',
        from: flight.from || 'N/A',
        to: flight.to || 'N/A',
        departure: flight.departure || 'N/A',
        arrival: flight.arrival || 'N/A',
        duration: flight.duration || 'N/A',
        price: flight.price || 0,
        stops: flight.stops || 'Non-stop',
        class: flight.class || 'Economy'
    }));
}

function formatTrainResults(apiResponse) {
    // Format IRCTC API response to match our display format
    if (!apiResponse || !apiResponse.trains) {
        return [];
    }
    
    return apiResponse.trains.map(train => ({
        id: train.id || Math.random(),
        trainNumber: train.trainNumber || 'N/A',
        trainName: train.trainName || 'Unknown Train',
        from: train.from || 'N/A',
        to: train.to || 'N/A',
        departure: train.departure || 'N/A',
        arrival: train.arrival || 'N/A',
        duration: train.duration || 'N/A',
        price: train.price || 0,
        class: train.class || 'ALL',
        availability: train.availability || 'Available'
    }));
}

// Mock API functions (fallback when real APIs are not available)
async function mockFlightSearch(data) {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const flights = [
        {
            id: 1,
            airline: 'Air India',
            flightNumber: 'AI-101',
            from: data['flight-from'],
            to: data['flight-to'],
            departure: '08:00',
            arrival: '10:30',
            duration: '2h 30m',
            price: Math.floor(Math.random() * 5000) + 3000,
            stops: 'Non-stop',
            class: 'Economy'
        },
        {
            id: 2,
            airline: 'IndiGo',
            flightNumber: '6E-202',
            from: data['flight-from'],
            to: data['flight-to'],
            departure: '14:15',
            arrival: '16:45',
            duration: '2h 30m',
            price: Math.floor(Math.random() * 5000) + 3000,
            stops: 'Non-stop',
            class: 'Economy'
        },
        {
            id: 3,
            airline: 'SpiceJet',
            flightNumber: 'SG-303',
            from: data['flight-from'],
            to: data['flight-to'],
            departure: '20:30',
            arrival: '23:00',
            duration: '2h 30m',
            price: Math.floor(Math.random() * 5000) + 3000,
            stops: 'Non-stop',
            class: 'Economy'
        }
    ];
    
    return flights;
}

async function mockTrainSearch(data) {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const trains = [
        {
            id: 1,
            trainNumber: '12001',
            trainName: 'Shatabdi Express',
            from: data['train-from'],
            to: data['train-to'],
            departure: '06:00',
            arrival: '14:30',
            duration: '8h 30m',
            price: Math.floor(Math.random() * 2000) + 500,
            class: data['train-class'] || 'ALL',
            availability: 'Available'
        },
        {
            id: 2,
            trainNumber: '12002',
            trainName: 'Rajdhani Express',
            from: data['train-from'],
            to: data['train-to'],
            departure: '17:00',
            arrival: '09:30+1',
            duration: '16h 30m',
            price: Math.floor(Math.random() * 2000) + 500,
            class: data['train-class'] || 'ALL',
            availability: 'Available'
        },
        {
            id: 3,
            trainNumber: '12003',
            trainName: 'Duronto Express',
            from: data['train-from'],
            to: data['train-to'],
            departure: '22:00',
            arrival: '06:00+1',
            duration: '8h 00m',
            price: Math.floor(Math.random() * 2000) + 500,
            class: data['train-class'] || 'ALL',
            availability: 'Available'
        }
    ];
    
    return trains;
}

async function mockBusSearch(data) {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const buses = [
        {
            id: 1,
            operator: 'RedBus',
            busType: 'AC Sleeper',
            from: data['bus-from'],
            to: data['bus-to'],
            departure: '22:00',
            arrival: '06:00+1',
            duration: '8h 00m',
            price: Math.floor(Math.random() * 1000) + 500,
            seats: 'Available',
            amenities: ['AC', 'Sleeper', 'Water']
        },
        {
            id: 2,
            operator: 'Orange Tours',
            busType: 'Non-AC Seater',
            from: data['bus-from'],
            to: data['bus-to'],
            departure: '08:00',
            arrival: '16:00',
            duration: '8h 00m',
            price: Math.floor(Math.random() * 1000) + 300,
            seats: 'Available',
            amenities: ['Water', 'Snacks']
        },
        {
            id: 3,
            operator: 'KSRTC',
            busType: 'AC Semi-Sleeper',
            from: data['bus-from'],
            to: data['bus-to'],
            departure: '14:00',
            arrival: '22:00',
            duration: '8h 00m',
            price: Math.floor(Math.random() * 1000) + 400,
            seats: 'Available',
            amenities: ['AC', 'Semi-Sleeper', 'Water']
        }
    ];
    
    return buses;
}

// Display search results
function displayResults(results, type) {
    const container = document.getElementById('results-container');
    
    if (results.length === 0) {
        container.innerHTML = `
            <div class="no-results">
                <i class="fas fa-search"></i>
                <h3>No results found</h3>
                <p>Try adjusting your search criteria</p>
            </div>
        `;
        return;
    }
    
    const resultsHTML = results.map(result => createResultCard(result, type)).join('');
    container.innerHTML = resultsHTML;
}

// Create result card
function createResultCard(result, type) {
    const icon = type === 'flight' ? 'fas fa-plane' : 
                 type === 'train' ? 'fas fa-train' : 'fas fa-bus';
    
    const details = type === 'flight' ? [
        { icon: 'fas fa-clock', text: `Duration: ${result.duration}` },
        { icon: 'fas fa-plane-departure', text: `Departure: ${result.departure}` },
        { icon: 'fas fa-plane-arrival', text: `Arrival: ${result.arrival}` },
        { icon: 'fas fa-info-circle', text: `Stops: ${result.stops}` }
    ] : type === 'train' ? [
        { icon: 'fas fa-clock', text: `Duration: ${result.duration}` },
        { icon: 'fas fa-clock', text: `Departure: ${result.departure}` },
        { icon: 'fas fa-clock', text: `Arrival: ${result.arrival}` },
        { icon: 'fas fa-info-circle', text: `Class: ${result.class}` }
    ] : [
        { icon: 'fas fa-clock', text: `Duration: ${result.duration}` },
        { icon: 'fas fa-clock', text: `Departure: ${result.departure}` },
        { icon: 'fas fa-clock', text: `Arrival: ${result.arrival}` },
        { icon: 'fas fa-info-circle', text: `Type: ${result.busType}` }
    ];
    
    return `
        <div class="result-card">
            <div class="result-header">
                <h3 class="result-title">
                    <i class="${icon}"></i>
                    ${type === 'flight' ? result.airline : type === 'train' ? result.trainName : result.operator}
                    ${type === 'flight' ? ` (${result.flightNumber})` : type === 'train' ? ` (${result.trainNumber})` : ''}
                </h3>
                <div class="result-price">₹${result.price}</div>
            </div>
            <div class="result-details">
                ${details.map(detail => `
                    <div class="detail-item">
                        <i class="${detail.icon}"></i>
                        <span>${detail.text}</span>
                    </div>
                `).join('')}
            </div>
            <div class="result-actions">
                <button class="btn-details" onclick="showDetails(${result.id}, '${type}')">
                    <i class="fas fa-info-circle"></i> Details
                </button>
                <button class="btn-book" onclick="bookTicket(${result.id}, '${type}')">
                    <i class="fas fa-ticket-alt"></i> Book Now
                </button>
            </div>
        </div>
    `;
}

// Show loading state
function showLoading(show) {
    const loading = document.getElementById('loading');
    loading.style.display = show ? 'block' : 'none';
}

// Show error message
function showError(message) {
    // You can implement a proper notification system here
    alert(message);
}

// Initialize sorting
function initializeSorting() {
    const sortSelect = document.getElementById('sort-by');
    if (sortSelect) {
        sortSelect.addEventListener('change', function() {
            sortResults(this.value);
        });
    }
}

// Sort results
function sortResults(sortBy) {
    const container = document.getElementById('results-container');
    const cards = Array.from(container.querySelectorAll('.result-card'));
    
    cards.sort((a, b) => {
        if (sortBy === 'price') {
            const priceA = parseInt(a.querySelector('.result-price').textContent.replace('₹', ''));
            const priceB = parseInt(b.querySelector('.result-price').textContent.replace('₹', ''));
            return priceA - priceB;
        }
        // Add more sorting options as needed
        return 0;
    });
    
    // Re-append sorted cards
    cards.forEach(card => container.appendChild(card));
}

// Show details (placeholder)
function showDetails(id, type) {
    alert(`Details for ${type} ID: ${id}`);
}

// Book ticket (placeholder)
function bookTicket(id, type) {
    alert(`Booking ${type} ID: ${id}. This would redirect to the booking platform.`);
}

// Validate form on change
function validateForm() {
    const form = this.closest('.search-form');
    const requiredFields = form.querySelectorAll('input[required], select[required]');
    let isValid = true;
    
    requiredFields.forEach(field => {
        if (!field.value) {
            isValid = false;
        }
    });
    
    const searchBtn = form.querySelector('.search-btn');
    searchBtn.disabled = !isValid;
    searchBtn.style.opacity = isValid ? '1' : '0.6';
}
