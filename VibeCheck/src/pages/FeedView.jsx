import useStore from '../store';
import { useNavigate } from 'react-router-dom';

export default function FeedView() {
  const navigate = useNavigate();
  const auras = useStore(state => state.auras);

  // Filter for Community posts
  const communityPosts = auras.filter(a => a.type === 'ngo' || a.type === 'tourist');

  return (
    <div className="min-h-screen bg-black text-white pb-24">
      <div className="bg-[#111] p-6 pt-10 sticky top-0 z-50 border-b border-[#333]">
        <h1 className="text-2xl font-bold">Community Impact</h1>
        <p className="text-gray-500 text-sm mt-1">Discover local NGOs and tourist spots</p>
      </div>

      <div className="p-4 flex flex-col gap-6">
        {communityPosts.map(post => (
          <div key={post.id} className="bg-[#1a1a1a] rounded-2xl overflow-hidden border border-[#333] cursor-pointer hover:border-gray-500 transition-colors" onClick={() => navigate(`/aura/${post.id}`)}>
            <div className="p-4 flex items-center gap-3">
              <img src={post.userAvatar} className="w-10 h-10 rounded-full" alt="avatar" />
              <div>
                <h3 className="font-bold">{post.userName}</h3>
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${post.type === 'ngo' ? 'bg-orange-500' : 'bg-blue-500'}`}>
                  {post.type.toUpperCase()}
                </span>
              </div>
            </div>

            <img src={post.image} alt="post" className="w-full h-48 object-cover" />

            <div className="p-4">
              <p className="text-sm text-gray-300 italic mb-3">"{post.description}"</p>
              <div className="bg-[#222] p-3 rounded-lg">
                <p className="text-xs text-gray-400">✨ {post.aiSummary}</p>
              </div>

              {post.type === 'ngo' && (
                <button className="w-full mt-4 bg-green-600 hover:bg-green-500 text-white font-bold py-3 rounded-xl transition-colors">
                  🤝 Join Activity
                </button>
              )}
            </div>
          </div>
        ))}

        {communityPosts.length === 0 && (
          <div className="text-center text-gray-500 mt-10">No community events nearby.</div>
        )}
      </div>
    </div>
  );
}
