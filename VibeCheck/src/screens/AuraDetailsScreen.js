import React from 'react';
import { StyleSheet, View, Text, Image, ScrollView, TouchableOpacity } from 'react-native';

export default function AuraDetailsScreen({ route, navigation }) {
  const { aura } = route.params;

  return (
    <ScrollView style={styles.container}>
      <View style={styles.imageContainer}>
        <Image source={{ uri: aura.image }} style={styles.image} />
        <TouchableOpacity style={styles.closeButton} onPress={() => navigation.goBack()}>
          <Text style={styles.closeText}>X</Text>
        </TouchableOpacity>
        <View style={[styles.typeBadge, { backgroundColor: aura.vibeColor }]}>
           <Text style={styles.typeText}>{aura.type.toUpperCase()}</Text>
        </View>
      </View>

      <View style={styles.content}>
        <View style={styles.headerRow}>
          <Image source={{ uri: aura.userAvatar }} style={styles.avatar} />
          <View style={styles.headerText}>
            <Text style={styles.userName}>{aura.userName}</Text>
            <Text style={styles.timeText}>{new Date(aura.timestamp).toLocaleTimeString()}</Text>
          </View>
        </View>

        <Text style={styles.description}>"{aura.description}"</Text>

        <View style={styles.aiBox}>
           <Text style={styles.aiTitle}>✨ AI Vibe Analysis: {aura.vibeTitle || 'Detected'}</Text>
           <Text style={styles.aiText}>{aura.aiSummary}</Text>
        </View>

        <View style={styles.actionRow}>
           <TouchableOpacity style={styles.actionButton}>
              <Text style={styles.actionIcon}>❤️</Text>
              <Text style={styles.actionCount}>{aura.likes}</Text>
           </TouchableOpacity>
           <TouchableOpacity style={styles.actionButton}>
              <Text style={styles.actionIcon}>💬</Text>
              <Text style={styles.actionCount}>Reply</Text>
           </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  imageContainer: {
    width: '100%',
    height: 400,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  closeButton: {
    position: 'absolute',
    top: 50,
    right: 20,
    backgroundColor: 'rgba(0,0,0,0.5)',
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  typeBadge: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    paddingHorizontal: 15,
    paddingVertical: 5,
    borderRadius: 20,
  },
  typeText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 12,
  },
  content: {
    padding: 20,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 15,
  },
  userName: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  timeText: {
    color: '#888',
    fontSize: 12,
  },
  description: {
    color: '#eee',
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 25,
    fontStyle: 'italic',
  },
  aiBox: {
    backgroundColor: '#1a1a1a',
    padding: 15,
    borderRadius: 15,
    borderLeftWidth: 4,
    borderLeftColor: '#6200EE',
    marginBottom: 30,
  },
  aiTitle: {
    color: '#6200EE',
    fontWeight: 'bold',
    marginBottom: 8,
  },
  aiText: {
    color: '#ddd',
    lineHeight: 20,
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    borderTopWidth: 1,
    borderTopColor: '#333',
    paddingTop: 20,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 30,
    backgroundColor: '#222',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 20,
  },
  actionIcon: {
    fontSize: 16,
    marginRight: 8,
  },
  actionCount: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
