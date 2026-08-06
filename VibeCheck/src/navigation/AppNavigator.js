import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer, DarkTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import MapScreen from '../screens/MapScreen';
import UploadVibeScreen from '../screens/UploadVibeScreen';
import AuraDetailsScreen from '../screens/AuraDetailsScreen';
import ProfileScreen from '../screens/ProfileScreen';
import FeedScreen from '../screens/FeedScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#111',
          borderTopColor: '#333',
        },
        tabBarActiveTintColor: '#03DAC6',
        tabBarInactiveTintColor: '#888',
      }}
    >
      <Tab.Screen
        name="Map"
        component={MapScreen}
        options={{ tabBarIcon: () => <Text style={{fontSize: 20}}>🗺️</Text> }}
      />
      <Tab.Screen
        name="Community"
        component={FeedScreen}
        options={{ tabBarIcon: () => <Text style={{fontSize: 20}}>🌍</Text> }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ tabBarIcon: () => <Text style={{fontSize: 20}}>👤</Text> }}
      />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer theme={DarkTheme}>
      <Stack.Navigator screenOptions={{ headerShown: false, presentation: 'modal' }}>
        <Stack.Screen name="Main" component={MainTabs} />
        <Stack.Screen name="UploadVibe" component={UploadVibeScreen} />
        <Stack.Screen name="AuraDetails" component={AuraDetailsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

import { Text } from 'react-native';
