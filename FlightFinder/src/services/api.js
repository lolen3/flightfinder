import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

// API Configuration
const API_BASE_URL = 'https://sky-scrapper.p.rapidapi.com/api/v1';
const DEFAULT_HEADERS = {
  'X-RapidAPI-Host': 'sky-scrapper.p.rapidapi.com',
  // Replace with your actual RapidAPI key
  'X-RapidAPI-Key': 'a4a045f7e7mshd5c5efffdef6e15p12a983jsn74207cb470e5',
  'Content-Type': 'application/json',
};

class SkyScrapperAPI {
  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      headers: DEFAULT_HEADERS,
      timeout: 30000, // 30 seconds timeout
    });

    // Add request interceptor for logging
    this.client.interceptors.request.use(
      (config) => {
        console.log(`API Request: ${config.method?.toUpperCase()} ${config.url}`);
        return config;
      },
      (error) => Promise.reject(error)
    );

    // Add response interceptor for error handling
    this.client.interceptors.response.use(
      (response) => {
        console.log(`API Response: ${response.status} ${response.config.url}`);
        return response;
      },
      (error) => {
        console.error('API Error:', error.response?.data || error.message);
        return Promise.reject(this.handleError(error));
      }
    );
  }

  handleError(error) {
    if (error.response) {
      // Server responded with error status
      return {
        message: error.response.data?.message || 'Server error occurred',
        status: error.response.status,
        code: 'SERVER_ERROR'
      };
    } else if (error.request) {
      // Request was made but no response received
      return {
        message: 'Network error - please check your connection',
        code: 'NETWORK_ERROR'
      };
    } else {
      // Something else happened
      return {
        message: error.message || 'An unexpected error occurred',
        code: 'UNKNOWN_ERROR'
      };
    }
  }

  /**
   * Get nearby airports based on latitude and longitude
   * @param {number} lat - Latitude
   * @param {number} lng - Longitude
   * @returns {Promise} Airport data
   */
  async getNearbyAirports(lat, lng) {
    try {
      const response = await this.client.get('/flights/getNearByAirports', {
        params: { lat, lng }
      });
      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      return {
        success: false,
        error
      };
    }
  }

  /**
   * Search for airports by query string
   * @param {string} query - Search query (city, airport name, etc.)
   * @returns {Promise} Airport search results
   */
  async searchAirports(query) {
    try {
      if (!query || query.trim().length < 2) {
        throw new Error('Query must be at least 2 characters long');
      }

      const response = await this.client.get('/flights/searchAirport', {
        params: { query: query.trim() }
      });

      return {
        success: true,
        data: response.data?.data || []
      };
    } catch (error) {
      return {
        success: false,
        error
      };
    }
  }

  /**
   * Search for flights between airports
   * @param {Object} searchParams - Flight search parameters
   * @returns {Promise} Flight search results
   */
  async searchFlights(searchParams) {
    try {
      const {
        originSkyId,
        originEntityId,
        destinationSkyId,
        destinationEntityId,
        date,
        returnDate = null,
        adults = 1,
        children = 0,
        infants = 0,
        cabinClass = 'economy',
        currency = 'USD',
        market = 'US',
        countryCode = 'US',
        sortBy = 'best'
      } = searchParams;

      // Validate required parameters
      if (!originSkyId || !originEntityId || !destinationSkyId || !destinationEntityId || !date) {
        throw new Error('Missing required flight search parameters');
      }

      const params = {
        originSkyId,
        originEntityId,
        destinationSkyId,
        destinationEntityId,
        date,
        adults,
        cabinClass,
        currency,
        market,
        countryCode,
        sortBy
      };

      // Add optional parameters
      if (returnDate) params.returnDate = returnDate;
      if (children > 0) params.children = children;
      if (infants > 0) params.infants = infants;

      const response = await this.client.get('/flights/searchFlights', { params });

      return {
        success: true,
        data: response.data?.data || {}
      };
    } catch (error) {
      return {
        success: false,
        error
      };
    }
  }

  /**
   * Cache search results locally
   * @param {string} key - Cache key
   * @param {Object} data - Data to cache
   */
  async cacheData(key, data) {
    try {
      const cacheItem = {
        data,
        timestamp: Date.now(),
        expiry: Date.now() + (30 * 60 * 1000) // 30 minutes
      };
      await AsyncStorage.setItem(`cache_${key}`, JSON.stringify(cacheItem));
    } catch (error) {
      console.warn('Failed to cache data:', error);
    }
  }

  /**
   * Get cached search results
   * @param {string} key - Cache key
   * @returns {Object|null} Cached data or null if expired/not found
   */
  async getCachedData(key) {
    try {
      const cached = await AsyncStorage.getItem(`cache_${key}`);
      if (!cached) return null;

      const cacheItem = JSON.parse(cached);
      if (Date.now() > cacheItem.expiry) {
        await AsyncStorage.removeItem(`cache_${key}`);
        return null;
      }

      return cacheItem.data;
    } catch (error) {
      console.warn('Failed to get cached data:', error);
      return null;
    }
  }

  /**
   * Get flight search with caching
   * @param {Object} searchParams - Flight search parameters
   * @returns {Promise} Flight search results (cached or fresh)
   */
  async searchFlightsWithCache(searchParams) {
    const cacheKey = JSON.stringify(searchParams);

    // Try to get cached data first
    const cached = await this.getCachedData(cacheKey);
    if (cached) {
      console.log('Returning cached flight data');
      return {
        success: true,
        data: cached,
        fromCache: true
      };
    }

    // If no cache, make fresh API call
    const result = await this.searchFlights(searchParams);

    // Cache successful results
    if (result.success) {
      await this.cacheData(cacheKey, result.data);
    }

    return result;
  }
}

// Create and export API instance
const skyScrapperAPI = new SkyScrapperAPI();

// Mock data for development/demo purposes
export const mockFlightData = {
  airports: [
    {
      skyId: 'JFK',
      entityId: '95565058',
      presentation: {
        title: 'New York John F. Kennedy',
        suggestionTitle: 'New York John F. Kennedy (JFK)',
        subtitle: 'United States'
      },
      navigation: {
        entityId: '95565058',
        entityType: 'AIRPORT',
        localizedName: 'New York John F. Kennedy',
        relevantFlightParams: {
          skyId: 'JFK',
          entityId: '95565058',
          flightPlaceType: 'AIRPORT',
          localizedName: 'New York John F. Kennedy'
        }
      }
    },
    {
      skyId: 'LHR',
      entityId: '27539733',
      presentation: {
        title: 'London Heathrow',
        suggestionTitle: 'London Heathrow (LHR)',
        subtitle: 'United Kingdom'
      },
      navigation: {
        entityId: '27539733',
        entityType: 'AIRPORT',
        localizedName: 'London Heathrow',
        relevantFlightParams: {
          skyId: 'LHR',
          entityId: '27539733',
          flightPlaceType: 'AIRPORT',
          localizedName: 'London Heathrow'
        }
      }
    }
  ],
  flights: {
    itineraries: [
      {
        id: 'mock-flight-1',
        price: {
          formatted: '$899',
          raw: 899
        },
        legs: [
          {
            id: 'leg-1',
            origin: {
              id: 'JFK',
              name: 'New York John F. Kennedy',
              displayCode: 'JFK'
            },
            destination: {
              id: 'LHR',
              name: 'London Heathrow',
              displayCode: 'LHR'
            },
            departure: '2024-12-20T08:30:00',
            arrival: '2024-12-20T20:45:00',
            durationInMinutes: 495,
            carriers: {
              marketing: [
                {
                  id: 'BA',
                  name: 'British Airways',
                  imageUrl: 'https://logos.skyscnr.com/images/airlines/favicon/BA.png'
                }
              ]
            },
            segments: [
              {
                id: 'segment-1',
                origin: {
                  flightPlaceId: 'JFK',
                  displayCode: 'JFK',
                  name: 'New York John F. Kennedy'
                },
                destination: {
                  flightPlaceId: 'LHR',
                  displayCode: 'LHR',
                  name: 'London Heathrow'
                },
                departure: '2024-12-20T08:30:00',
                arrival: '2024-12-20T20:45:00',
                durationInMinutes: 495,
                flightNumber: 'BA178',
                marketingCarrier: {
                  id: 'BA',
                  name: 'British Airways'
                }
              }
            ]
          }
        ]
      }
    ]
  }
};

export default skyScrapperAPI;
