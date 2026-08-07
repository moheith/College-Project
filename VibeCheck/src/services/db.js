import { openDB } from 'idb';
import { v4 as uuidv4 } from 'uuid';

const DB_NAME = 'vibecheck_db';
const DB_VERSION = 1;

export const initDB = async () => {
  return openDB(DB_NAME, DB_VERSION, {
    upgrade(db) {
      if (!db.objectStoreNames.contains('users')) {
        db.createObjectStore('users', { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains('posts')) {
        const postStore = db.createObjectStore('posts', { keyPath: 'id' });
        postStore.createIndex('timestamp', 'timestamp');
        postStore.createIndex('userId', 'userId');
      }
      if (!db.objectStoreNames.contains('comments')) {
        const commentStore = db.createObjectStore('comments', { keyPath: 'id' });
        commentStore.createIndex('postId', 'postId');
      }
    },
  });
};

// --- Mock Seed Data ---
const seedData = async (db) => {
  const tx = db.transaction(['users', 'posts'], 'readwrite');
  const userStore = tx.objectStore('users');
  const postStore = tx.objectStore('posts');

  const count = await userStore.count();
  if (count === 0) {
    const defaultUser = {
      id: 'current_user',
      name: 'Agent Smith',
      handle: '@smith_matrix',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Smith',
      points: 1250,
      level: 12,
      bio: 'Exploring the digital frontier.',
      joinedAt: Date.now() - 86400000 * 30, // 30 days ago
    };
    await userStore.put(defaultUser);

    const mockPosts = [
      {
        id: uuidv4(),
        userId: 'system_bot',
        userName: 'Nexus Observer',
        userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Nexus',
        handle: '@nexus',
        type: 'anomaly',
        latitude: 40.7128,
        longitude: -74.0060,
        image: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=800&q=80',
        description: 'High energy density detected in the financial sector. Multiple nodes converging.',
        aiSummary: 'Sentiment: Hyperactive. Activity profile indicates structured gathering.',
        vibeColor: '#8b5cf6', // Violet
        timestamp: Date.now() - 3600000,
        likes: 342,
        commentCount: 45
      },
      {
        id: uuidv4(),
        userId: 'system_bot_2',
        userName: 'Eco Monitor',
        userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Eco',
        handle: '@ecomonitor',
        type: 'initiative',
        latitude: 40.7158,
        longitude: -74.0160,
        image: 'https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?auto=format&fit=crop&w=800&q=80',
        description: 'Urban reforestation effort reaching 80% completion status. Requesting auxiliary units.',
        aiSummary: 'Sentiment: Cooperative. Environmental impact metrics highly positive.',
        vibeColor: '#10b981', // Emerald
        timestamp: Date.now() - 8640000,
        likes: 890,
        commentCount: 112
      }
    ];

    for (const post of mockPosts) {
      await postStore.put(post);
    }
  }
};

// Initialize on load
initDB().then(db => seedData(db));

// --- Database Operations ---

export const getPosts = async () => {
  const db = await initDB();
  const posts = await db.getAllFromIndex('posts', 'timestamp');
  return posts.reverse(); // newest first
};

export const createPost = async (postData) => {
  const db = await initDB();
  const tx = db.transaction(['posts', 'users'], 'readwrite');

  const post = {
    ...postData,
    id: uuidv4(),
    timestamp: Date.now(),
    likes: 0,
    commentCount: 0
  };

  await tx.objectStore('posts').add(post);

  // Award points to user
  const userStore = tx.objectStore('users');
  const user = await userStore.get(postData.userId);
  if (user) {
    user.points += 50;
    await userStore.put(user);
  }

  await tx.done;
  return post;
};

export const getCommentsForPost = async (postId) => {
  const db = await initDB();
  const tx = db.transaction('comments', 'readonly');
  const index = tx.store.index('postId');
  return await index.getAll(postId);
};

export const addComment = async (postId, text, user) => {
  const db = await initDB();
  const tx = db.transaction(['comments', 'posts'], 'readwrite');

  const comment = {
    id: uuidv4(),
    postId,
    userId: user.id,
    userName: user.name,
    userAvatar: user.avatar,
    text,
    timestamp: Date.now()
  };

  await tx.objectStore('comments').add(comment);

  const post = await tx.objectStore('posts').get(postId);
  if (post) {
    post.commentCount += 1;
    await tx.objectStore('posts').put(post);
  }

  await tx.done;
  return comment;
};

export const toggleLike = async (postId) => {
  const db = await initDB();
  const tx = db.transaction('posts', 'readwrite');
  const post = await tx.objectStore('posts').get(postId);

  if (post) {
    post.likes += 1; // Simplified for demo; real app tracks user likes
    await tx.objectStore('posts').put(post);
  }
  await tx.done;
};

export const getCurrentUser = async () => {
  const db = await initDB();
  return await db.get('users', 'current_user');
};
