import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function LandingView() {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen bg-[#0a0a0a] flex flex-col items-center justify-center overflow-hidden">

      {/* Animated Background Orbs */}
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3], rotate: [0, 90, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-brand-purple/20 rounded-full blur-[120px] pointer-events-none"
      />
      <motion.div
        animate={{ scale: [1, 1.5, 1], opacity: [0.2, 0.4, 0.2], rotate: [0, -90, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-brand-teal/20 rounded-full blur-[150px] pointer-events-none"
      />

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[url('https://transparenttextures.com/patterns/cubes.png')] opacity-10 pointer-events-none mix-blend-overlay"></div>

      {/* Main Content */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative z-10 flex flex-col items-center text-center px-6"
      >
        <motion.div
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", bounce: 0.5, duration: 1 }}
          className="w-32 h-32 mb-8 rounded-[40px] bg-gradient-to-br from-brand-purple to-brand-teal p-1 shadow-[0_0_50px_rgba(98,0,238,0.4)]"
        >
          <div className="w-full h-full bg-[#0a0a0a] rounded-[36px] flex items-center justify-center">
            <span className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-brand-purple to-brand-teal animate-pulse">V</span>
          </div>
        </motion.div>

        <h1 className="text-6xl font-black tracking-tighter mb-4 drop-shadow-[0_0_20px_rgba(255,255,255,0.3)]">
          VIBE<span className="text-brand-teal">CHECK</span>
        </h1>

        <p className="text-lg text-gray-400 font-medium mb-12 max-w-sm leading-relaxed">
          The AI-powered social map. Share your aura, join local quests, and discover the energy of your city.
        </p>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate('/map')}
          className="relative group px-12 py-5 bg-transparent overflow-hidden rounded-full border-2 border-brand-teal/50"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-brand-teal/20 to-brand-purple/20 group-hover:opacity-100 transition-opacity"></div>
          <div className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent to-white opacity-20 group-hover:animate-shine" />

          <span className="relative z-10 text-white font-black tracking-widest text-lg drop-shadow-md">
            ENTER THE GRID
          </span>
        </motion.button>
      </motion.div>

      {/* Footer text */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-10 text-xs font-bold text-gray-600 tracking-widest uppercase"
      >
        BCA Final Year Project
      </motion.div>
    </div>
  );
}
