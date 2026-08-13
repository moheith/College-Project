import { useEffect, useState } from 'react';
import useStore from '../store';
import { useNavigate } from 'react-router-dom';
import { MapPin, Building2, MessageSquare, Heart, Share2, MoreHorizontal } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

export default function FeedView() {
  const navigate = useNavigate();
  const { posts, initStore, isLoading, likePost } = useStore();

  useEffect(() => {
    initStore();
  }, [initStore]);

  if (isLoading) {
    return <div className="min-h-screen bg-background flex justify-center items-center text-muted-foreground">Loading Feed...</div>;
  }

  return (
    <div className="min-h-screen bg-background text-foreground pb-32">
      {/* Premium Header */}
      <div className="glass-panel px-6 py-6 sticky top-0 z-50 rounded-b-2xl border-t-0 border-x-0">
        <div className="flex justify-between items-center max-w-2xl mx-auto">
          <div>
            <h1 className="text-xl font-bold tracking-tight text-primary">Global Feed</h1>
            <p className="text-muted-foreground text-xs mt-0.5 font-medium">Real-time intelligence</p>
          </div>
          <button aria-label="More options" className="p-2 bg-secondary rounded-md border border-border hover:bg-muted transition-colors">
            <MoreHorizontal size={16} />
          </button>
        </div>
      </div>

      {/* Feed List */}
      <div className="max-w-2xl mx-auto p-4 md:p-6 flex flex-col gap-8 mt-2">
        {posts.map(post => (
          <article key={post.id} className="bg-card rounded-xl border border-border shadow-sm overflow-hidden flex flex-col">

            {/* Header */}
            <div className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate(`/profile/${post.userId}`)}>
                <img src={post.userAvatar} className="w-10 h-10 rounded-full border border-border bg-secondary" alt="avatar" />
                <div className="flex flex-col">
                  <span className="font-semibold text-sm leading-none text-primary">{post.userName}</span>
                  <span className="text-xs text-muted-foreground mt-1">{formatDistanceToNow(post.timestamp, { addSuffix: true })}</span>
                </div>
              </div>
              <div className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5 border
                ${post.type === 'anomaly' ? 'bg-accent/10 text-accent border-accent/20' : 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20'}`}>
                {post.type === 'anomaly' ? <MapPin size={10} /> : <Building2 size={10} />}
                {post.type}
              </div>
            </div>

            {/* Description */}
            <div className="px-4 pb-3">
              <p className="text-sm text-primary leading-relaxed">{post.description}</p>
            </div>

            {/* Image (if exists) */}
            {post.image && (
              <div className="w-full bg-secondary border-y border-border cursor-pointer" onClick={() => navigate(`/aura/${post.id}`)}>
                <img src={post.image} alt="post media" className="w-full h-auto max-h-[400px] object-cover" loading="lazy" />
              </div>
            )}

            {/* AI Context Box */}
            {post.aiSummary && (
              <div className="px-4 py-3 bg-secondary/50 border-b border-border flex items-start gap-2">
                <div className="w-1 h-full min-h-[20px] rounded-full" style={{ backgroundColor: post.vibeColor }}></div>
                <p className="text-xs text-muted-foreground leading-snug flex-1 font-mono">
                  <span className="font-bold text-primary mr-1">SYSTEM:</span>
                  {post.aiSummary}
                </p>
              </div>
            )}

            {/* Action Bar */}
            <div className="px-4 py-3 flex items-center gap-6">
              <button aria-label={`Like post (${post.likes} likes)`}
                onClick={() => likePost(post.id)}
                className="flex items-center gap-2 text-muted-foreground hover:text-red-500 transition-colors group"
              >
                <Heart size={18} className="group-active:scale-75 transition-transform" />
                <span className="text-xs font-semibold" aria-hidden="true">{post.likes}</span>
              </button>
              <button aria-label={`View comments (${post.commentCount} comments)`}
                onClick={() => navigate(`/aura/${post.id}`)}
                className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
              >
                <MessageSquare size={18} />
                <span className="text-xs font-semibold" aria-hidden="true">{post.commentCount}</span>
              </button>
              <button aria-label="Share post" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors ml-auto">
                <Share2 size={18} />
              </button>
            </div>
          </article>
        ))}

        {posts.length === 0 && (
          <div className="text-center py-20 border border-dashed border-border rounded-xl">
            <p className="text-muted-foreground font-medium">No records found in database.</p>
          </div>
        )}
      </div>
    </div>
  );
}
