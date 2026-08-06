import useStore from '../store';
import { useNavigate } from 'react-router-dom';
import { MapPin, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export default function FeedView() {
  const navigate = useNavigate();
  const auras = useStore(state => state.auras);

  const communityPosts = auras.filter(a => a.type === 'ngo' || a.type === 'tourist');

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white pb-28">
      {/* Header */}
      <div className="bg-[#111]/80 backdrop-blur-xl p-6 pt-10 sticky top-0 z-50 border-b border-white/10">
        <h1 className="text-2xl font-black tracking-tight">Community <span className="text-brand-gold">Impact</span></h1>
        <p className="text-gray-400 text-sm mt-1 flex items-center gap-1">
          <MapPin size={14} /> Discover local events and hotspots
        </p>
      </div>

      {/* Feed List */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="p-4 flex flex-col gap-6"
      >
        {communityPosts.map(post => (
          <motion.div
            variants={itemVariants}
            key={post.id}
            className="bg-[#141414] rounded-3xl overflow-hidden border border-white/5 cursor-pointer hover:border-white/20 transition-all shadow-xl group"
            onClick={() => navigate(`/aura/${post.id}`)}
          >
            {/* Post Header */}
            <div className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img src={post.userAvatar} className="w-10 h-10 rounded-full border border-white/10 bg-[#222]" alt="avatar" />
                <div>
                  <h3 className="font-bold text-[15px]">{post.userName}</h3>
                  <p className="text-xs text-gray-500">{new Date(post.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
                </div>
              </div>
              <span className={`text-[10px] px-3 py-1 rounded-full font-black tracking-wider ${
                post.type === 'ngo' ? 'bg-orange-500/20 text-orange-400 border border-orange-500/30' : 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
              }`}>
                {post.type === 'ngo' ? '🤝 NGO EVENT' : '🗺️ TOURIST'}
              </span>
            </div>

            {/* Image Section */}
            <div className="relative">
              <img src={post.image} alt="post" className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-transparent"></div>
            </div>

            {/* Post Content */}
            <div className="p-5 pt-2">
              <p className="text-base text-gray-200 mb-4 font-medium leading-relaxed">"{post.description}"</p>

              <div className="bg-[#1a1a1a] p-3 rounded-xl border border-white/5 flex items-start gap-2">
                <Sparkles className="text-brand-purple shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-gray-400 leading-relaxed font-medium">{post.aiSummary}</p>
              </div>

              {post.type === 'ngo' && (
                <button className="w-full mt-5 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-black font-black py-4 rounded-xl transition-all shadow-[0_5px_15px_rgba(16,185,129,0.3)]">
                  JOIN ACTIVITY
                </button>
              )}
            </div>
          </motion.div>
        ))}

        {communityPosts.length === 0 && (
          <div className="text-center text-gray-500 mt-20 flex flex-col items-center">
            <span className="text-4xl mb-4">🌍</span>
            <p className="font-medium">No community events nearby.</p>
            <p className="text-sm opacity-60 mt-1">Be the first to create one!</p>
          </div>
        )}
      </motion.div>
    </div>
  );
}
