import useStore from '../store';
import { Award, Target, Zap, Activity, Clock, Image as ImageIcon } from 'lucide-react';

export default function ProfileView() {
  const user = useStore(state => state.user);
  const auras = useStore(state => state.auras);
  const quests = useStore(state => state.quests);

  const userAuras = auras.filter(a => a.userId === user.id);

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 pb-32">
      {/* Premium Minimal Header */}
      <div className="bg-white border-b border-zinc-200 px-6 pt-12 pb-8 flex flex-col items-center">

        <div className="relative mb-6">
          <div className="w-24 h-24 rounded-full border border-zinc-200 p-1 bg-white shadow-sm">
            <img src={user.avatar} alt="avatar" className="w-full h-full rounded-full object-cover bg-zinc-50" />
          </div>
          <div className="absolute bottom-0 right-0 w-6 h-6 bg-indigo-500 rounded-full border-2 border-white flex items-center justify-center shadow-sm">
            <Award size={12} className="text-white" />
          </div>
        </div>

        <h1 className="text-2xl font-bold tracking-tight text-zinc-900 mb-1">{user.name}</h1>
        <p className="text-zinc-500 text-sm font-medium mb-8">Enterprise Member since 2026</p>

        {/* Stats Grid */}
        <div className="flex w-full max-w-sm justify-between bg-zinc-50 p-1 rounded-2xl border border-zinc-200">
          <div className="flex-1 flex flex-col items-center py-3 bg-white rounded-xl shadow-sm border border-zinc-100">
            <span className="text-2xl font-bold text-zinc-900">{user.points}</span>
            <span className="text-[10px] font-semibold text-zinc-500 uppercase tracking-widest mt-1 flex items-center gap-1"><Zap size={10}/> Points</span>
          </div>
          <div className="w-2"></div>
          <div className="flex-1 flex flex-col items-center py-3 bg-white rounded-xl shadow-sm border border-zinc-100">
            <span className="text-2xl font-bold text-zinc-900">{userAuras.length}</span>
            <span className="text-[10px] font-semibold text-zinc-500 uppercase tracking-widest mt-1 flex items-center gap-1"><Activity size={10}/> Activities</span>
          </div>
        </div>
      </div>

      <div className="max-w-2xl mx-auto p-6 flex flex-col gap-10 mt-4">

        {/* Badges */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-bold text-zinc-900 tracking-tight flex items-center gap-2">
              <Award size={16} className="text-indigo-500" /> Active Certifications
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {user.titles.map((title, i) => (
              <div key={i} className="bg-white border border-zinc-200 px-4 py-2 rounded-lg shadow-sm">
                <span className="text-zinc-700 font-semibold text-xs">{title}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Quests */}
        <section>
          <h2 className="text-sm font-bold text-zinc-900 tracking-tight flex items-center gap-2 mb-4">
            <Target size={16} className="text-indigo-500" /> Organizational Objectives
          </h2>
          <div className="flex flex-col gap-3">
            {quests.map(quest => (
              <div key={quest.id} className="bg-white p-5 rounded-xl border border-zinc-200 shadow-sm relative overflow-hidden group hover:border-zinc-300 transition-colors">
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-indigo-500"></div>
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold text-zinc-900">{quest.title}</h3>
                  <div className="inline-flex items-center gap-1 bg-indigo-50 text-indigo-700 px-2 py-1 rounded-md">
                    <span className="text-[10px] font-bold tracking-wider">+{quest.pointsReward} PTS</span>
                  </div>
                </div>
                <p className="text-sm text-zinc-500 leading-relaxed flex items-center gap-2">
                  <Clock size={14} /> {quest.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* History Gallery */}
        <section>
          <h2 className="text-sm font-bold text-zinc-900 tracking-tight flex items-center gap-2 mb-4">
            <ImageIcon size={16} className="text-indigo-500" /> Data Log
          </h2>
          <div className="grid grid-cols-3 gap-3">
            {userAuras.map(aura => (
              <div key={aura.id} className="aspect-square rounded-xl overflow-hidden relative border border-zinc-200 cursor-pointer group">
                <img src={aura.image} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" alt="log" />
                <div className="absolute inset-0 bg-zinc-900/0 group-hover:bg-zinc-900/10 transition-colors"></div>
              </div>
            ))}
            {userAuras.length === 0 && (
              <div className="col-span-3 bg-zinc-50 border border-dashed border-zinc-200 rounded-xl py-12 flex flex-col items-center justify-center text-zinc-500">
                <ImageIcon size={24} className="mb-2 text-zinc-300" />
                <span className="text-sm font-medium">No logs recorded</span>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
