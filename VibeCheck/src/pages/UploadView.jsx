import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Image as ImageIcon, Loader2, MapPin, Sparkles } from 'lucide-react';
import useStore from '../store';
import { generateAuraAI } from '../services/aiService';
import { v4 as uuidv4 } from 'uuid';
import { motion, AnimatePresence } from 'framer-motion';

export default function UploadView() {
  const navigate = useNavigate();
  const user = useStore(state => state.user);
  const addAura = useStore(state => state.addAura);

  const [image, setImage] = useState(null);
  const [description, setDescription] = useState('');
  const [type, setType] = useState('vibe');
  const [loading, setLoading] = useState(false);
  const [scanStep, setScanStep] = useState('');

  const handleImageChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const reader = new FileReader();
      reader.onload = (e) => setImage(e.target.result);
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!image) return alert("Please select an image!");
    if (!description.trim()) return alert("Please add a short description!");

    setLoading(true);
    setScanStep('Analyzing visual elements...');

    try {
      // Simulate stepped loading for professional feel
      await new Promise(r => setTimeout(r, 800));
      setScanStep('Extracting location context...');
      await new Promise(r => setTimeout(r, 800));
      setScanStep('Synthesizing Aura...');

      const aiResult = await generateAuraAI(image, description, true);

      const newAura = {
        id: uuidv4(),
        userId: user.id,
        userName: user.name,
        userAvatar: user.avatar,
        type: type,
        latitude: 40.7128 + (Math.random() - 0.5) * 0.05,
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

      // Success animation delay
      setScanStep('Aura Captured!');
      await new Promise(r => setTimeout(r, 600));

      navigate('/');
    } catch (err) {
      console.error(err);
      alert("Failed to analyze aura.");
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 50 }}
      className="min-h-screen bg-[#0a0a0a] p-6 pb-24 relative z-[9999] text-white overflow-hidden"
    >
      {/* Decorative Background Glow */}
      <div className="absolute top-[-10%] right-[-10%] w-64 h-64 bg-brand-purple/20 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-64 h-64 bg-brand-teal/20 rounded-full blur-[100px] pointer-events-none" />

      <header className="flex justify-between items-center mt-6 mb-8 relative z-10">
        <h1 className="text-3xl font-black tracking-tight">Share Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-purple to-brand-teal">Vibe</span></h1>
        <button aria-label="Cancel upload" onClick={() => navigate(-1)} className="p-3 bg-white/5 hover:bg-white/10 backdrop-blur-md rounded-full transition-colors">
          <X size={24} />
        </button>
      </header>

      <main className="relative z-10 max-w-lg mx-auto flex flex-col gap-6">
        {/* Image Picker */}
        <div className="relative group">
          <label className="block w-full h-72 bg-[#141414] border border-white/10 rounded-3xl overflow-hidden relative cursor-pointer hover:border-brand-purple/50 transition-colors shadow-2xl">
            <input type="file" accept="image/*" className="hidden" onChange={handleImageChange} />
            {image ? (
              <>
                <img src={image} alt="Preview" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-full font-medium">Change Photo</span>
                </div>
              </>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-gray-500 group-hover:text-gray-300 transition-colors">
                <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <ImageIcon size={32} />
                </div>
                <span className="font-semibold text-lg">Tap to upload</span>
                <span className="text-sm opacity-60 mt-1">Show the world your current vibe</span>
              </div>
            )}
          </label>
        </div>

        {/* Location Tag */}
        <div className="flex items-center gap-2 text-brand-teal text-sm font-medium bg-brand-teal/10 w-max px-3 py-1.5 rounded-full">
          <MapPin size={14} />
          <span>Using Current Location</span>
        </div>

        {/* Description Input */}
        <div className="relative">
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="What's the story behind this vibe?"
            className="w-full bg-[#141414] border border-white/10 rounded-2xl p-5 text-white placeholder-gray-600 resize-none h-32 focus:ring-2 focus:ring-brand-purple/50 focus:border-brand-purple outline-none transition-all shadow-inner"
          />
        </div>

        {/* Category Selection */}
        <div>
          <h3 className="text-sm font-bold text-gray-400 mb-3 uppercase tracking-wider">Select Category</h3>
          <div className="grid grid-cols-3 gap-3">
            {[
              { id: 'vibe', icon: '✨', label: 'VIBE', color: 'hover:bg-purple-500/20 hover:text-purple-400 border-purple-500/30' },
              { id: 'tourist', icon: '🗺️', label: 'TOURIST', color: 'hover:bg-blue-500/20 hover:text-blue-400 border-blue-500/30' },
              { id: 'ngo', icon: '🤝', label: 'NGO / COMM', color: 'hover:bg-orange-500/20 hover:text-orange-400 border-orange-500/30' }
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setType(t.id)}
                className={`flex flex-col items-center justify-center py-4 px-2 rounded-2xl border transition-all duration-300 ${
                  type === t.id
                    ? 'bg-brand-purple text-white border-brand-purple shadow-[0_0_15px_rgba(98,0,238,0.3)] scale-105'
                    : `bg-[#141414] text-gray-400 border-transparent ${t.color}`
                }`}
              >
                <span className="text-2xl mb-1">{t.icon}</span>
                <span className="text-[10px] font-black tracking-wider">{t.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Submit Button */}
        <button
          onClick={handleUpload}
          disabled={loading || !image}
          className="w-full mt-4 bg-gradient-to-r from-brand-teal to-emerald-400 text-black font-black text-lg py-5 rounded-2xl flex justify-center items-center gap-3 hover:opacity-90 hover:scale-[1.02] transition-all disabled:opacity-50 disabled:hover:scale-100 shadow-[0_10px_25px_rgba(3,218,198,0.4)] overflow-hidden relative"
        >
          {loading ? (
            <div className="flex items-center gap-3">
              <Loader2 className="animate-spin" size={24} />
              <span>{scanStep}</span>
            </div>
          ) : (
            <>
              <Sparkles size={24} />
              <span>Analyze & Broadcast</span>
            </>
          )}

          {/* Shine effect */}
          {!loading && <div className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent to-white opacity-20 animate-shine" />}
        </button>
      </main>
    </motion.div>
  );
}
