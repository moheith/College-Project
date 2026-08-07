import { useEffect } from 'react';
import useStore from '../store';
import { Award, Zap, Activity, Shield, TrendingUp, Terminal } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { formatDistanceToNow } from 'date-fns';

// Mock chart data for enterprise feel
const activityData = [
  { day: 'Mon', events: 4 },
  { day: 'Tue', events: 7 },
  { day: 'Wed', events: 5 },
  { day: 'Thu', events: 12 },
  { day: 'Fri', events: 8 },
  { day: 'Sat', events: 15 },
  { day: 'Sun', events: 10 },
];

export default function ProfileView() {
  const { user, posts, initStore, isLoading } = useStore();

  useEffect(() => {
    initStore();
  }, [initStore]);

  if (isLoading || !user) {
    return <div className="min-h-screen bg-background flex justify-center items-center text-muted-foreground">Loading Profile...</div>;
  }

  const userAuras = posts.filter(a => a.userId === user.id);

  return (
    <div className="min-h-screen bg-background text-foreground pb-32">

      {/* Top Navigation Bar */}
      <div className="glass-panel px-6 py-4 sticky top-0 z-50 rounded-b-2xl border-t-0 border-x-0 flex justify-between items-center">
        <h1 className="text-sm font-bold tracking-widest uppercase text-muted-foreground">Operative Profile</h1>
        <button className="text-xs font-semibold px-3 py-1.5 bg-secondary rounded-md hover:bg-muted transition-colors">Settings</button>
      </div>

      <div className="max-w-3xl mx-auto p-4 md:p-6 mt-4 flex flex-col gap-6">

        {/* Identity Card */}
        <div className="bg-card border border-border rounded-xl p-6 flex flex-col md:flex-row items-start md:items-center gap-6 shadow-sm">
          <img src={user.avatar} alt="avatar" className="w-24 h-24 rounded-lg border border-border bg-secondary" />
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h2 className="text-2xl font-bold text-primary tracking-tight">{user.name}</h2>
              <Shield size={16} className="text-accent" />
            </div>
            <p className="text-sm text-muted-foreground font-mono mb-4">{user.handle} • Level {user.level}</p>
            <p className="text-sm text-primary max-w-md">{user.bio}</p>
          </div>
          <div className="bg-secondary p-4 rounded-lg border border-border flex flex-col items-center min-w-[120px]">
            <Zap size={20} className="text-accent mb-1" />
            <span className="text-2xl font-black text-primary">{user.points}</span>
            <span className="text-[10px] text-muted-foreground font-bold uppercase tracking-wider">Credits</span>
          </div>
        </div>

        {/* Analytics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* Chart Section */}
          <div className="bg-card border border-border rounded-xl p-5 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-sm font-semibold flex items-center gap-2 text-primary"><TrendingUp size={16} className="text-muted-foreground" /> Activity Matrix</h3>
              <span className="text-xs text-emerald-500 font-mono bg-emerald-500/10 px-2 py-1 rounded">+24% this week</span>
            </div>
            <div className="h-48 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={activityData} margin={{ top: 5, right: 5, bottom: 5, left: -20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                  <XAxis dataKey="day" stroke="#a1a1aa" fontSize={10} tickLine={false} axisLine={false} />
                  <YAxis stroke="#a1a1aa" fontSize={10} tickLine={false} axisLine={false} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#18181b', border: '1px solid #27272a', borderRadius: '8px' }}
                    itemStyle={{ color: '#fafafa' }}
                  />
                  <Line type="monotone" dataKey="events" stroke="#4f46e5" strokeWidth={3} dot={{ r: 4, fill: '#18181b', strokeWidth: 2 }} activeDot={{ r: 6 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Certifications */}
          <div className="bg-card border border-border rounded-xl p-5 shadow-sm flex flex-col">
            <h3 className="text-sm font-semibold flex items-center gap-2 text-primary mb-4"><Award size={16} className="text-muted-foreground" /> Credentials</h3>
            <div className="flex flex-col gap-3 flex-1 overflow-y-auto">
              {user.titles.map((title, i) => (
                <div key={i} className="flex items-center gap-3 p-3 bg-secondary/50 rounded-lg border border-border">
                  <div className="w-8 h-8 rounded bg-accent/10 flex items-center justify-center text-accent"><Award size={14}/></div>
                  <div>
                    <p className="text-sm font-medium text-primary">{title}</p>
                    <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Verified</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Data Log */}
        <div className="bg-card border border-border rounded-xl p-5 shadow-sm">
          <h3 className="text-sm font-semibold flex items-center gap-2 text-primary mb-4"><Terminal size={16} className="text-muted-foreground" /> System Logs ({userAuras.length})</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {userAuras.map(aura => (
              <div key={aura.id} className="aspect-square bg-secondary rounded-lg border border-border overflow-hidden relative group cursor-pointer">
                {aura.image ? (
                  <img src={aura.image} alt="log" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-muted-foreground"><Activity size={24}/></div>
                )}
                <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-background to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex justify-between items-end">
                   <span className="text-[10px] font-mono text-primary truncate">{formatDistanceToNow(aura.timestamp)} ago</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
