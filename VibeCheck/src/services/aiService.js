// Simulated AI service for generating Aura details
export const generateAuraAI = async (photoData, textDescription, location) => {
  // Simulate network delay for AI processing
  await new Promise(resolve => setTimeout(resolve, 1500));

  const placeName = location ? "Your Location" : "Unknown Location";

  const vibes = [
    { color: '#FF5722', title: 'Chaotic Energy', desc: `Radiating intense energy from ${placeName}.` },
    { color: '#03A9F4', title: 'Chill Vibes', desc: `A peaceful moment captured at ${placeName}.` },
    { color: '#9C27B0', title: 'Mystic Aura', desc: `Something magical is happening at ${placeName}.` },
    { color: '#4CAF50', title: 'Nature Lover', desc: `Connecting with the earth at ${placeName}.` },
    { color: '#FFC107', title: 'Golden Hour', desc: `Basking in the glow near ${placeName}.` },
  ];

  // Pick a random vibe
  const randomVibe = vibes[Math.floor(Math.random() * vibes.length)];

  return {
    aiSummary: `AI generated: ${randomVibe.desc} Context: "${textDescription}"`,
    vibeColor: randomVibe.color,
    vibeTitle: randomVibe.title,
  };
};
