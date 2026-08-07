import useStore from '../store';
import { Award, Target, Zap, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ProfileView() {
  const user = useStore(state => state.user);
  const auras = useStore(state => state.auras);
  const quests = useStore(state => state.quests);

  const userAuras = auras.filter(a => a.userId === user.id);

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
    <div className="min-h-screen bg-transparent text-white pb-32">
      {/* Header Profile with heavy Glassmorphism */}
      <div className="relative pt-12 pb-8 px-6 flex flex-col items-center border-b border-white/5 bg-[#050505]/40 backdrop-blur-3xl overflow-hidden">

        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-purple via-brand-teal to-brand-gold opacity-50"></div>
        <Sparkles className="absolute top-12 left-10 text-brand-purple/20" size={40} />

        <div className="relative">
          <img src={user.avatar} alt="avatar" className="w-28 h-28 rounded-full border-[3px] border-white/10 bg-[#111] mb-5 relative z-10" />
          {/* Glowing ring */}
          <div className="absolute inset-[-5px] rounded-full border-2 border-brand-purple/50 shadow-[0_0_30px_rgba(98,0,238,0.6)] animate-[spin_10s_linear_infinite]"></div>
          <div className="absolute inset-[-10px] rounded-full border border-brand-teal/30 shadow-[0_0_20px_rgba(3,218,198,0.3)] animate-[spin_15s_linear_infinite_reverse]"></div>
        </div>

        <h1 className="text-3xl font-black tracking-tight mb-8 drop-shadow-md">{user.name}</h1>

        <div className="flex w-full justify-around bg-[#0a0a0a]/80 backdrop-blur-xl p-5 rounded-3xl border border-white/10 shadow-2xl relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-r from-brand-teal/5 to-brand-purple/5"></div>
          <div className="absolute top-0 -inset-full h-full w-1/2 block transform -skew-x-12 bg-gradient-to-r from-transparent to-white opacity-5 group-hover:animate-shine" />

          <div className="flex flex-col items-center relative z-10">
            <Zap className="text-brand-teal mb-2 drop-shadow-[0_0_10px_rgba(3,218,198,0.8)]" size={24} />
            <span className="text-3xl font-black text-white">{user.points}</span>
            <span className="text-[10px] font-bold text-brand-teal tracking-widest mt-1">VIBE POINTS</span>
          </div>

          <div className="w-px bg-gradient-to-b from-transparent via-white/20 to-transparent"></div>

          <div className="flex flex-col items-center relative z-10">
            <Award className="text-brand-purple mb-2 drop-shadow-[0_0_10px_rgba(98,0,238,0.8)]" size={24} />
            <span className="text-3xl font-black text-white">{userAuras.length}</span>
            <span className="text-[10px] font-bold text-brand-purple tracking-widest mt-1">AURAS CAST</span>
          </div>
        </div>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="p-6 flex flex-col gap-10 mt-4 relative z-10"
      >
        {/* Titles */}
        <motion.section variants={itemVariants}>
          <h2 className="text-sm font-black text-gray-500 mb-4 tracking-widest uppercase flex items-center gap-2">
            <Award size={16} /> Earned Titles
          </h2>
          <div className="flex flex-wrap gap-3">
            {user.titles.map((title, i) => (
              <div key={i} className="bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] border border-white/10 px-5 py-2.5 rounded-2xl shadow-xl">
                <span className="text-brand-gold font-bold text-sm drop-shadow-[0_0_5px_rgba(255,215,0,0.5)]">{title}</span>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Quests */}
        <motion.section variants={itemVariants}>
          <h2 className="text-sm font-black text-gray-500 mb-4 tracking-widest uppercase flex items-center gap-2">
            <Target size={16} /> Active Quests
          </h2>
          <div className="flex flex-col gap-4">
            {quests.map(quest => (
              <div key={quest.id} className="bg-[#111]/80 backdrop-blur-md p-5 rounded-3xl border-l-4 border-l-brand-gold border border-white/5 relative overflow-hidden group hover:border-white/20 transition-all">
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-gold/5 rounded-full blur-[30px] -translate-y-1/2 translate-x-1/2"></div>

                <h3 className="font-bold text-lg text-white mb-2">{quest.title}</h3>
                <p className="text-sm text-gray-400 mb-4 leading-relaxed">{quest.description}</p>
                <div className="inline-flex items-center gap-1 bg-brand-teal/10 border border-brand-teal/30 px-3 py-1.5 rounded-xl">
                  <Zap size={14} className="text-brand-teal" />
                  <span className="text-brand-teal text-xs font-black tracking-wide">+{quest.pointsReward} PTS</span>
                </div>
              </div>
            ))}
          </div>
        </motion.section>

        {/* History */}
        <motion.section variants={itemVariants}>
          <h2 className="text-sm font-black text-gray-500 mb-4 tracking-widest uppercase flex items-center gap-2">
            <Sparkles size={16} /> Aura Archive
          </h2>
          <div className="flex overflow-x-auto gap-5 pb-6 hide-scrollbar -mx-6 px-6">
            {userAuras.map(aura => (
              <div key={aura.id} className="min-w-[140px] h-[180px] rounded-3xl overflow-hidden relative flex-shrink-0 border border-white/10 group cursor-pointer">
                <img src={aura.image} className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500" alt="aura" />

                {/* Glass overlay details */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80"></div>
                <div className="absolute bottom-3 left-3 right-3 bg-black/40 backdrop-blur-md rounded-xl p-2 border border-white/10">
                   <p className="text-[10px] font-bold text-white truncate text-center" style={{ color: aura.vibeColor, textShadow: `0 0 10px ${aura.vibeColor}` }}>
                     {aura.type.toUpperCase()}
                   </p>
                </div>

                {/* Color Strip */}
                <div className="absolute top-0 left-0 right-0 h-1" style={{ backgroundColor: aura.vibeColor, boxShadow: `0 0 15px ${aura.vibeColor}` }}></div>
              </div>
            ))}
            {userAuras.length === 0 && (
              <div className="w-full bg-[#111] border border-dashed border-white/20 rounded-3xl h-[180px] flex items-center justify-center">
                <p className="text-gray-500 text-sm font-medium">Archive empty. Share a vibe.</p>
              </div>
            )}
          </div>
        </motion.section>
      </motion.div>
    </div>
  );
}
