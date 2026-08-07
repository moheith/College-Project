import { create } from 'zustand';
import { getPosts, getCurrentUser, createPost, toggleLike, addComment } from '../services/db';

const useStore = create((set, get) => ({
  user: null,
  posts: [],
  isLoading: true,

  // Simulated Radar/Active Zones for enterprise map
  activeZones: [
    { id: 'zone_1', lat: 40.7128, lng: -74.0060, radius: 1000, intensity: 0.8, type: 'anomaly' },
    { id: 'zone_2', lat: 40.7328, lng: -73.9960, radius: 800, intensity: 0.5, type: 'initiative' }
  ],

  initStore: async () => {
    set({ isLoading: true });
    try {
      const [user, posts] = await Promise.all([
        getCurrentUser(),
        getPosts()
      ]);
      set({ user, posts, isLoading: false });
    } catch (e) {
      console.error("Failed to init store", e);
      set({ isLoading: false });
    }
  },

  addAura: async (postData) => {
    const newPost = await createPost(postData);
    set(state => ({
      posts: [newPost, ...state.posts],
      user: { ...state.user, points: state.user.points + 50 }
    }));
  },

  likePost: async (postId) => {
    // Optimistic update
    set(state => ({
      posts: state.posts.map(p => p.id === postId ? { ...p, likes: p.likes + 1 } : p)
    }));
    await toggleLike(postId);
  },

  refreshFeed: async () => {
    const posts = await getPosts();
    set({ posts });
  }
}));

export default useStore;
