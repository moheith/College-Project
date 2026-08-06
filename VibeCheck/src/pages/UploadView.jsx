import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Image as ImageIcon, Loader2 } from 'lucide-react';
import useStore from '../store';
import { generateAuraAI } from '../services/aiService';
import { v4 as uuidv4 } from 'uuid';

export default function UploadView() {
  const navigate = useNavigate();
  const user = useStore(state => state.user);
  const addAura = useStore(state => state.addAura);

  const [image, setImage] = useState(null);
  const [description, setDescription] = useState('');
  const [type, setType] = useState('vibe');
  const [loading, setLoading] = useState(false);

  // Mock image upload via file input
  const handleImageChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const reader = new FileReader();
      reader.onload = (e) => setImage(e.target.result);
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!image) return alert("Please select an image!");

    setLoading(true);
    try {
      // Mock AI call
      const aiResult = await generateAuraAI(image, description, true);

      const newAura = {
        id: uuidv4(),
        userId: user.id,
        userName: user.name,
        userAvatar: user.avatar,
        type: type,
        latitude: 40.7128 + (Math.random() - 0.5) * 0.05, // Random near center for demo
        longitude: -74.0060 + (Math.random() - 0.5) * 0.05,
        image: image,
        description: description,
        aiSummary: aiResult.aiSummary,
        vibeColor: aiResult.vibeColor,
        vibeTitle: aiResult.vibeTitle,
        timestamp: Date.now(),
        likes: 0,
      };

      addAura(newAura);
      navigate('/'); // Go back to map
    } catch (err) {
      console.error(err);
      alert("Failed to analyze aura.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#121212] p-6 pb-24 relative z-[9999] text-white">
      <button onClick={() => navigate(-1)} className="absolute top-6 right-6 p-2 bg-gray-800 rounded-full">
        <X size={24} />
      </button>

      <h1 className="text-3xl font-bold mt-10 mb-8">Share Your Vibe</h1>

      {/* Image Picker */}
      <label className="block w-full h-64 bg-[#222] border border-[#333] rounded-2xl overflow-hidden relative cursor-pointer hover:bg-[#2a2a2a] transition-colors mb-6 flex flex-col items-center justify-center">
        <input type="file" accept="image/*" className="hidden" onChange={handleImageChange} />
        {image ? (
          <img src={image} alt="Preview" className="w-full h-full object-cover" />
        ) : (
          <>
            <ImageIcon size={48} className="text-gray-500 mb-2" />
            <span className="text-gray-500 font-medium">Click to select photo</span>
          </>
        )}
      </label>

      {/* Description */}
      <textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="What's the vibe?"
        className="w-full bg-[#222] border-none rounded-xl p-4 text-white placeholder-gray-500 resize-none h-32 mb-8 focus:ring-2 focus:ring-brand-purple outline-none"
      />

      {/* Type Selector */}
      <div className="flex gap-2 mb-8">
        {['vibe', 'tourist', 'ngo'].map((t) => (
          <button
            key={t}
            onClick={() => setType(t)}
            className={`flex-1 py-3 px-2 rounded-xl text-xs font-bold transition-colors ${
              type === t ? 'bg-brand-purple text-white' : 'bg-[#333] text-gray-400'
            }`}
          >
            {t === 'vibe' ? '✨ VIBE' : t === 'tourist' ? '🗺️ TOURIST' : '🤝 NGO'}
          </button>
        ))}
      </div>

      {/* Submit */}
      <button
        onClick={handleUpload}
        disabled={loading}
        className="w-full bg-brand-teal text-black font-bold py-4 rounded-full flex justify-center items-center gap-2 hover:bg-[#02b3a2] transition-colors disabled:opacity-50"
      >
        {loading ? (
          <>
            <Loader2 className="animate-spin" size={20} />
            Analyzing Aura...
          </>
        ) : (
          "Analyze & Post Aura"
        )}
      </button>
    </div>
  );
}
