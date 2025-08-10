import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, Alert } from 'react-native-web';
import * as Location from 'expo-location';
import styles from '../utils/styles';

export default function SignIn({ onSignIn }) {
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [loading, setLoading] = useState(false);

  const getCurrentLocation = async () => {
    setLoading(true);
    try {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission denied', 'Location permission is needed to set your address');
        setLoading(false);
        return;
      }

      let location = await Location.getCurrentPositionAsync({});
      const [place] = await Location.reverseGeocodeAsync({
        latitude: location.coords.latitude,
        longitude: location.coords.longitude
      });
      
      if (place) {
        const fullAddress = `${place.street || ''}, ${place.city || ''}, ${place.region || ''}`.replace(/^, |, $|, , /g, ', ').replace(/^, |, $/g, '');
        setAddress(fullAddress);
      }
    } catch (error) {
      console.error('Location error:', error);
      Alert.alert('Error', 'Failed to get current location. Please enter manually.');
    } finally {
      setLoading(false);
    }
  };

  const handleSignIn = () => {
    if (!name.trim()) {
      Alert.alert('Error', 'Please enter your name');
      return;
    }
    if (!address.trim()) {
      Alert.alert('Error', 'Please enter your address');
      return;
    }

    onSignIn({
      name: name.trim(),
      address: address.trim()
    });
  };

  return (
    <View style={[styles.container, styles.centerContent]}>
      <Text style={styles.welcomeTitle}>Welcome to Tindi</Text>
      <Text style={styles.welcomeMessage}>
        Join our community of food sharers and help reduce waste while feeding those in need.
      </Text>

      <View style={styles.signInCard}>
        <Text style={styles.signInTitle}>Get Started</Text>
        
        <TextInput
          style={styles.input}
          placeholder="Your Name"
          value={name}
          onChangeText={setName}
          autoCapitalize="words"
        />
        
        <TextInput
          style={[styles.input, styles.addressInput]}
          placeholder="Your Address"
          value={address}
          onChangeText={setAddress}
          multiline
          numberOfLines={3}
        />
        
        <Pressable 
          style={[styles.secondaryButton, loading && styles.disabledButton]} 
          onPress={getCurrentLocation}
          disabled={loading}
        >
          <Text style={[styles.secondaryButtonText, loading && styles.disabledButtonText]}>
            {loading ? 'Getting Location...' : '📍 Use Current Location'}
          </Text>
        </Pressable>
        
        <Pressable 
          style={[styles.primaryButton, styles.signInButton]} 
          onPress={handleSignIn}
        >
          <Text style={styles.buttonText}>Continue</Text>
        </Pressable>
      </View>
      
      <Text style={styles.footerText}>
        By continuing, you agree to share food safely and responsibly.
      </Text>
    </View>
  );
}