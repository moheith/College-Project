import React, { useState } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, Image, Dimensions } from 'react-native';
import useStore from '../store';

const { width, height } = Dimensions.get('window');

export default function MapScreen({ navigation }) {
  const auras = useStore(state => state.auras);
  const quests = useStore(state => state.quests);

  const handleMarkerPress = (aura) => {
    navigation.navigate('AuraDetails', { aura });
  };

  return (
    <View style={styles.container}>
      <View style={styles.mockMapContainer}>
        <Text style={styles.mockMapText}>🗺️ Map View (Mobile Only)</Text>
        <Text style={styles.mockMapSubText}>
          Native Google Maps cannot be rendered in this web preview.
          Please use the Expo Go app on Android for the full map experience.
        </Text>

        <View style={styles.auraList}>
          <Text style={styles.auraListTitle}>Available Auras (Click to view):</Text>
          {auras.map(aura => (
             <TouchableOpacity
               key={aura.id}
               style={[styles.markerContainer, { borderColor: aura.vibeColor, margin: 10 }]}
               onPress={() => handleMarkerPress(aura)}
             >
               <Image source={{ uri: aura.userAvatar }} style={styles.avatar} />
               <View style={[styles.markerBadge, { backgroundColor: aura.vibeColor }]} />
             </TouchableOpacity>
          ))}
        </View>
      </View>

      <TouchableOpacity style={styles.uploadButton} onPress={() => navigation.navigate('UploadVibe', { location: null })}>
        <Text style={styles.uploadButtonText}>📸 Share Vibe</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  mockMapContainer: {
    flex: 1,
    backgroundColor: '#111',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  mockMapText: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  mockMapSubText: {
    color: '#888',
    textAlign: 'center',
    marginBottom: 40,
  },
  auraList: {
    alignItems: 'center',
  },
  auraListTitle: {
    color: '#fff',
    marginBottom: 15,
  },
  markerContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 3,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  markerBadge: {
    position: 'absolute',
    bottom: -4,
    right: -4,
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#fff',
  },
  uploadButton: {
    position: 'absolute',
    bottom: 30,
    alignSelf: 'center',
    backgroundColor: '#6200EE',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 30,
  },
  uploadButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
