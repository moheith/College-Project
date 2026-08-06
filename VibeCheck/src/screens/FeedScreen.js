import React from 'react';
import { StyleSheet, View, Text, FlatList, TouchableOpacity, Image } from 'react-native';
import useStore from '../store';

export default function FeedScreen({ navigation }) {
  const auras = useStore(state => state.auras);

  // Filter for NGO and Tourist spots for the community feed
  const communityPosts = auras.filter(a => a.type === 'ngo' || a.type === 'tourist');

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate('AuraDetails', { aura: item })}
    >
      <View style={styles.header}>
        <Image source={{ uri: item.userAvatar }} style={styles.avatar} />
        <View>
          <Text style={styles.userName}>{item.userName}</Text>
          <View style={[styles.typeBadge, { backgroundColor: item.type === 'ngo' ? '#FF9800' : '#2196F3' }]}>
            <Text style={styles.typeText}>{item.type.toUpperCase()}</Text>
          </View>
        </View>
      </View>

      <Image source={{ uri: item.image }} style={styles.mainImage} />

      <View style={styles.content}>
        <Text style={styles.description} numberOfLines={2}>"{item.description}"</Text>
        <View style={styles.aiBox}>
          <Text style={styles.aiText} numberOfLines={1}>✨ {item.aiSummary}</Text>
        </View>

        {item.type === 'ngo' && (
          <TouchableOpacity style={styles.joinButton}>
            <Text style={styles.joinButtonText}>🤝 Navigate & Join Activity</Text>
          </TouchableOpacity>
        )}
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.screenTitle}>Community Impact & Hotspots</Text>
      <FlatList
        data={communityPosts}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContainer}
        ListEmptyComponent={<Text style={styles.emptyText}>No community events nearby.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  screenTitle: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
    padding: 20,
    paddingTop: 50,
    backgroundColor: '#111',
  },
  listContainer: {
    padding: 15,
  },
  card: {
    backgroundColor: '#1a1a1a',
    borderRadius: 15,
    marginBottom: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#333',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 10,
  },
  userName: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  typeBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
    marginTop: 4,
  },
  typeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  mainImage: {
    width: '100%',
    height: 200,
  },
  content: {
    padding: 15,
  },
  description: {
    color: '#eee',
    fontSize: 14,
    marginBottom: 10,
    fontStyle: 'italic',
  },
  aiBox: {
    backgroundColor: '#2a2a2a',
    padding: 10,
    borderRadius: 8,
    marginBottom: 15,
  },
  aiText: {
    color: '#aaa',
    fontSize: 12,
  },
  joinButton: {
    backgroundColor: '#4CAF50',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  joinButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  emptyText: {
    color: '#666',
    textAlign: 'center',
    marginTop: 40,
  }
});
