import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import * as Animatable from 'react-native-animatable';
import Icon from 'react-native-vector-icons/MaterialIcons';

const EmptyState = ({
  icon = 'search-off',
  title = 'No results found',
  message = 'Try adjusting your search criteria',
  actionText = 'Try Again',
  onActionPress = null,
  animationDelay = 0
}) => {
  return (
    <Animatable.View 
      animation="fadeInUp" 
      delay={animationDelay}
      duration={800}
      style={styles.container}
    >
      <Animatable.View 
        animation="bounceIn" 
        delay={animationDelay + 200}
        style={styles.iconContainer}
      >
        <Icon name={icon} size={64} color="#CCCCCC" />
      </Animatable.View>

      <Text style={styles.title}>{title}</Text>
      <Text style={styles.message}>{message}</Text>

      {onActionPress && (
        <Animatable.View 
          animation="fadeInUp" 
          delay={animationDelay + 400}
        >
          <TouchableOpacity style={styles.actionButton} onPress={onActionPress}>
            <Text style={styles.actionText}>{actionText}</Text>
          </TouchableOpacity>
        </Animatable.View>
      )}
    </Animatable.View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  iconContainer: {
    marginBottom: 24,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 12,
  },
  message: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 32,
  },
  actionButton: {
    backgroundColor: '#2196F3',
    paddingHorizontal: 32,
    paddingVertical: 12,
    borderRadius: 8,
  },
  actionText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default EmptyState;
