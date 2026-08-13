import { useParams, useNavigate } from 'react-router-dom';
import { X, Heart, MessageCircle } from 'lucide-react';
import useStore from '../store';

export default function AuraDetailsView() {
  const { id } = useParams();
  const navigate = useNavigate();
  const aura = useStore(state => state.auras.find(a => a.id === id));

  if (!aura) return <div className="text-white p-10">Aura not found.</div>;

  return (
    <div className="min-h-screen bg-black text-white pb-20">
      {/* Header Image */}
      <div className="relative w-full h-[50vh]">
        <img src={aura.image} alt="Vibe" className="w-full h-full object-cover" />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/50" />

        <button aria-label="Go back" onClick={() => navigate(-1)} className="absolute top-6 right-6 p-2 bg-black/50 backdrop-blur-md rounded-full text-white">
          <X size={24} />
        </button>

        <div className="absolute bottom-6 left-6 px-4 py-1 rounded-full text-xs font-bold" style={{ backgroundColor: aura.vibeColor }}>
          {aura.type.toUpperCase()}
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {/* User Info */}
        <div className="flex items-center gap-4 mb-6">
          <img src={aura.userAvatar} alt="avatar" className="w-12 h-12 rounded-full border-2 border-[#333]" />
          <div>
            <h2 className="text-xl font-bold">{aura.userName}</h2>
            <p className="text-xs text-gray-500">{new Date(aura.timestamp).toLocaleString()}</p>
          </div>
        </div>

        {/* Description */}
        <p className="text-gray-300 text-lg mb-8 italic">"{aura.description}"</p>

        {/* AI Box */}
        <div className="bg-[#1a1a1a] p-5 rounded-2xl border-l-4 mb-8" style={{ borderLeftColor: aura.vibeColor }}>
          <h3 className="font-bold mb-2 flex items-center gap-2" style={{ color: aura.vibeColor }}>
            ✨ AI Vibe Analysis: {aura.vibeTitle}
          </h3>
          <p className="text-gray-400 text-sm leading-relaxed">{aura.aiSummary}</p>
        </div>

        {/* Actions */}
        <div className="flex gap-6 border-t border-[#333] pt-6">
          <button aria-label={`Like post (${aura.likes} likes)`} className="flex items-center gap-2 text-gray-300 hover:text-red-500 transition-colors">
            <Heart size={24} />
            <span className="font-bold" aria-hidden="true">{aura.likes}</span>
          </button>
          <button aria-label="Reply to post" className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors">
            <MessageCircle size={24} />
            <span className="font-bold">Reply</span>
          </button>
        </div>
      </div>
    </div>
  );
}
