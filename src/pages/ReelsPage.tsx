import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import instagramService from '../Services/instagram.service';
import ReelsGrid from '../Components/Reels/ReelsGrid';
import { InstagramPost } from '../types/instagram';

const ReelsPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [profileQuery, setProfileQuery] = useState('');
  const [reels, setReels] = useState<InstagramPost[]>([]);
  const [loading, setLoading] = useState(false);
  const [trendingMusic, setTrendingMusic] = useState<any[]>([]);
  const [musicLoading, setMusicLoading] = useState(false);
  const [activeMode, setActiveMode] = useState<'search' | 'profile' | 'music'>('search');

  useEffect(() => {
    const loadMusic = async () => {
      setMusicLoading(true);
      try {
        const music = await instagramService.getMusicTrending();
        setTrendingMusic(music.slice(0, 10));
      } catch (e) { console.error(e); }
      setMusicLoading(false);
    };
    loadMusic();
  }, []);

  const handleSearchReels = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    setLoading(true);
    setActiveMode('search');
    try {
      const results = await instagramService.searchReels(searchQuery);
      setReels(results);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleProfileReels = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profileQuery.trim()) return;
    setLoading(true);
    setActiveMode('profile');
    try {
      const [reelsFull] = await Promise.allSettled([
        instagramService.getProfileReelsFull(profileQuery.trim()),
      ]);
      if (reelsFull.status === 'fulfilled') {
        setReels(reelsFull.value);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAudioReels = async (audioId: string) => {
    setLoading(true);
    try {
      const results = await instagramService.getAudioReels(audioId);
      setReels(results);
      setActiveMode('music');
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 lg:p-6 max-w-7xl mx-auto min-h-screen">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-black mb-2" style={{ color: 'var(--text-primary)' }}>
          🎬 Reels Discovery
        </h1>
        <p style={{ color: 'var(--text-secondary)' }}>Search, discover, and explore Instagram Reels</p>
      </div>

      {/* Search panels */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
        {/* Search reels by query */}
        <div className="glass-card p-5">
          <h3 className="font-bold text-sm mb-3 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
            <span>🔍</span> Search Reels
          </h3>
          <form onSubmit={handleSearchReels} className="flex gap-2">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by keyword..."
              className="glass-input flex-1 px-3 py-2.5 text-sm"
            />
            <button type="submit" disabled={loading} className="btn-primary text-sm">
              Search
            </button>
          </form>
        </div>

        {/* Get reels by profile */}
        <div className="glass-card p-5">
          <h3 className="font-bold text-sm mb-3 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
            <span>👤</span> Profile Reels
          </h3>
          <form onSubmit={handleProfileReels} className="flex gap-2">
            <input
              type="text"
              value={profileQuery}
              onChange={(e) => setProfileQuery(e.target.value)}
              placeholder="Enter username..."
              className="glass-input flex-1 px-3 py-2.5 text-sm"
            />
            <button type="submit" disabled={loading} className="btn-primary text-sm">
              Load
            </button>
          </form>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Reels grid */}
        <div className="lg:col-span-3">
          {loading ? (
            <ReelsGrid reels={[]} loading={true} />
          ) : reels.length > 0 ? (
            <>
              <div className="flex items-center justify-between mb-4">
                <h2 className="section-title">
                  {activeMode === 'search' && `Results for "${searchQuery}"`}
                  {activeMode === 'profile' && `@${profileQuery}'s Reels`}
                  {activeMode === 'music' && 'Reels with this Audio'}
                </h2>
                <span className="text-sm" style={{ color: 'var(--text-muted)' }}>{reels.length} reels</span>
              </div>
              <ReelsGrid reels={reels} />
            </>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-center glass-card">
              <span className="text-5xl mb-4">🎬</span>
              <h3 className="text-lg font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
                Discover Reels
              </h3>
              <p className="text-sm max-w-xs" style={{ color: 'var(--text-secondary)' }}>
                Search by keyword, browse the reels of a profile, or tap a trending track to load reels with that audio.
              </p>
            </div>
          )}
        </div>

        {/* Trending Music Sidebar */}
        <div>
          <div className="glass-card p-4 sticky top-6">
            <h3 className="section-title text-sm mb-4">🎵 Trending Music</h3>
            {musicLoading ? (
              <div className="space-y-3">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-10 h-10 skeleton rounded-xl" />
                    <div className="flex-1 space-y-2">
                      <div className="h-3 skeleton rounded w-24" />
                      <div className="h-3 skeleton rounded w-16" />
                    </div>
                  </div>
                ))}
              </div>
            ) : trendingMusic.length === 0 ? (
              <p className="text-sm" style={{ color: 'var(--text-muted)' }}>No trending music available</p>
            ) : (
              <div className="space-y-2">
                {trendingMusic.map((track: any, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-center gap-3 p-2.5 rounded-xl cursor-pointer transition-fast"
                    style={{ border: '1px solid transparent' }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                      e.currentTarget.style.borderColor = 'var(--border-subtle)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'transparent';
                      e.currentTarget.style.borderColor = 'transparent';
                    }}
                    onClick={() => track.id && handleAudioReels(track.id)}
                  >
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center text-base flex-shrink-0" style={{ background: 'linear-gradient(135deg, rgba(139,92,246,0.2), rgba(236,72,153,0.2))' }}>
                      🎵
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold truncate" style={{ color: 'var(--text-primary)' }}>
                        {track.title || track.name || `Track ${i + 1}`}
                      </p>
                      <p className="text-xs truncate" style={{ color: 'var(--text-muted)' }}>
                        {track.artist || track.author_name || 'Unknown Artist'}
                      </p>
                    </div>
                    <div className="flex gap-0.5 items-end h-5 flex-shrink-0">
                      {[2, 4, 3, 5, 2].map((h, j) => (
                        <div
                          key={j}
                          className="w-0.5 rounded-full"
                          style={{
                            height: `${h * 3}px`,
                            background: 'linear-gradient(to top, #8b5cf6, #ec4899)',
                            animationDelay: `${j * 0.1}s`,
                          }}
                        />
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReelsPage;
