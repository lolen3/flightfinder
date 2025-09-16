import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Platform,
} from 'react-native';
import * as Animatable from 'react-native-animatable';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useAuth } from '../utils/AuthContext';

const { width } = Dimensions.get('window');

const HomeScreen = ({ navigation }) => {
  const { user } = useAuth();
  const [currentHour] = useState(new Date().getHours());

  const getGreeting = () => {
    if (currentHour < 12) return 'Good morning';
    if (currentHour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  const popularDestinations = [
    {
      id: 1,
      city: 'New York',
      country: 'United States',
      code: 'NYC',
      price: '$299',
      image: '🗽',
      color: '#FF6B6B'
    },
    {
      id: 2,
      city: 'London',
      country: 'United Kingdom',
      code: 'LON',
      price: '$459',
      image: '🇬🇧',
      color: '#4ECDC4'
    },
    {
      id: 3,
      city: 'Tokyo',
      country: 'Japan',
      code: 'TYO',
      price: '$689',
      image: '🗾',
      color: '#45B7D1'
    },
    {
      id: 4,
      city: 'Dubai',
      country: 'UAE',
      code: 'DXB',
      price: '$399',
      image: '🏜️',
      color: '#FFA07A'
    },
    {
      id: 5,
      city: 'Paris',
      country: 'France',
      code: 'PAR',
      price: '$429',
      image: '🇫🇷',
      color: '#98D8C8'
    }
  ];

  const quickActions = [
    {
      id: 1,
      title: 'Flights',
      subtitle: 'Find flights',
      icon: 'flight-takeoff',
      color: '#2196F3',
      action: () => navigation.navigate('Search')
    },
    {
      id: 2,
      title: 'Hotels',
      subtitle: 'Book stays',
      icon: 'hotel',
      color: '#FF9800',
      action: () => console.log('Hotels coming soon!')
    },
    {
      id: 3,
      title: 'Car Rental',
      subtitle: 'Rent cars',
      icon: 'directions-car',
      color: '#4CAF50',
      action: () => console.log('Car rental coming soon!')
    },
    {
      id: 4,
      title: 'Activities',
      subtitle: 'Explore more',
      icon: 'local-activity',
      color: '#E91E63',
      action: () => console.log('Activities coming soon!')
    }
  ];

  const recentSearches = [
    { from: 'New York', to: 'London', date: 'Dec 25' },
    { from: 'San Francisco', to: 'Tokyo', date: 'Jan 15' },
  ];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <Animatable.View animation="fadeInLeft" duration={800}>
          <Text style={styles.greeting}>
            {getGreeting()}, {user?.name || 'Traveler'}!
          </Text>
          <Text style={styles.subGreeting}>Where would you like to go?</Text>
        </Animatable.View>

        <Animatable.View animation="fadeInRight" duration={800}>
          <TouchableOpacity 
            style={styles.profileButton}
            onPress={() => navigation.navigate('Profile')}
          >
            <Icon name="account-circle" size={40} color="#2196F3" />
          </TouchableOpacity>
        </Animatable.View>
      </View>

      {/* Quick Search */}
      <Animatable.View animation="fadeInUp" delay={200} duration={800}>
        <TouchableOpacity 
          style={styles.quickSearchCard}
          onPress={() => navigation.navigate('Search')}
        >
          <View style={styles.quickSearchContent}>
            <Icon name="search" size={24} color="#2196F3" />
            <View style={styles.quickSearchText}>
              <Text style={styles.quickSearchTitle}>Search flights</Text>
              <Text style={styles.quickSearchSubtitle}>Find the best deals worldwide</Text>
            </View>
          </View>
          <Icon name="arrow-forward-ios" size={16} color="#666" />
        </TouchableOpacity>
      </Animatable.View>

      {/* Quick Actions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.quickActionsGrid}>
          {quickActions.map((action, index) => (
            <Animatable.View 
              key={action.id}
              animation="zoomIn"
              delay={300 + (index * 100)}
              duration={600}
            >
              <TouchableOpacity 
                style={[styles.actionCard, { backgroundColor: action.color }]}
                onPress={action.action}
              >
                <Icon name={action.icon} size={28} color="#FFFFFF" />
                <Text style={styles.actionTitle}>{action.title}</Text>
                <Text style={styles.actionSubtitle}>{action.subtitle}</Text>
              </TouchableOpacity>
            </Animatable.View>
          ))}
        </View>
      </View>

      {/* Popular Destinations */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Popular Destinations</Text>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.destinationsContainer}
        >
          {popularDestinations.map((destination, index) => (
            <Animatable.View 
              key={destination.id}
              animation="slideInRight"
              delay={400 + (index * 150)}
              duration={800}
            >
              <TouchableOpacity 
                style={[styles.destinationCard, { borderLeftColor: destination.color }]}
                onPress={() => navigation.navigate('Search', { 
                  destination: destination.city 
                })}
              >
                <View style={styles.destinationHeader}>
                  <Text style={styles.destinationImage}>{destination.image}</Text>
                  <View style={styles.destinationInfo}>
                    <Text style={styles.destinationCity}>{destination.city}</Text>
                    <Text style={styles.destinationCountry}>{destination.country}</Text>
                  </View>
                </View>
                <View style={styles.destinationFooter}>
                  <Text style={styles.destinationPrice}>From {destination.price}</Text>
                  <Icon name="arrow-forward" size={16} color="#2196F3" />
                </View>
              </TouchableOpacity>
            </Animatable.View>
          ))}
        </ScrollView>
      </View>

      {/* Recent Searches */}
      {recentSearches.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent Searches</Text>
          {recentSearches.map((search, index) => (
            <Animatable.View 
              key={index}
              animation="fadeInUp"
              delay={600 + (index * 100)}
              duration={600}
            >
              <TouchableOpacity 
                style={styles.recentSearchCard}
                onPress={() => navigation.navigate('Search', { 
                  from: search.from, 
                  to: search.to 
                })}
              >
                <View style={styles.recentSearchContent}>
                  <Icon name="history" size={20} color="#666" />
                  <View style={styles.recentSearchDetails}>
                    <Text style={styles.recentSearchRoute}>
                      {search.from} → {search.to}
                    </Text>
                    <Text style={styles.recentSearchDate}>{search.date}</Text>
                  </View>
                </View>
                <Icon name="refresh" size={20} color="#2196F3" />
              </TouchableOpacity>
            </Animatable.View>
          ))}
        </View>
      )}

      {/* Bottom Spacing */}
      <View style={styles.bottomSpacing} />
    </ScrollView>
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
    backgroundColor: '#FFFFFF',
  },
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  subGreeting: {
    fontSize: 16,
    color: '#666',
    marginTop: 4,
  },
  profileButton: {
    padding: 8,
  },
  quickSearchCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    marginTop: 20,
    padding: 20,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  quickSearchContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  quickSearchText: {
    marginLeft: 16,
    flex: 1,
  },
  quickSearchTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  quickSearchSubtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  section: {
    marginTop: 32,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  actionCard: {
    width: (width - 60) / 2,
    padding: 20,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  actionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 12,
  },
  actionSubtitle: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.8)',
    marginTop: 4,
  },
  destinationsContainer: {
    paddingRight: 20,
  },
  destinationCard: {
    backgroundColor: '#FFFFFF',
    width: 200,
    marginRight: 16,
    padding: 16,
    borderRadius: 16,
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  destinationHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  destinationImage: {
    fontSize: 24,
    marginRight: 12,
  },
  destinationInfo: {
    flex: 1,
  },
  destinationCity: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  destinationCountry: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  destinationFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  destinationPrice: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#2196F3',
  },
  recentSearchCard: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  recentSearchContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  recentSearchDetails: {
    marginLeft: 12,
    flex: 1,
  },
  recentSearchRoute: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  recentSearchDate: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  bottomSpacing: {
    height: 100,
  },
});

export default HomeScreen;
