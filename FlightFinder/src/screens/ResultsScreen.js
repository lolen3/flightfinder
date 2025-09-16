import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Platform,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { showMessage } from 'react-native-flash-message';
import FlightCard from '../components/FlightCard';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import { mockFlightData } from '../services/api';

const ResultsScreen = ({ navigation, route }) => {
  const { searchParams } = route.params;
  const [flights, setFlights] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState('price');

  useEffect(() => {
    searchFlights();
  }, []);

  const searchFlights = async () => {
    setLoading(true);

    try {
      // Simulate API call with mock data
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Generate multiple flight options based on mock data
      const mockFlights = Array.from({ length: 8 }, (_, index) => ({
        id: `flight-${index}`,
        price: {
          formatted: `$${299 + (index * 50) + Math.floor(Math.random() * 200)}`,
          raw: 299 + (index * 50) + Math.floor(Math.random() * 200)
        },
        legs: [{
          ...mockFlightData.flights.itineraries[0].legs[0],
          id: `leg-${index}`,
          departure: new Date(Date.now() + (index * 2) * 60 * 60 * 1000).toISOString(),
          arrival: new Date(Date.now() + ((index * 2) + 8) * 60 * 60 * 1000).toISOString(),
          carriers: {
            marketing: [{
              id: ['BA', 'AA', 'DL', 'UA', 'LH', 'AF'][index % 6],
              name: ['British Airways', 'American Airlines', 'Delta Airlines', 'United Airlines', 'Lufthansa', 'Air France'][index % 6]
            }]
          }
        }]
      }));

      setFlights(mockFlights);
    } catch (error) {
      showMessage({
        message: 'Search Failed',
        description: 'Unable to load flights. Please try again.',
        type: 'danger'
      });
    } finally {
      setLoading(false);
    }
  };

  const handleFlightSelect = (flight) => {
    showMessage({
      message: 'Flight Selected!',
      description: `Selected ${flight.legs[0].carriers.marketing[0].name} flight for ${flight.price.formatted}`,
      type: 'success'
    });
  };

  const sortFlights = (criteria) => {
    const sorted = [...flights].sort((a, b) => {
      if (criteria === 'price') {
        return a.price.raw - b.price.raw;
      } else if (criteria === 'duration') {
        return a.legs[0].durationInMinutes - b.legs[0].durationInMinutes;
      } else if (criteria === 'departure') {
        return new Date(a.legs[0].departure) - new Date(b.legs[0].departure);
      }
      return 0;
    });
    setFlights(sorted);
    setSortBy(criteria);
  };

  if (loading) {
    return <LoadingSpinner message="Finding the best flights for you..." />;
  }

  if (flights.length === 0) {
    return (
      <EmptyState
        icon="flight-takeoff"
        title="No flights found"
        message="Try adjusting your search criteria or dates"
        actionText="Search Again"
        onActionPress={() => navigation.goBack()}
      />
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <View style={styles.headerContent}>
          <Text style={styles.headerTitle}>
            {searchParams.from} → {searchParams.to}
          </Text>
          <Text style={styles.headerSubtitle}>
            {flights.length} flights found
          </Text>
        </View>
        <TouchableOpacity>
          <Icon name="filter-list" size={24} color="white" />
        </TouchableOpacity>
      </View>

      {/* Sort Options */}
      <View style={styles.sortContainer}>
        {[
          { key: 'price', label: 'Price', icon: 'attach-money' },
          { key: 'duration', label: 'Duration', icon: 'schedule' },
          { key: 'departure', label: 'Departure', icon: 'flight-takeoff' }
        ].map(sort => (
          <TouchableOpacity
            key={sort.key}
            style={[
              styles.sortButton,
              sortBy === sort.key && styles.activeSortButton
            ]}
            onPress={() => sortFlights(sort.key)}
          >
            <Icon 
              name={sort.icon} 
              size={16} 
              color={sortBy === sort.key ? '#2196F3' : '#666'} 
            />
            <Text style={[
              styles.sortText,
              sortBy === sort.key && styles.activeSortText
            ]}>
              {sort.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Results List */}
      <FlatList
        data={flights}
        keyExtractor={item => item.id}
        renderItem={({ item, index }) => (
          <FlightCard
            flight={item}
            onPress={() => handleFlightSelect(item)}
            animationDelay={index * 100}
          />
        )}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />
    </View>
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
    backgroundColor: '#2196F3',
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
    paddingBottom: 20,
  },
  headerContent: {
    flex: 1,
    alignItems: 'center',
    marginHorizontal: 20,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'white',
  },
  headerSubtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    marginTop: 2,
  },
  sortContainer: {
    flexDirection: 'row',
    backgroundColor: 'white',
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  sortButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 12,
    backgroundColor: '#F5F5F5',
  },
  activeSortButton: {
    backgroundColor: '#E3F2FD',
  },
  sortText: {
    fontSize: 12,
    color: '#666',
    marginLeft: 4,
  },
  activeSortText: {
    color: '#2196F3',
    fontWeight: 'bold',
  },
  listContainer: {
    padding: 20,
  },
});

export default ResultsScreen;
