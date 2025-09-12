# API Setup Guide

This guide will help you configure the real API keys for Yatra, IRCTC, and Google Places API to enable real-time data fetching.

## 🔑 Required API Keys

### 1. Yatra API
- **Purpose**: Flight search and booking
- **How to get**: Contact Yatra's API team or visit their developer portal
- **Endpoint**: `https://api.yatra.com/v1`
- **Rate Limit**: 100 requests per minute

### 2. IRCTC API
- **Purpose**: Train search and booking
- **How to get**: Contact IRCTC's API team or visit their developer portal
- **Endpoint**: `https://api.irctc.com/v1`
- **Rate Limit**: 50 requests per minute

### 3. Google Places API
- **Purpose**: Local business search and details
- **How to get**: 
  1. Go to [Google Cloud Console](https://console.cloud.google.com/)
  2. Create a new project or select existing one
  3. Enable Places API
  4. Create credentials (API Key)
  5. Restrict the API key to Places API only
- **Rate Limit**: 1000 requests per day (free tier)

## ⚙️ Configuration Steps

### Step 1: Update API Keys
Edit the `js/api-config.js` file and replace the placeholder API keys:

```javascript
const API_CONFIG = {
    YATRA: {
        API_KEY: 'YOUR_ACTUAL_YATRA_API_KEY_HERE',
        // ... other config
    },
    IRCTC: {
        API_KEY: 'YOUR_ACTUAL_IRCTC_API_KEY_HERE',
        // ... other config
    },
    GOOGLE_PLACES: {
        API_KEY: 'YOUR_ACTUAL_GOOGLE_PLACES_API_KEY_HERE',
        // ... other config
    }
};
```

### Step 2: Enable CORS (Development Only)
For development, the app uses a CORS proxy. In production, you should:
1. Set up your own CORS proxy server
2. Or configure your backend to handle API calls
3. Remove the CORS_PROXY from the configuration

### Step 3: Test API Integration
1. Open the browser console
2. Navigate to the Travel page
3. Search for flights/trains
4. Check console for API responses
5. Navigate to Local Business page
6. Search for businesses
7. Verify real data is displayed

## 🚀 Production Deployment

### Environment Variables
For production, store API keys as environment variables:

```bash
# .env file
YATRA_API_KEY=your_yatra_api_key
IRCTC_API_KEY=your_irctc_api_key
GOOGLE_PLACES_API_KEY=your_google_places_api_key
```

### Backend Integration
Consider moving API calls to your backend to:
- Keep API keys secure
- Implement rate limiting
- Add caching
- Handle errors gracefully

## 🔧 API Response Format

### Yatra Flight API Response
```json
{
  "flights": [
    {
      "id": "flight_123",
      "airline": "Air India",
      "flightNumber": "AI-101",
      "from": "Mumbai",
      "to": "Delhi",
      "departure": "08:00",
      "arrival": "10:30",
      "duration": "2h 30m",
      "price": 5000,
      "stops": "Non-stop",
      "class": "Economy"
    }
  ]
}
```

### IRCTC Train API Response
```json
{
  "trains": [
    {
      "id": "train_123",
      "trainNumber": "12001",
      "trainName": "Shatabdi Express",
      "from": "Mumbai Central",
      "to": "New Delhi",
      "departure": "06:00",
      "arrival": "14:30",
      "duration": "8h 30m",
      "price": 1500,
      "class": "CC",
      "availability": "Available"
    }
  ]
}
```

### Google Places API Response
```json
{
  "results": [
    {
      "place_id": "ChIJN1t_tDeuEmsRUsoyG83frY4",
      "name": "Restaurant Name",
      "formatted_address": "123 Main St, City, State",
      "formatted_phone_number": "+1 234-567-8900",
      "rating": 4.5,
      "price_level": 2,
      "types": ["restaurant", "food", "establishment"],
      "opening_hours": {
        "weekday_text": ["Monday: 9:00 AM – 10:00 PM", ...]
      },
      "geometry": {
        "location": {
          "lat": 40.7128,
          "lng": -74.0060
        }
      }
    }
  ]
}
```

## 🛠️ Troubleshooting

### Common Issues

1. **CORS Errors**
   - Solution: Use CORS proxy or backend API calls

2. **API Key Invalid**
   - Check if API key is correctly set
   - Verify API key permissions
   - Check if API is enabled

3. **Rate Limit Exceeded**
   - Implement request queuing
   - Add caching mechanism
   - Consider upgrading API plan

4. **No Results Returned**
   - Check API response format
   - Verify search parameters
   - Check API documentation

### Debug Mode
Enable debug mode by adding this to the console:
```javascript
window.DEBUG_MODE = true;
```

## 📊 Monitoring

### API Usage Tracking
The app includes built-in rate limiting and usage tracking:
- Yatra: 100 requests/minute
- IRCTC: 50 requests/minute
- Google Places: 1000 requests/day

### Error Handling
- Automatic fallback to mock data
- User-friendly error messages
- Console logging for debugging

## 🔒 Security Best Practices

1. **Never expose API keys in client-side code**
2. **Use environment variables**
3. **Implement API key rotation**
4. **Monitor API usage**
5. **Set up rate limiting**
6. **Use HTTPS only**

## 📞 Support

For API-related issues:
- Yatra API: Contact Yatra support
- IRCTC API: Contact IRCTC support
- Google Places API: [Google Cloud Support](https://cloud.google.com/support)

For application issues:
- Check browser console for errors
- Verify API configuration
- Test with mock data first
