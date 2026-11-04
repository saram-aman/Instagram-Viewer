import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { InstagramPost } from '../../types/instagram';
import { formatNumber } from '../../utils/formatters';
import PostModal from '../Posts/PostModal';

interface ReelsGridProps {
  reels: InstagramPost[];
  loading?: boolean;
}

const ReelsGrid: React.FC<ReelsGridProps> = ({ reels, loading = false }) => {
  const [selectedReel, setSelectedReel] = useState<InstagramPost | null>(null);

  if (loading) {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="aspect-[9/16] skeleton rounded-2xl" />
        ))}
      </div>
    );
  }

  if (reels.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mb-4" style={{ background: 'rgba(139,92,246,0.1)', border: '1px solid rgba(139,92,246,0.2)' }}>
          🎬
        </div>
        <h3 className="text-lg font-bold mb-2" style={{ color: 'var(--text-primary)' }}>No Reels Found</h3>
        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>This account has not posted any reels yet.</p>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {reels.map((reel, i) => (
          <motion.div
            key={reel.id || i}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
            className="relative group cursor-pointer rounded-2xl overflow-hidden aspect-[9/16]"
            onClick={() => setSelectedReel(reel)}
            style={{ background: '#000' }}
          >
            <img
              src={reel.thumbnail_src || reel.display_url}
              alt="Reel"
              className="w-full h-full object-cover transition-slow group-hover:scale-105"
              loading="lazy"
            />

            {/* Gradient overlay */}
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-normal"
              style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.3) 50%, transparent 100%)' }}
            />

            {/* Play icon */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-normal">
              <div className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <svg className="w-7 h-7 text-white ml-1" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M6.3 2.841A1.5 1.5 0 004 4.11v11.78a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                </svg>
              </div>
            </div>

            {/* Stats at bottom */}
            <div className="absolute bottom-0 left-0 right-0 p-3 opacity-0 group-hover:opacity-100 transition-normal">
              <div className="flex items-center gap-3 text-white text-xs">
                <span className="flex items-center gap-1">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                  {formatNumber(reel.edge_media_preview_like?.count || 0)}
                </span>
                {reel.video_view_count && reel.video_view_count > 0 && (
                  <span className="flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                    {formatNumber(reel.video_view_count)}
                  </span>
                )}
              </div>
            </div>

            {/* Reel indicator badge */}
            <div className="absolute top-2 right-2 flex items-center gap-1 px-2 py-0.5 rounded-full text-white text-xs font-medium" style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)' }}>
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                <path d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z" fillRule="evenodd" clipRule="evenodd" />
              </svg>
              Reel
            </div>
          </motion.div>
        ))}
      </div>

      {selectedReel && (
        <PostModal post={selectedReel} onClose={() => setSelectedReel(null)} />
      )}
    </>
  );
};

export default ReelsGrid;
