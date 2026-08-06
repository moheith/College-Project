// This is a mock AI service. In a real app, you would securely call Gemini or OpenAI API from a backend.
// We simulate the API call here for the demo.

export const generateAuraAI = async (photoUri, textDescription, location) => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1500));

  // Here we would typically send:
  // - The image file (base64 or formData)
  // - The text description
  // - The latitude/longitude to a reverse-geocoding service to get the city/place name

  // Mocking the reverse geocoding
  const placeName = location ? "Times Square, NY" : "Unknown Location";

  // Mocking the AI response
  const vibes = [
    { color: '#FF5722', title: 'Chaotic Energy', desc: `Radiating intense energy from ${placeName}.` },
    { color: '#03A9F4', title: 'Chill Vibes', desc: `A peaceful moment captured at ${placeName}.` },
    { color: '#9C27B0', title: 'Mystic Aura', desc: `Something magical is happening at ${placeName}.` },
    { color: '#4CAF50', title: 'Nature Lover', desc: `Connecting with the earth at ${placeName}.` },
    { color: '#FFC107', title: 'Golden Hour', desc: `Basking in the glow near ${placeName}.` },
  ];

  // Pick a random vibe based on the mock
  const randomVibe = vibes[Math.floor(Math.random() * vibes.length)];

  return {
    aiSummary: `AI generated: ${randomVibe.desc} Context: "${textDescription}"`,
    vibeColor: randomVibe.color,
    vibeTitle: randomVibe.title,
  };
};
