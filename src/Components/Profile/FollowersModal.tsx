import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { XMarkIcon } from '@heroicons/react/24/outline';
import instagramService from '../../Services/instagram.service';
import { formatNumber } from '../../utils/formatters';

interface FollowersModalProps {
  username: string;
  mode: 'followers' | 'following';
  onClose: () => void;
}

const FollowersModal: React.FC<FollowersModalProps> = ({ username, mode, onClose }) => {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [nextCursor, setNextCursor] = useState('');
  const [loadingMore, setLoadingMore] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        if (mode === 'followers') {
          const result = await instagramService.getFollowers(username);
          setUsers(result.followers);
          setNextCursor(result.nextCursor || '');
        } else {
          const result = await instagramService.getFollowing(username);
          setUsers(result.following);
          setNextCursor(result.nextCursor || '');
        }
      } catch (err) {
        console.error('Error loading users:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [username, mode]);

  const loadMore = async () => {
    if (!nextCursor || loadingMore) return;
    setLoadingMore(true);
    try {
      if (mode === 'followers') {
        const result = await instagramService.getFollowers(username, nextCursor);
        setUsers((prev) => [...prev, ...result.followers]);
        setNextCursor(result.nextCursor || '');
      } else {
        const result = await instagramService.getFollowing(username, nextCursor);
        setUsers((prev) => [...prev, ...result.following]);
        setNextCursor(result.nextCursor || '');
      }
    } finally {
      setLoadingMore(false);
    }
  };

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="glass-card w-full max-w-md max-h-[80vh] flex flex-col overflow-hidden"
          style={{ borderRadius: '24px' }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-5 border-b" style={{ borderColor: 'var(--border-subtle)' }}>
            <h3 className="font-bold text-base capitalize" style={{ color: 'var(--text-primary)' }}>
              {mode === 'followers' ? '👥 Followers' : '➡️ Following'}
            </h3>
            <button onClick={onClose} className="btn-icon w-8 h-8">
              <XMarkIcon className="w-4 h-4" />
            </button>
          </div>

          {/* List */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {loading ? (
              [...Array(6)].map((_, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full skeleton flex-shrink-0" />
                  <div className="flex-1 space-y-2">
                    <div className="h-4 skeleton rounded w-28" />
                    <div className="h-3 skeleton rounded w-20" />
                  </div>
                </div>
              ))
            ) : users.length === 0 ? (
              <div className="text-center py-8" style={{ color: 'var(--text-muted)' }}>
                <span className="text-4xl block mb-3">🤷</span>
                <p>No {mode} found</p>
              </div>
            ) : (
              users.map((user: any, i) => (
                <motion.div
                  key={user.id || i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.03 }}
                  className="flex items-center gap-3 p-3 rounded-2xl transition-fast cursor-pointer"
                  style={{ border: '1px solid transparent' }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                    e.currentTarget.style.borderColor = 'var(--border-subtle)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'transparent';
                    e.currentTarget.style.borderColor = 'transparent';
                  }}
                >
                  <div className="relative flex-shrink-0">
                    <img
                      src={user.profile_pic_url || `https://ui-avatars.com/api/?name=${user.username}&background=8b5cf6&color=fff`}
                      alt={user.username}
                      className="w-11 h-11 rounded-full object-cover"
                    />
                    {user.is_verified && (
                      <div className="absolute -bottom-0.5 -right-0.5 badge-verified w-5 h-5">
                        <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" />
                        </svg>
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold truncate" style={{ color: 'var(--text-primary)' }}>{user.username}</p>
                    <p className="text-xs truncate" style={{ color: 'var(--text-muted)' }}>{user.full_name}</p>
                  </div>
                  {user.follower_count !== undefined && (
                    <span className="text-xs flex-shrink-0" style={{ color: 'var(--text-muted)' }}>
                      {formatNumber(user.follower_count)}
                    </span>
                  )}
                  {user.is_private && (
                    <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: 'rgba(255,255,255,0.08)', color: 'var(--text-muted)' }}>🔒</span>
                  )}
                </motion.div>
              ))
            )}
            {nextCursor && (
              <button
                onClick={loadMore}
                disabled={loadingMore}
                className="btn-secondary w-full text-sm mt-2"
              >
                {loadingMore ? 'Loading...' : 'Load more'}
              </button>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default FollowersModal;
