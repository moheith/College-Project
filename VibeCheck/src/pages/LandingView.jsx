import { useNavigate } from 'react-router-dom';
import { MapPin, Users, Zap, ArrowRight } from 'lucide-react';

export default function LandingView() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-zinc-50 flex flex-col items-center justify-center overflow-hidden font-sans text-zinc-900 relative">

      {/* Premium Minimalist Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>

      {/* Subtle Glow */}
      <div className="absolute top-0 w-full h-[500px] bg-indigo-50/50 -translate-y-1/2 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 flex flex-col items-center text-center">

        {/* Pill Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-zinc-200 text-xs font-semibold text-zinc-600 mb-8 shadow-sm">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
          </span>
          VibeCheck Enterprise Beta
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-zinc-900 mb-6 leading-tight">
          The Social Map for <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">
            Real-World Impact.
          </span>
        </h1>

        <p className="text-lg md:text-xl text-zinc-500 font-medium mb-10 max-w-2xl leading-relaxed">
          Discover local events, connect with NGOs, and track community sentiment in real-time. Built for the modern enterprise ecosystem.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 mb-16 w-full sm:w-auto">
          <button
            onClick={() => navigate('/map')}
            className="group px-8 py-4 bg-zinc-900 text-white rounded-xl font-semibold text-sm flex items-center justify-center gap-2 hover:bg-zinc-800 transition-all shadow-[0_4px_14px_0_rgba(0,0,0,0.1)] hover:shadow-[0_6px_20px_rgba(0,0,0,0.15)] hover:-translate-y-0.5"
          >
            Launch Platform
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            className="px-8 py-4 bg-white text-zinc-700 rounded-xl font-semibold text-sm border border-zinc-200 hover:bg-zinc-50 transition-colors shadow-sm"
          >
            Read Documentation
          </button>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-3xl mt-8">
          {[
            { icon: MapPin, title: 'Location Intelligence', desc: 'Real-time geographic sentiment tracking and clustering.' },
            { icon: Users, title: 'Community Graph', desc: 'Connect with local NGOs and civic engagement events.' },
            { icon: Zap, title: 'AI Synthesis', desc: 'Automated contextual analysis of visual data feeds.' }
          ].map((feature, i) => (
            <div key={i} className="bg-white/60 backdrop-blur-md p-6 rounded-2xl border border-zinc-200 text-left shadow-sm hover:shadow-md transition-shadow">
              <div className="w-10 h-10 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center mb-4 text-indigo-600">
                <feature.icon size={20} />
              </div>
              <h3 className="font-semibold text-zinc-900 mb-2">{feature.title}</h3>
              <p className="text-sm text-zinc-500 leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
