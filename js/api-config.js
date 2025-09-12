// API Configuration for Real-time Data Integration

const API_CONFIG = {
    // Yatra API Configuration
    YATRA: {
        BASE_URL: 'https://api.yatra.com/v1',
        API_KEY: 'YOUR_YATRA_API_KEY', // Replace with actual Yatra API key
        ENDPOINTS: {
            FLIGHT_SEARCH: '/flights/search',
            FLIGHT_DETAILS: '/flights/details',
            CITIES: '/cities',
            AIRPORTS: '/airports'
        }
    },
    
    // IRCTC API Configuration
    IRCTC: {
        BASE_URL: 'https://api.irctc.com/v1',
        API_KEY: 'YOUR_IRCTC_API_KEY', // Replace with actual IRCTC API key
        ENDPOINTS: {
            TRAIN_SEARCH: '/trains/search',
            TRAIN_DETAILS: '/trains/details',
            STATIONS: '/stations',
            FARE: '/fare'
        }
    },
    
    // Google Places API Configuration
    GOOGLE_PLACES: {
        API_KEY: 'YOUR_GOOGLE_PLACES_API_KEY', // Replace with actual Google Places API key
        BASE_URL: 'https://maps.googleapis.com/maps/api/place',
        ENDPOINTS: {
            TEXT_SEARCH: '/textsearch/json',
            NEARBY_SEARCH: '/nearbysearch/json',
            DETAILS: '/details/json',
            PHOTOS: '/photo'
        }
    },
    
    // CORS Proxy for development (remove in production)
    CORS_PROXY: 'https://cors-anywhere.herokuapp.com/',
    
    // API Rate Limiting
    RATE_LIMITS: {
        YATRA: 100, // requests per minute
        IRCTC: 50,  // requests per minute
        GOOGLE: 1000 // requests per day
    }
};

// API Helper Functions
class APIHelper {
    constructor() {
        this.requestCounts = {
            yatra: 0,
            irctc: 0,
            google: 0
        };
        this.lastReset = Date.now();
    }
    
    // Check rate limits
    checkRateLimit(api) {
        const now = Date.now();
        const timeDiff = now - this.lastReset;
        
        // Reset counters every minute
        if (timeDiff > 60000) {
            this.requestCounts = { yatra: 0, irctc: 0, google: 0 };
            this.lastReset = now;
        }
        
        const limit = API_CONFIG.RATE_LIMITS[api.toUpperCase()];
        return this.requestCounts[api] < limit;
    }
    
    // Make API request with error handling
    async makeRequest(url, options = {}) {
        try {
            const response = await fetch(url, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    ...options.headers
                },
                ...options
            });
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            return await response.json();
        } catch (error) {
            console.error('API request failed:', error);
            throw error;
        }
    }
    
    // Yatra API calls
    async searchFlights(searchParams) {
        if (!this.checkRateLimit('yatra')) {
            throw new Error('Yatra API rate limit exceeded');
        }
        
        const url = `${API_CONFIG.CORS_PROXY}${API_CONFIG.YATRA.BASE_URL}${API_CONFIG.YATRA.ENDPOINTS.FLIGHT_SEARCH}`;
        const params = new URLSearchParams({
            apiKey: API_CONFIG.YATRA.API_KEY,
            from: searchParams.from,
            to: searchParams.to,
            departureDate: searchParams.departureDate,
            returnDate: searchParams.returnDate || '',
            passengers: searchParams.passengers || 1,
            class: searchParams.class || 'Economy'
        });
        
        this.requestCounts.yatra++;
        return await this.makeRequest(`${url}?${params}`);
    }
    
    // IRCTC API calls
    async searchTrains(searchParams) {
        if (!this.checkRateLimit('irctc')) {
            throw new Error('IRCTC API rate limit exceeded');
        }
        
        const url = `${API_CONFIG.CORS_PROXY}${API_CONFIG.IRCTC.BASE_URL}${API_CONFIG.IRCTC.ENDPOINTS.TRAIN_SEARCH}`;
        const params = new URLSearchParams({
            apiKey: API_CONFIG.IRCTC.API_KEY,
            from: searchParams.from,
            to: searchParams.to,
            date: searchParams.date,
            class: searchParams.class || 'ALL'
        });
        
        this.requestCounts.irctc++;
        return await this.makeRequest(`${url}?${params}`);
    }
    
    // Google Places API calls
    async searchPlaces(query, location = null, radius = 5000) {
        if (!this.checkRateLimit('google')) {
            throw new Error('Google Places API rate limit exceeded');
        }
        
        let url = `${API_CONFIG.GOOGLE_PLACES.BASE_URL}${API_CONFIG.GOOGLE_PLACES.ENDPOINTS.TEXT_SEARCH}`;
        const params = new URLSearchParams({
            key: API_CONFIG.GOOGLE_PLACES.API_KEY,
            query: query,
            type: 'establishment'
        });
        
        if (location) {
            params.append('location', location);
            params.append('radius', radius);
        }
        
        this.requestCounts.google++;
        return await this.makeRequest(`${url}?${params}`);
    }
    
    async getPlaceDetails(placeId) {
        const url = `${API_CONFIG.GOOGLE_PLACES.BASE_URL}${API_CONFIG.GOOGLE_PLACES.ENDPOINTS.DETAILS}`;
        const params = new URLSearchParams({
            key: API_CONFIG.GOOGLE_PLACES.API_KEY,
            place_id: placeId,
            fields: 'name,formatted_address,formatted_phone_number,rating,price_level,opening_hours,photos,reviews,website,types'
        });
        
        this.requestCounts.google++;
        return await this.makeRequest(`${url}?${params}`);
    }
    
    async getNearbyPlaces(location, type = 'establishment', radius = 5000) {
        const url = `${API_CONFIG.GOOGLE_PLACES.BASE_URL}${API_CONFIG.GOOGLE_PLACES.ENDPOINTS.NEARBY_SEARCH}`;
        const params = new URLSearchParams({
            key: API_CONFIG.GOOGLE_PLACES.API_KEY,
            location: location,
            radius: radius,
            type: type
        });
        
        this.requestCounts.google++;
        return await this.makeRequest(`${url}?${params}`);
    }
}

// Create global API helper instance
window.apiHelper = new APIHelper();

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { API_CONFIG, APIHelper };
}
