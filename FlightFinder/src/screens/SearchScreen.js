import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Modal,
  Platform,
} from 'react-native';
import DatePicker from 'react-native-date-picker';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { showMessage } from 'react-native-flash-message';
import LoadingSpinner from '../components/LoadingSpinner';
import skyScrapperAPI from '../services/api';

const SearchScreen = ({ navigation, route }) => {
  const [searchParams, setSearchParams] = useState({
    from: route.params?.from || '',
    to: route.params?.to || route.params?.destination || '',
    departDate: new Date(),
    returnDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days later
    passengers: 1,
    tripType: 'round-trip',
    cabinClass: 'economy'
  });

  const [showDepartDate, setShowDepartDate] = useState(false);
  const [showReturnDate, setShowReturnDate] = useState(false);
  const [showPassengers, setShowPassengers] = useState(false);
  const [loading, setLoading] = useState(false);

  const cabinClasses = [
    { value: 'economy', label: 'Economy' },
    { value: 'premium_economy', label: 'Premium Economy' },
    { value: 'business', label: 'Business' },
    { value: 'first', label: 'First Class' }
  ];

  const handleSearch = async () => {
    if (!searchParams.from.trim() || !searchParams.to.trim()) {
      showMessage({
        message: 'Missing Information',
        description: 'Please enter both departure and destination cities',
        type: 'warning'
      });
      return;
    }

    setLoading(true);

    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 2000));

      navigation.navigate('Results', { 
        searchParams: {
          ...searchParams,
          searchId: Date.now().toString()
        }
      });
    } catch (error) {
      showMessage({
        message: 'Search Failed',
        description: 'Unable to search flights. Please try again.',
        type: 'danger'
      });
    } finally {
      setLoading(false);
    }
  };

  const swapCities = () => {
    setSearchParams(prev => ({
      ...prev,
      from: prev.to,
      to: prev.from
    }));
  };

  return (
    <>
      <ScrollView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Icon name="arrow-back" size={24} color="#333" />
          </TouchableOpacity>
          <Text style={styles.title}>Search Flights</Text>
          <View style={{width: 24}} />
        </View>

        {/* Trip Type */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Trip Type</Text>
          <View style={styles.tripTypeContainer}>
            {['round-trip', 'one-way'].map(type => (
              <TouchableOpacity
                key={type}
                style={[
                  styles.tripTypeButton,
                  searchParams.tripType === type && styles.selectedTripType
                ]}
                onPress={() => setSearchParams(prev => ({...prev, tripType: type}))}
              >
                <Text style={[
                  styles.tripTypeText,
                  searchParams.tripType === type && styles.selectedTripTypeText
                ]}>
                  {type === 'round-trip' ? 'Round Trip' : 'One Way'}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Cities */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Route</Text>
          <View style={styles.routeContainer}>
            <View style={styles.inputWrapper}>
              <Text style={styles.inputLabel}>From</Text>
              <TextInput
                style={styles.cityInput}
                placeholder="Departure city"
                value={searchParams.from}
                onChangeText={text => setSearchParams(prev => ({...prev, from: text}))}
              />
            </View>

            <TouchableOpacity style={styles.swapButton} onPress={swapCities}>
              <Icon name="swap-horiz" size={24} color="#2196F3" />
            </TouchableOpacity>

            <View style={styles.inputWrapper}>
              <Text style={styles.inputLabel}>To</Text>
              <TextInput
                style={styles.cityInput}
                placeholder="Destination city"
                value={searchParams.to}
                onChangeText={text => setSearchParams(prev => ({...prev, to: text}))}
              />
            </View>
          </View>
        </View>

        {/* Dates */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Dates</Text>
          <View style={styles.datesContainer}>
            <TouchableOpacity 
              style={styles.dateButton}
              onPress={() => setShowDepartDate(true)}
            >
              <Text style={styles.dateLabel}>Departure</Text>
              <Text style={styles.dateText}>
                {searchParams.departDate.toLocaleDateString()}
              </Text>
            </TouchableOpacity>

            {searchParams.tripType === 'round-trip' && (
              <TouchableOpacity 
                style={styles.dateButton}
                onPress={() => setShowReturnDate(true)}
              >
                <Text style={styles.dateLabel}>Return</Text>
                <Text style={styles.dateText}>
                  {searchParams.returnDate.toLocaleDateString()}
                </Text>
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* Passengers & Class */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Travelers</Text>
          <TouchableOpacity 
            style={styles.passengersButton}
            onPress={() => setShowPassengers(true)}
          >
            <View>
              <Text style={styles.passengersText}>
                {searchParams.passengers} passenger{searchParams.passengers > 1 ? 's' : ''}
              </Text>
              <Text style={styles.cabinText}>
                {cabinClasses.find(c => c.value === searchParams.cabinClass)?.label}
              </Text>
            </View>
            <Icon name="keyboard-arrow-down" size={24} color="#666" />
          </TouchableOpacity>
        </View>

        <TouchableOpacity 
          style={styles.searchButton}
          onPress={handleSearch}
          disabled={loading}
        >
          <Icon name="search" size={20} color="white" />
          <Text style={styles.searchButtonText}>Search Flights</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Date Pickers */}
      <DatePicker
        modal
        open={showDepartDate}
        date={searchParams.departDate}
        mode="date"
        minimumDate={new Date()}
        onConfirm={(date) => {
          setShowDepartDate(false);
          setSearchParams(prev => ({...prev, departDate: date}));
        }}
        onCancel={() => setShowDepartDate(false)}
      />

      <DatePicker
        modal
        open={showReturnDate}
        date={searchParams.returnDate}
        mode="date"
        minimumDate={searchParams.departDate}
        onConfirm={(date) => {
          setShowReturnDate(false);
          setSearchParams(prev => ({...prev, returnDate: date}));
        }}
        onCancel={() => setShowReturnDate(false)}
      />

      {/* Loading Overlay */}
      {loading && (
        <LoadingSpinner 
          overlay={true}
          message="Searching for the best deals..."
        />
      )}
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
    paddingBottom: 20,
    backgroundColor: 'white',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  section: {
    backgroundColor: 'white',
    marginTop: 12,
    padding: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
  },
  tripTypeContainer: {
    flexDirection: 'row',
    backgroundColor: '#F0F0F0',
    borderRadius: 8,
    padding: 4,
  },
  tripTypeButton: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 6,
  },
  selectedTripType: {
    backgroundColor: '#2196F3',
  },
  tripTypeText: {
    fontSize: 14,
    color: '#666',
  },
  selectedTripTypeText: {
    color: 'white',
    fontWeight: 'bold',
  },
  routeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  inputWrapper: {
    flex: 1,
  },
  inputLabel: {
    fontSize: 12,
    color: '#666',
    marginBottom: 8,
  },
  cityInput: {
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  swapButton: {
    marginHorizontal: 16,
    padding: 8,
  },
  datesContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  dateButton: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    padding: 12,
  },
  dateLabel: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
  dateText: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
  passengersButton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    padding: 16,
  },
  passengersText: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
  cabinText: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  searchButton: {
    backgroundColor: '#2196F3',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    margin: 20,
    padding: 16,
    borderRadius: 12,
  },
  searchButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
});

export default SearchScreen;
