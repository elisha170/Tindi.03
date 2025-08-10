import React, { useState, useEffect } from 'react';
import { View, Text } from 'react-native-web';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import SignIn from './src/components/SignIn';
import DonateScreen from './src/screens/DonateScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import HistoryScreen from './src/screens/HistoryScreen';
import { saveUser, getUser } from './src/utils/storage';
import styles from './src/utils/styles';

const Tab = createBottomTabNavigator();

function MainTabs({ user, updateUser }) {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: '#6F4E37',
        tabBarInactiveTintColor: '#8B7D6B',
        tabBarStyle: {
          backgroundColor: '#FFFFF0',
          borderTopColor: '#E0E0E0'
        }
      }}
    >
      <Tab.Screen 
        name="Donate" 
        component={DonateScreen}
        options={{
          title: 'Donate Food',
          headerStyle: { backgroundColor: '#FFFFF0' },
          headerTintColor: '#6F4E37'
        }}
      />
      <Tab.Screen 
        name="History"
        options={{
          title: 'My Donations',
          headerStyle: { backgroundColor: '#FFFFF0' },
          headerTintColor: '#6F4E37'
        }}
      >
        {() => <HistoryScreen userId={user.id} />}
      </Tab.Screen>
      <Tab.Screen 
        name="Profile"
        options={{
          title: 'My Profile',
          headerStyle: { backgroundColor: '#FFFFF0' },
          headerTintColor: '#6F4E37'
        }}
      >
        {() => <ProfileScreen user={user} onUpdate={updateUser} />}
      </Tab.Screen>
    </Tab.Navigator>
  );
}

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadUser = async () => {
      try {
        const savedUser = await getUser();
        if (savedUser) {
          console.log("Loaded user:", savedUser);
          setUser(savedUser);
        }
      } catch (error) {
        console.error("Failed to load user:", error);
      } finally {
        setLoading(false);
      }
    };
    loadUser();
  }, []);

  const handleSignIn = (userData) => {
    const newUser = { 
      ...userData, 
      id: Date.now().toString(),
      createdAt: new Date().toISOString()
    };
    console.log("Signing in user:", newUser);
    saveUser(newUser);
    setUser(newUser);
  };

  const updateUser = (data) => {
    const updatedUser = { 
      ...user, 
      ...data,
      updatedAt: new Date().toISOString()
    };
    console.log("Updating user:", updatedUser);
    saveUser(updatedUser);
    setUser(updatedUser);
  };

  if (loading) {
    return (
      <View style={[styles.container, styles.centerContent]}>
        <Text style={styles.loadingText}>Loading Tindi...</Text>
      </View>
    );
  }

  if (!user) {
    return (
      <View style={[styles.container, { backgroundColor: '#FFFFF0' }]}>
        <SignIn onSignIn={handleSignIn} />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <MainTabs user={user} updateUser={updateUser} />
    </NavigationContainer>
  );
}