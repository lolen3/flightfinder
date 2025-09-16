// Environment Configuration
export const ENV = {
  // Development environment
  DEV: {
    API_BASE_URL: 'https://sky-scrapper.p.rapidapi.com/api/v1',
    RAPIDAPI_KEY: 'YOUR_RAPIDAPI_KEY_HERE', // Replace with your actual key
    RAPIDAPI_HOST: 'sky-scrapper.p.rapidapi.com',
    DEBUG_MODE: true,
  },

  // Production environment
  PROD: {
    API_BASE_URL: 'https://sky-scrapper.p.rapidapi.com/api/v1',
    RAPIDAPI_KEY: process.env.RAPIDAPI_KEY || 'YOUR_RAPIDAPI_KEY_HERE',
    RAPIDAPI_HOST: 'sky-scrapper.p.rapidapi.com',
    DEBUG_MODE: false,
  }
};

// Select current environment
export const currentEnv = __DEV__ ? ENV.DEV : ENV.PROD;

// API Configuration
export const API_CONFIG = {
  baseURL: currentEnv.API_BASE_URL,
  timeout: 30000,
  headers: {
    'X-RapidAPI-Key': currentEnv.RAPIDAPI_KEY,
    'X-RapidAPI-Host': currentEnv.RAPIDAPI_HOST,
    'Content-Type': 'application/json',
  }
};

// App Configuration
export const APP_CONFIG = {
  name: 'FlightFinder',
  version: '1.0.0',
  supportEmail: 'support@flightfinder.com',
  privacyUrl: 'https://flightfinder.com/privacy',
  termsUrl: 'https://flightfinder.com/terms',
};

export default {
  ENV,
  currentEnv,
  API_CONFIG,
  APP_CONFIG
};
