import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import * as Animatable from 'react-native-animatable';

const { width } = Dimensions.get('window');

const FlightCard = ({ 
  flight, 
  onPress, 
  animationDelay = 0,
  showBookButton = true 
}) => {
  const formatTime = (dateString) => {
    return new Date(dateString).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
  };

  const formatDuration = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
    });
  };

  const leg = flight.legs?.[0] || {};
  const price = flight.price || {};

  return (
    <Animatable.View 
      animation="fadeInUp" 
      delay={animationDelay}
      duration={600}
    >
      <TouchableOpacity 
        style={styles.container}
        onPress={onPress}
        activeOpacity={0.8}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.priceContainer}>
            <Text style={styles.price}>{price.formatted || 'N/A'}</Text>
            <Text style={styles.priceLabel}>per person</Text>
          </View>

          {leg.carriers?.marketing?.[0] && (
            <View style={styles.airlineContainer}>
              <Text style={styles.airlineName}>
                {leg.carriers.marketing[0].name}
              </Text>
            </View>
          )}
        </View>

        {/* Flight Route */}
        <View style={styles.routeContainer}>
          <View style={styles.cityContainer}>
            <Text style={styles.cityCode}>
              {leg.origin?.displayCode || 'N/A'}
            </Text>
            <Text style={styles.cityName}>
              {leg.origin?.name?.split(' ')?.[0] || 'Origin'}
            </Text>
            <Text style={styles.time}>
              {leg.departure ? formatTime(leg.departure) : '--:--'}
            </Text>
          </View>

          <View style={styles.flightPath}>
            <View style={styles.durationContainer}>
              <Text style={styles.duration}>
                {leg.durationInMinutes ? formatDuration(leg.durationInMinutes) : 'N/A'}
              </Text>
            </View>
            <View style={styles.pathLine}>
              <View style={styles.pathDot} />
              <View style={styles.line} />
              <Icon name="flight" size={16} color="#2196F3" />
              <View style={styles.line} />
              <View style={styles.pathDot} />
            </View>
            <Text style={styles.stops}>
              {leg.segments?.length > 1 ? `${leg.segments.length - 1} stops` : 'Direct'}
            </Text>
          </View>

          <View style={styles.cityContainer}>
            <Text style={styles.cityCode}>
              {leg.destination?.displayCode || 'N/A'}
            </Text>
            <Text style={styles.cityName}>
              {leg.destination?.name?.split(' ')?.[0] || 'Destination'}
            </Text>
            <Text style={styles.time}>
              {leg.arrival ? formatTime(leg.arrival) : '--:--'}
            </Text>
          </View>
        </View>

        {/* Flight Details */}
        <View style={styles.detailsContainer}>
          {leg.departure && (
            <View style={styles.detailItem}>
              <Icon name="date-range" size={14} color="#666" />
              <Text style={styles.detailText}>
                {formatDate(leg.departure)}
              </Text>
            </View>
          )}

          {leg.segments?.[0]?.flightNumber && (
            <View style={styles.detailItem}>
              <Icon name="flight" size={14} color="#666" />
              <Text style={styles.detailText}>
                {leg.segments[0].flightNumber}
              </Text>
            </View>
          )}
        </View>

        {/* Book Button */}
        {showBookButton && (
          <TouchableOpacity style={styles.bookButton} onPress={onPress}>
            <Text style={styles.bookButtonText}>Select Flight</Text>
            <Icon name="arrow-forward" size={16} color="#FFFFFF" />
          </TouchableOpacity>
        )}
      </TouchableOpacity>
    </Animatable.View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  priceContainer: {
    alignItems: 'flex-start',
  },
  price: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2196F3',
  },
  priceLabel: {
    fontSize: 12,
    color: '#666',
  },
  airlineContainer: {
    alignItems: 'flex-end',
  },
  airlineName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  routeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  cityContainer: {
    flex: 1,
    alignItems: 'center',
  },
  cityCode: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  cityName: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  time: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginTop: 4,
  },
  flightPath: {
    flex: 2,
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  durationContainer: {
    marginBottom: 8,
  },
  duration: {
    fontSize: 12,
    color: '#666',
    fontWeight: '500',
  },
  pathLine: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    marginBottom: 8,
  },
  pathDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#2196F3',
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: '#E0E0E0',
  },
  stops: {
    fontSize: 10,
    color: '#666',
  },
  detailsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  detailText: {
    fontSize: 12,
    color: '#666',
    marginLeft: 4,
  },
  bookButton: {
    backgroundColor: '#2196F3',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 12,
    borderRadius: 8,
    marginTop: 12,
  },
  bookButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
    marginRight: 8,
  },
});

export default FlightCard;
