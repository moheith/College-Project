import useStore from '../store';
import { Award, Target, Zap } from 'lucide-react';

export default function ProfileView() {
  const user = useStore(state => state.user);
  const auras = useStore(state => state.auras.filter(a => a.userId === user.id));
  const quests = useStore(state => state.quests);

  return (
    <div className="min-h-screen bg-black text-white pb-24">
      {/* Header Profile */}
      <div className="bg-[#111] p-8 flex flex-col items-center border-b border-[#333]">
        <img src={user.avatar} alt="avatar" className="w-24 h-24 rounded-full border-4 border-brand-purple mb-4 shadow-[0_0_15px_rgba(98,0,238,0.5)]" />
        <h1 className="text-2xl font-bold mb-6">{user.name}</h1>

        <div className="flex w-full justify-around bg-[#1a1a1a] p-4 rounded-2xl border border-[#333]">
          <div className="flex flex-col items-center">
            <Zap className="text-brand-teal mb-1" size={20} />
            <span className="text-2xl font-bold text-brand-teal">{user.points}</span>
            <span className="text-xs text-gray-500">Vibe Points</span>
          </div>
          <div className="w-px bg-[#333]"></div>
          <div className="flex flex-col items-center">
            <Award className="text-brand-purple mb-1" size={20} />
            <span className="text-2xl font-bold text-white">{auras.length}</span>
            <span className="text-xs text-gray-500">Auras Cast</span>
          </div>
        </div>
      </div>

      <div className="p-6 flex flex-col gap-8">
        {/* Titles */}
        <section>
          <h2 className="text-lg font-bold mb-4 flex items-center gap-2">🏆 Earned Titles</h2>
          <div className="flex flex-wrap gap-2">
            {user.titles.map((title, i) => (
              <div key={i} className="bg-[#222] border border-[#444] px-4 py-2 rounded-full">
                <span className="text-brand-gold font-bold text-sm">{title}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Quests */}
        <section>
          <h2 className="text-lg font-bold mb-4 flex items-center gap-2">🎯 Active Quests</h2>
          <div className="flex flex-col gap-3">
            {quests.map(quest => (
              <div key={quest.id} className="bg-[#1a1a1a] p-4 rounded-xl border-l-4 border-brand-gold">
                <h3 className="font-bold text-white mb-1">{quest.title}</h3>
                <p className="text-sm text-gray-400 mb-3">{quest.description}</p>
                <div className="inline-block bg-[#333] px-3 py-1 rounded-lg">
                  <span className="text-brand-teal text-xs font-bold">Reward: +{quest.pointsReward} pts</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* History */}
        <section>
          <h2 className="text-lg font-bold mb-4 flex items-center gap-2">📸 Recent Auras</h2>
          <div className="flex overflow-x-auto gap-4 pb-4 hide-scrollbar">
            {auras.map(aura => (
              <div key={aura.id} className="min-w-[120px] h-[120px] rounded-xl overflow-hidden relative flex-shrink-0">
                <img src={aura.image} className="w-full h-full object-cover" alt="aura" />
                <div className="absolute bottom-0 left-0 right-0 h-1" style={{ backgroundColor: aura.vibeColor }}></div>
              </div>
            ))}
            {auras.length === 0 && (
              <p className="text-gray-500 text-sm italic">You haven't shared any vibes yet.</p>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
