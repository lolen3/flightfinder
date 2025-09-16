# FlightFinder - React Native Flight Booking App

A complete React Native application that replicates Google Flights functionality with user authentication and Sky Scrapper API integration.

## 📱 Features

- **User Authentication** - Secure login/registration with AsyncStorage
- **Flight Search** - Advanced search with filters and date selection
- **Real-time Results** - Flight listings with sorting options
- **Professional UI** - Modern design with animations and smooth transitions
- **API Integration** - Sky Scrapper API from RapidAPI
- **Cross-platform** - Works on both iOS and Android

## 🏗️ Project Structure

```
FlightFinder/
├── App.js                 # Main application entry point
├── index.js              # React Native entry point
├── package.json          # Dependencies and scripts
├── app.json             # App configuration
├── src/
│   ├── screens/         # All screen components
│   │   ├── SplashScreen.js
│   │   ├── AuthScreen.js
│   │   ├── HomeScreen.js
│   │   ├── SearchScreen.js
│   │   ├── ResultsScreen.js
│   │   └── ProfileScreen.js
│   ├── components/      # Reusable components
│   │   ├── FlightCard.js
│   │   ├── LoadingSpinner.js
│   │   ├── EmptyState.js
│   │   └── ErrorBoundary.js
│   ├── services/        # API and data services
│   │   └── api.js
│   ├── utils/           # Utility functions
│   │   └── AuthContext.js
│   └── config/          # Configuration files
│       └── environment.js
├── assets/              # Images and icons
└── Configuration Files:
    ├── metro.config.js
    ├── babel.config.js
    ├── .eslintrc.js
    └── .gitignore
```

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- React Native CLI
- Android Studio (for Android development)
- Xcode (for iOS development, macOS only)
- RapidAPI account with Sky Scrapper API access

### Installation Steps

1. **Clone and Setup**
   ```bash
   # Extract the project files or clone from repository
   cd FlightFinder

   # Install dependencies
   npm install

   # For iOS (macOS only)
   cd ios && pod install && cd ..
   ```

2. **Configure API Keys**

   Edit `src/services/api.js` and `src/config/environment.js`:
   ```javascript
   // Replace YOUR_RAPIDAPI_KEY_HERE with your actual RapidAPI key
   'X-RapidAPI-Key': 'YOUR_ACTUAL_RAPIDAPI_KEY'
   ```

   Get your API key from: https://rapidapi.com/apiheya/api/sky-scrapper

3. **Run the Application**

   **For Android:**
   ```bash
   # Start Metro bundler
   npm start

   # In another terminal, run Android app
   npm run android
   ```

   **For iOS:**
   ```bash
   # Start Metro bundler
   npm start

   # In another terminal, run iOS app
   npm run ios
   ```

## 🔧 Configuration

### Environment Setup

The app uses environment-based configuration in `src/config/environment.js`:

- **Development**: Debug mode enabled, console logging
- **Production**: Optimized for app store deployment

### API Configuration

The Sky Scrapper API integration includes:

- Airport search by location or query
- Flight search with comprehensive filters
- Real-time pricing and availability
- Caching for improved performance

## 📋 Development Scripts

```bash
# Start Metro bundler
npm start

# Run on Android device/emulator
npm run android

# Run on iOS simulator (macOS only)
npm run ios

# Run tests
npm test

# Lint code
npm run lint

# Build Android APK
npm run build

# Clean project (if needed)
npx react-native clean
```

## 🔑 API Setup Guide

### Getting RapidAPI Key

1. Visit https://rapidapi.com/apiheya/api/sky-scrapper
2. Sign up for RapidAPI account (free)
3. Subscribe to Sky Scrapper API (has free tier)
4. Copy your API key from the dashboard
5. Replace `YOUR_RAPIDAPI_KEY_HERE` in the configuration files

### Sky Scrapper API Endpoints Used

- `GET /api/v1/flights/searchAirport` - Search airports by query
- `GET /api/v1/flights/getNearByAirports` - Get nearby airports
- `GET /api/v1/flights/searchFlights` - Search flights between airports

## 📱 App Flow & Features

### 1. Authentication Flow
- Splash screen with animated logo
- Login/Register with form validation
- Secure token storage with AsyncStorage
- Auto-login for returning users

### 2. Home Screen
- Personalized greeting
- Quick flight search
- Popular destinations carousel
- Recent searches history
- Quick action buttons

### 3. Search Screen
- Trip type selection (Round-trip/One-way)
- City input with autocomplete
- Date picker integration
- Passenger and class selection
- Advanced filters

### 4. Results Screen
- Flight listings with detailed information
- Sorting options (Price, Duration, Departure)
- Airline logos and flight numbers
- Real-time pricing
- Flight selection

### 5. Profile Screen
- User account management
- Travel history and bookings
- App settings and preferences
- Support and feedback options

## 🎨 UI/UX Features

- **Material Design** icons and components
- **Smooth animations** with react-native-animatable
- **Professional color scheme** with consistent branding
- **Responsive design** for different screen sizes
- **Loading states** and error handling
- **Empty states** with actionable messages

## 🚢 Deployment

### Android Deployment

1. **Generate Signed APK**
   ```bash
   cd android
   ./gradlew assembleRelease
   ```

2. **Upload to Google Play Store**
   - Create Google Play Console account
   - Follow app submission guidelines
   - Upload APK in Console

### iOS Deployment

1. **Archive for App Store**
   - Open project in Xcode
   - Product → Archive
   - Upload to App Store Connect

2. **App Store Submission**
   - Create App Store Connect account
   - Complete app metadata
   - Submit for review

## 🎥 Loom Demo Guide

### Recording Your 3-4 Minute Demo

**Suggested flow for your Loom recording:**

1. **App Launch (30 seconds)**
   - Show splash screen
   - Navigate to login/register
   - Demonstrate sign-up flow with form validation

2. **Main Features (2 minutes)**
   - Tour the home screen features
   - Search for flights (e.g., "New York to London")
   - Show search filters and options
   - Display results with sorting

3. **Flight Selection (30 seconds)**
   - Select a flight from results
   - Show flight details
   - Demonstrate booking flow

4. **Profile & Wrap-up (1 minute)**
   - Show profile screen
   - Highlight key features built
   - Mention Sky Scrapper API integration
   - Share GitHub repository link

**Recording Tips:**
- Use your phone/simulator for authentic mobile experience
- Speak clearly about each feature
- Highlight the professional UI and smooth animations
- Mention the real API integration
- End with GitHub repository showcase

## 📞 Support

### Troubleshooting Common Issues

**Metro bundler issues:**
```bash
npx react-native clean
npm start -- --reset-cache
```

**Android build problems:**
```bash
cd android && ./gradlew clean && cd ..
npm run android
```

**iOS build issues:**
```bash
cd ios && pod install && cd ..
npm run ios
```

**API connection problems:**
- Verify your RapidAPI key is correct
- Check internet connection
- Review API quota limits

### Getting Help

- Check React Native documentation: https://reactnative.dev/
- Sky Scrapper API docs: https://rapidapi.com/apiheya/api/sky-scrapper
- React Navigation: https://reactnavigation.org/
- File issues in GitHub repository

## 📄 License

MIT License - feel free to use this project for learning or commercial purposes.

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

---

**Built with ❤️ using React Native and Sky Scrapper API**

*Ready to deploy and impress! 🚀*
