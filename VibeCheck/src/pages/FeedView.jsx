import useStore from '../store';
import { useNavigate } from 'react-router-dom';
import { MapPin, Sparkles, Building2, Globe2 } from 'lucide-react';

export default function FeedView() {
  const navigate = useNavigate();
  const auras = useStore(state => state.auras);

  const communityPosts = auras.filter(a => a.type === 'ngo' || a.type === 'tourist');

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 pb-32">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-xl px-6 py-8 sticky top-0 z-50 border-b border-zinc-200">
        <h1 className="text-2xl font-bold tracking-tight text-zinc-900">Community Feed</h1>
        <p className="text-zinc-500 text-sm mt-1 flex items-center gap-1.5">
          <Globe2 size={14} /> Discover global initiatives and hotspots
        </p>
      </div>

      {/* Feed List */}
      <div className="max-w-2xl mx-auto p-4 md:p-6 flex flex-col gap-6">
        {communityPosts.map(post => (
          <div
            key={post.id}
            className="bg-white rounded-2xl overflow-hidden border border-zinc-200 cursor-pointer hover:border-zinc-300 transition-all shadow-sm hover:shadow-md group"
            onClick={() => navigate(`/aura/${post.id}`)}
          >
            {/* Post Header */}
            <div className="p-4 flex items-center justify-between border-b border-zinc-100">
              <div className="flex items-center gap-3">
                <img src={post.userAvatar} className="w-9 h-9 rounded-full border border-zinc-200 bg-zinc-50" alt="avatar" />
                <div>
                  <h3 className="font-semibold text-sm text-zinc-900">{post.userName}</h3>
                  <p className="text-xs text-zinc-500 font-medium">{new Date(post.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
                </div>
              </div>
              <span className={`text-[11px] px-3 py-1 rounded-md font-semibold tracking-wide flex items-center gap-1.5 ${
                post.type === 'ngo'
                  ? 'bg-orange-50 text-orange-700 border border-orange-100'
                  : 'bg-indigo-50 text-indigo-700 border border-indigo-100'
              }`}>
                {post.type === 'ngo' ? <Building2 size={12}/> : <MapPin size={12}/>}
                {post.type === 'ngo' ? 'NGO EVENT' : 'TOURIST SPOT'}
              </span>
            </div>

            {/* Image Section */}
            <div className="relative overflow-hidden">
              <img src={post.image} alt="post" className="w-full h-64 object-cover" />
            </div>

            {/* Post Content */}
            <div className="p-5">
              <p className="text-[15px] text-zinc-700 mb-4 font-medium leading-relaxed">"{post.description}"</p>

              <div className="bg-zinc-50 p-3.5 rounded-xl border border-zinc-100 flex items-start gap-2.5">
                <Sparkles className="text-indigo-500 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-zinc-600 leading-relaxed font-medium">{post.aiSummary}</p>
              </div>

              {post.type === 'ngo' && (
                <button className="w-full mt-5 bg-zinc-900 hover:bg-zinc-800 text-white font-semibold py-3.5 rounded-xl transition-all text-sm shadow-sm active:scale-[0.98]">
                  Join Initiative
                </button>
              )}
            </div>
          </div>
        ))}

        {communityPosts.length === 0 && (
          <div className="text-center text-zinc-500 py-20 flex flex-col items-center bg-white rounded-2xl border border-zinc-200 border-dashed">
            <Globe2 className="text-zinc-300 mb-3" size={32} />
            <p className="font-medium text-zinc-900">No initiatives found.</p>
            <p className="text-sm mt-1">Check back later or start a new event.</p>
          </div>
        )}
      </div>
    </div>
  );
}
