import { create } from 'zustand';

// Since we are mocking a database for the demo, we will use zustand to keep our state in memory.
// It will handle Users, Auras (posts), Points, Titles, Quests, and Events (NGO activities).

const useStore = create((set) => ({
  // Current logged in user
  user: {
    id: 'user_1',
    name: 'Player One',
    avatar: 'https://api.dicebear.com/7.x/bottts/png?seed=Felix',
    points: 150,
    titles: ['Newbie Explorer', 'Local Vibe Checker'],
  },

  // Mock global auras (posts)
  auras: [
    {
      id: 'aura_1',
      userId: 'user_2',
      userName: 'Alice',
      userAvatar: 'https://api.dicebear.com/7.x/bottts/png?seed=Alice',
      type: 'vibe',
      latitude: 40.7128,
      longitude: -74.0060,
      image: 'https://images.unsplash.com/photo-1522083165195-3444bed50e47?auto=format&fit=crop&w=500&q=60',
      description: 'Chilling at Central Park',
      aiSummary: 'A peaceful moment of urban reflection.',
      vibeColor: '#4CAF50',
      timestamp: Date.now() - 3600000,
      likes: 12,
    },
    {
      id: 'aura_2',
      userId: 'user_3',
      userName: 'Bob',
      userAvatar: 'https://api.dicebear.com/7.x/bottts/png?seed=Bob',
      type: 'ngo',
      latitude: 40.7158,
      longitude: -74.0160,
      image: 'https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?auto=format&fit=crop&w=500&q=60',
      description: 'Helping out at the community garden!',
      aiSummary: 'Making the world a greener place, one plant at a time.',
      vibeColor: '#FF9800',
      timestamp: Date.now() - 7200000,
      likes: 45,
    },
    {
      id: 'aura_3',
      userId: 'user_4',
      userName: 'Charlie',
      userAvatar: 'https://api.dicebear.com/7.x/bottts/png?seed=Charlie',
      type: 'tourist',
      latitude: 40.7328,
      longitude: -73.9960,
      image: 'https://images.unsplash.com/photo-1555529771-835f59bfc5bc?auto=format&fit=crop&w=500&q=60',
      description: 'Visiting the Empire State Building',
      aiSummary: 'Touching the sky in the city that never sleeps.',
      vibeColor: '#2196F3',
      timestamp: Date.now() - 14400000,
      likes: 120,
    }
  ],

  // Active quests
  quests: [
    {
      id: 'quest_1',
      title: 'Downtown Explorer',
      description: 'Upload a Vibe from downtown to earn 50 bonus points!',
      targetLatitude: 40.7128,
      targetLongitude: -74.0060,
      radius: 5000, // meters
      pointsReward: 50,
      expiresAt: Date.now() + 14400000, // 4 hours from now
    }
  ],

  // Actions
  addAura: (aura) => set((state) => {
    // Check if aura completes any quest
    let earnedPoints = 10; // Base points for posting
    const updatedQuests = [...state.quests];

    // Simple quest checking logic based on distance could go here
    // For now, we'll just add base points.

    return {
      auras: [aura, ...state.auras],
      user: { ...state.user, points: state.user.points + earnedPoints }
    };
  }),

  addPoints: (points) => set((state) => ({
    user: { ...state.user, points: state.user.points + points }
  })),

  addTitle: (title) => set((state) => ({
    user: { ...state.user, titles: [...new Set([...state.user.titles, title])] }
  }))
}));

export default useStore;
