import React from 'react';
import { StyleSheet, View, Text, ScrollView, Image } from 'react-native';
import useStore from '../store';

export default function ProfileScreen() {
  const user = useStore(state => state.user);
  const auras = useStore(state => state.auras.filter(a => a.userId === user.id));
  const quests = useStore(state => state.quests);

  return (
    <ScrollView style={styles.container}>
      {/* Header / Profile Info */}
      <View style={styles.header}>
        <Image source={{ uri: user.avatar }} style={styles.avatar} />
        <Text style={styles.name}>{user.name}</Text>

        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>{user.points}</Text>
            <Text style={styles.statLabel}>Vibe Points</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>{auras.length}</Text>
            <Text style={styles.statLabel}>Auras Cast</Text>
          </View>
        </View>
      </View>

      {/* Titles Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🏆 Earned Titles</Text>
        <View style={styles.titlesContainer}>
          {user.titles.map((title, index) => (
            <View key={index} style={styles.titleBadge}>
              <Text style={styles.titleText}>{title}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Active Quests */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🎯 Active Quests (Updates every 4hrs)</Text>
        {quests.map(quest => (
          <View key={quest.id} style={styles.questCard}>
            <Text style={styles.questTitle}>{quest.title}</Text>
            <Text style={styles.questDesc}>{quest.description}</Text>
            <View style={styles.rewardBox}>
               <Text style={styles.rewardText}>Reward: +{quest.pointsReward} Points</Text>
            </View>
          </View>
        ))}
      </View>

      {/* Recent Activity */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>📸 Your Recent Auras</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.historyScroll}>
          {auras.map(aura => (
            <View key={aura.id} style={styles.historyCard}>
              <Image source={{ uri: aura.image }} style={styles.historyImage} />
              <View style={[styles.colorStrip, { backgroundColor: aura.vibeColor }]} />
            </View>
          ))}
          {auras.length === 0 && (
             <Text style={styles.emptyText}>You haven't shared any vibes yet!</Text>
          )}
        </ScrollView>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  header: {
    alignItems: 'center',
    padding: 30,
    paddingTop: 60,
    backgroundColor: '#1a1a1a',
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 3,
    borderColor: '#6200EE',
    marginBottom: 15,
  },
  name: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
  },
  statBox: {
    alignItems: 'center',
  },
  statValue: {
    color: '#03DAC6',
    fontSize: 22,
    fontWeight: 'bold',
  },
  statLabel: {
    color: '#888',
    marginTop: 5,
  },
  section: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#222',
  },
  sectionTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  titlesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  titleBadge: {
    backgroundColor: '#333',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#555',
  },
  titleText: {
    color: '#FFD700',
    fontWeight: 'bold',
  },
  questCard: {
    backgroundColor: '#222',
    padding: 15,
    borderRadius: 15,
    borderLeftWidth: 4,
    borderLeftColor: '#FFD700',
  },
  questTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  questDesc: {
    color: '#bbb',
    marginBottom: 10,
  },
  rewardBox: {
    backgroundColor: '#333',
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
  },
  rewardText: {
    color: '#03DAC6',
    fontWeight: 'bold',
    fontSize: 12,
  },
  historyScroll: {
    flexDirection: 'row',
  },
  historyCard: {
    width: 100,
    height: 100,
    borderRadius: 10,
    marginRight: 15,
    overflow: 'hidden',
    position: 'relative',
  },
  historyImage: {
    width: '100%',
    height: '100%',
  },
  colorStrip: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 5,
  },
  emptyText: {
    color: '#666',
    fontStyle: 'italic',
  }
});
