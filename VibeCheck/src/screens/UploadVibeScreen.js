import React, { useState } from 'react';
import { StyleSheet, View, Text, TextInput, TouchableOpacity, Image, ActivityIndicator } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { generateAuraAI } from '../services/aiService';
import useStore from '../store';
import 'react-native-get-random-values';
import { v4 as uuidv4 } from 'uuid';

export default function UploadVibeScreen({ route, navigation }) {
  const { location } = route.params || {};
  const [image, setImage] = useState(null);
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [type, setType] = useState('vibe'); // vibe, ngo, tourist

  const user = useStore(state => state.user);
  const addAura = useStore(state => state.addAura);

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.5,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const handleUpload = async () => {
    if (!image) {
      alert("Please select an image first!");
      return;
    }

    setLoading(true);

    try {
      // 1. Call AI to analyze image + text + location
      const aiResult = await generateAuraAI(image, description, location);

      // 2. Create the new Aura object
      const newAura = {
        id: uuidv4(),
        userId: user.id,
        userName: user.name,
        userAvatar: user.avatar,
        type: type,
        latitude: location ? location.coords.latitude : 40.7128 + (Math.random() - 0.5) * 0.01, // fallback slightly randomized
        longitude: location ? location.coords.longitude : -74.0060 + (Math.random() - 0.5) * 0.01,
        image: image,
        description: description,
        aiSummary: aiResult.aiSummary,
        vibeColor: aiResult.vibeColor,
        vibeTitle: aiResult.vibeTitle,
        timestamp: Date.now(),
        likes: 0,
      };

      // 3. Save to store (this also calculates points)
      addAura(newAura);

      setLoading(false);
      navigation.goBack();

    } catch (error) {
      setLoading(false);
      alert("Error generating Aura");
      console.error(error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Share Your Vibe</Text>

      <TouchableOpacity style={styles.imagePicker} onPress={pickImage}>
        {image ? (
          <Image source={{ uri: image }} style={styles.imagePreview} />
        ) : (
          <View style={styles.placeholder}>
            <Text style={styles.placeholderText}>📷 Tap to select a photo</Text>
          </View>
        )}
      </TouchableOpacity>

      <TextInput
        style={styles.input}
        placeholder="What's the vibe?"
        placeholderTextColor="#888"
        value={description}
        onChangeText={setDescription}
        multiline
      />

      <View style={styles.typeSelector}>
        <TouchableOpacity
          style={[styles.typeButton, type === 'vibe' && styles.typeButtonActive]}
          onPress={() => setType('vibe')}
        >
          <Text style={styles.typeText}>✨ Vibe</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.typeButton, type === 'tourist' && styles.typeButtonActive]}
          onPress={() => setType('tourist')}
        >
          <Text style={styles.typeText}>🗺️ Tourist</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.typeButton, type === 'ngo' && styles.typeButtonActive]}
          onPress={() => setType('ngo')}
        >
          <Text style={styles.typeText}>🤝 NGO/Community</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        style={[styles.uploadButton, loading && styles.uploadButtonDisabled]}
        onPress={handleUpload}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.uploadButtonText}>Analyze & Post Aura</Text>
        )}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
    padding: 20,
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 20,
    marginTop: 40,
  },
  imagePicker: {
    width: '100%',
    height: 250,
    backgroundColor: '#222',
    borderRadius: 15,
    overflow: 'hidden',
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#333',
  },
  imagePreview: {
    width: '100%',
    height: '100%',
  },
  placeholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    color: '#888',
    fontSize: 16,
  },
  input: {
    backgroundColor: '#222',
    color: '#fff',
    borderRadius: 10,
    padding: 15,
    fontSize: 16,
    minHeight: 100,
    textAlignVertical: 'top',
    marginBottom: 20,
  },
  typeSelector: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  typeButton: {
    flex: 1,
    padding: 10,
    backgroundColor: '#333',
    borderRadius: 20,
    marginHorizontal: 5,
    alignItems: 'center',
  },
  typeButtonActive: {
    backgroundColor: '#6200EE',
  },
  typeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  uploadButton: {
    backgroundColor: '#03DAC6',
    padding: 18,
    borderRadius: 30,
    alignItems: 'center',
  },
  uploadButtonDisabled: {
    backgroundColor: '#555',
  },
  uploadButtonText: {
    color: '#000',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
