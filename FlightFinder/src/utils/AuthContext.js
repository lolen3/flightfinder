import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { showMessage } from 'react-native-flash-message';

const AuthContext = createContext({});

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuthState();
  }, []);

  const checkAuthState = async () => {
    try {
      const userData = await AsyncStorage.getItem('userToken');
      const userProfile = await AsyncStorage.getItem('userProfile');

      if (userData && userProfile) {
        setUser(JSON.parse(userProfile));
      }
    } catch (error) {
      console.error('Error checking auth state:', error);
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    try {
      setLoading(true);

      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Mock authentication - replace with real API
      if (email && password) {
        const userData = {
          id: Date.now().toString(),
          email,
          name: email.split('@')[0],
          avatar: null,
          joinDate: new Date().toISOString(),
        };

        await AsyncStorage.setItem('userToken', 'authenticated');
        await AsyncStorage.setItem('userProfile', JSON.stringify(userData));

        setUser(userData);

        showMessage({
          message: 'Welcome back!',
          description: `Logged in successfully as ${userData.name}`,
          type: 'success',
          duration: 3000,
        });

        return { success: true };
      } else {
        throw new Error('Invalid credentials');
      }
    } catch (error) {
      showMessage({
        message: 'Login Failed',
        description: error.message || 'Please check your credentials',
        type: 'danger',
        duration: 4000,
      });
      return { success: false, error: error.message };
    } finally {
      setLoading(false);
    }
  };

  const register = async (name, email, password) => {
    try {
      setLoading(true);

      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Mock registration - replace with real API
      if (name && email && password) {
        const userData = {
          id: Date.now().toString(),
          email,
          name,
          avatar: null,
          joinDate: new Date().toISOString(),
        };

        await AsyncStorage.setItem('userToken', 'authenticated');
        await AsyncStorage.setItem('userProfile', JSON.stringify(userData));

        setUser(userData);

        showMessage({
          message: 'Account Created!',
          description: `Welcome to FlightFinder, ${name}!`,
          type: 'success',
          duration: 3000,
        });

        return { success: true };
      } else {
        throw new Error('Please fill in all fields');
      }
    } catch (error) {
      showMessage({
        message: 'Registration Failed',
        description: error.message || 'Please try again',
        type: 'danger',
        duration: 4000,
      });
      return { success: false, error: error.message };
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      await AsyncStorage.removeItem('userToken');
      await AsyncStorage.removeItem('userProfile');
      setUser(null);

      showMessage({
        message: 'Logged Out',
        description: 'You have been successfully logged out',
        type: 'info',
        duration: 2000,
      });
    } catch (error) {
      console.error('Error logging out:', error);
    }
  };

  const updateProfile = async (updatedData) => {
    try {
      const updatedUser = { ...user, ...updatedData };
      await AsyncStorage.setItem('userProfile', JSON.stringify(updatedUser));
      setUser(updatedUser);

      showMessage({
        message: 'Profile Updated',
        description: 'Your profile has been updated successfully',
        type: 'success',
        duration: 2000,
      });

      return { success: true };
    } catch (error) {
      showMessage({
        message: 'Update Failed',
        description: error.message || 'Failed to update profile',
        type: 'danger',
        duration: 3000,
      });
      return { success: false, error: error.message };
    }
  };

  const value = {
    user,
    loading,
    login,
    register,
    logout,
    updateProfile,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;
