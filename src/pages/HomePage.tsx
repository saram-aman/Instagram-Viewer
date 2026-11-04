import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, Variants } from 'framer-motion';
import instagramService from '../Services/instagram.service';
import { formatNumber } from '../utils/formatters';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};

const itemVariants: Variants = {
  hidden: { y: 30, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.5, ease: 'easeOut' } },
};

const HomePage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [popularPosts, setPopularPosts] = useState<any[]>([]);
  const [trendingMusic, setTrendingMusic] = useState<any[]>([]);
  const [searchSuggestions, setSearchSuggestions] = useState<any[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [loadingPopular, setLoadingPopular] = useState(false);
  const [searchLoading, setSearchLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const loadFeatured = async () => {
      setLoadingPopular(true);
      try {
        const [popular, music] = await Promise.allSettled([
          instagramService.searchPopular(),
          instagramService.getMusicTrending(),
        ]);
        if (popular.status === 'fulfilled') setPopularPosts(popular.value.slice(0, 9));
        if (music.status === 'fulfilled') setTrendingMusic(music.value.slice(0, 6));
      } catch (err) {
        console.error('Error loading featured content:', err);
      } finally {
        setLoadingPopular(false);
      }
    };
    loadFeatured();
  }, []);

  useEffect(() => {
    if (!searchQuery.trim() || searchQuery.length < 2) {
      setSearchSuggestions([]);
      setShowSuggestions(false);
      return;
    }
    const timer = setTimeout(async () => {
      setSearchLoading(true);
      try {
        const results = await instagramService.searchProfiles(searchQuery);
        setSearchSuggestions(results.slice(0, 5));
        setShowSuggestions(true);
      } catch {
        setSearchSuggestions([]);
      } finally {
        setSearchLoading(false);
      }
    }, 400);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/profile/${searchQuery.trim()}`);
    }
  };

  const handleSuggestionClick = (username: string) => {
    setShowSuggestions(false);
    navigate(`/profile/${username}`);
  };

  const stats = [
    { label: 'API Endpoints', value: '37', icon: '⚡' },
    { label: 'Profile Data', value: '100%', icon: '👤' },
    { label: 'Stories', value: 'Live', icon: '📸' },
    { label: 'Reels', value: 'HD', icon: '🎬' },
  ];

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Hero Section */}
      <section className="relative flex flex-col items-center justify-center min-h-screen px-4 py-20 text-center">
        {/* Animated gradient blob */}
        <div
          className="absolute w-[700px] h-[700px] rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse, rgba(139,92,246,0.15) 0%, rgba(236,72,153,0.1) 50%, transparent 70%)',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            filter: 'blur(60px)',
          }}
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="relative z-10 max-w-3xl mx-auto"
        >
          {/* Badge */}
          <motion.div variants={itemVariants} className="mb-6 inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold" style={{ background: 'rgba(139,92,246,0.15)', border: '1px solid rgba(139,92,246,0.3)', color: '#a78bfa' }}>
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            37 Instagram APIs — Live & Connected
          </motion.div>

          {/* Main Heading */}
          <motion.h1 variants={itemVariants} className="text-5xl sm:text-6xl lg:text-7xl font-black mb-6 leading-tight tracking-tight">
            <span style={{ color: 'var(--text-primary)' }}>Explore</span>{' '}
            <span className="animate-gradient-text">Instagram</span>
            <br />
            <span style={{ color: 'var(--text-primary)' }}>like never before</span>
          </motion.h1>

          <motion.p variants={itemVariants} className="text-lg mb-10 max-w-xl mx-auto leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            Browse profiles, stories, reels, highlights, and more with real-time data from 37 Instagram API endpoints — all in one beautiful viewer.
          </motion.p>

          {/* Search Bar */}
          <motion.div variants={itemVariants} className="relative max-w-lg mx-auto mb-10">
            <form onSubmit={handleSearch}>
              <div className="relative flex items-center">
                <div className="absolute left-4 pointer-events-none">
                  {searchLoading ? (
                    <svg className="w-5 h-5 animate-spin" style={{ color: 'var(--accent-purple)' }} fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5" style={{ color: 'var(--text-muted)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  )}
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => searchSuggestions.length > 0 && setShowSuggestions(true)}
                  onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                  placeholder="Search Instagram username..."
                  className="glass-input w-full pl-12 pr-36 py-4 text-base"
                  style={{ borderRadius: '16px', fontSize: '1rem' }}
                />
                <button
                  type="submit"
                  disabled={!searchQuery.trim()}
                  className="btn-primary absolute right-2"
                  style={{ padding: '0.625rem 1.25rem', borderRadius: '12px' }}
                >
                  Search
                </button>
              </div>
            </form>

            {/* Autocomplete Suggestions */}
            {showSuggestions && searchSuggestions.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute left-0 right-0 top-full mt-2 glass-card overflow-hidden z-50"
                style={{ borderRadius: '16px' }}
              >
                {searchSuggestions.map((user: any, i) => (
                  <button
                    key={i}
                    className="w-full flex items-center gap-3 px-4 py-3 text-left transition-fast"
                    style={{ borderBottom: i < searchSuggestions.length - 1 ? '1px solid var(--border-subtle)' : 'none' }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.05)')}
                    onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                    onClick={() => handleSuggestionClick(user.username)}
                  >
                    <img
                      src={user.profile_pic_url || `https://ui-avatars.com/api/?name=${user.username}&background=8b5cf6&color=fff`}
                      alt={user.username}
                      className="w-9 h-9 rounded-full object-cover"
                    />
                    <div>
                      <p className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                        {user.username}
                        {user.is_verified && <span className="ml-1 text-blue-400">✓</span>}
                      </p>
                      <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{user.full_name}</p>
                    </div>
                    {user.follower_count && (
                      <span className="ml-auto text-xs" style={{ color: 'var(--text-muted)' }}>
                        {formatNumber(user.follower_count)}
                      </span>
                    )}
                  </button>
                ))}
              </motion.div>
            )}
          </motion.div>

          {/* Quick links */}
          <motion.div variants={itemVariants} className="flex flex-wrap gap-2 justify-center mb-8">
            {['instagram', 'natgeo', 'nasa', 'google'].map((name) => (
              <button
                key={name}
                onClick={() => navigate(`/profile/${name}`)}
                className="btn-secondary text-xs"
                style={{ padding: '6px 14px', borderRadius: '20px' }}
              >
                @{name}
              </button>
            ))}
          </motion.div>

          {/* Stats strip */}
          <motion.div variants={itemVariants} className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-2xl mx-auto">
            {stats.map((stat) => (
              <div key={stat.label} className="glass-card p-4 text-center" style={{ borderRadius: '16px' }}>
                <span className="text-2xl block mb-1">{stat.icon}</span>
                <span className="text-xl font-black text-gradient">{stat.value}</span>
                <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* Popular Posts Section */}
      {(loadingPopular || popularPosts.length > 0) && (
        <section className="px-6 py-12 max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="section-title">🔥 Trending Now</h2>
              <p className="section-subtitle">Popular content from across Instagram</p>
            </div>
            <button onClick={() => navigate('/explore')} className="btn-secondary text-sm">
              View All →
            </button>
          </div>

          {loadingPopular ? (
            <div className="grid grid-cols-3 gap-3">
              {[...Array(9)].map((_, i) => (
                <div key={i} className="aspect-square skeleton rounded-2xl" />
              ))}
            </div>
          ) : (
            <motion.div
              className="grid grid-cols-3 gap-3"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {popularPosts.map((post: any, i) => (
                <motion.div
                  key={post.id || i}
                  variants={itemVariants}
                  className="post-grid-item aspect-square glass-card-hover cursor-pointer"
                  style={{ borderRadius: '16px', overflow: 'hidden' }}
                >
                  <img
                    src={post.display_url || post.thumbnail_src}
                    alt="Popular post"
                    className="w-full h-full object-cover transition-slow"
                    onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                    loading="lazy"
                  />
                  {post.is_video && (
                    <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-black/60 flex items-center justify-center">
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M6.3 2.841A1.5 1.5 0 004 4.11v11.78a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                      </svg>
                    </div>
                  )}
                </motion.div>
              ))}
            </motion.div>
          )}
        </section>
      )}

      {/* Trending Music Section */}
      {trendingMusic.length > 0 && (
        <section className="px-6 pb-16 max-w-6xl mx-auto">
          <div className="mb-6">
            <h2 className="section-title">🎵 Trending Music on Reels</h2>
            <p className="section-subtitle">Hot tracks being used in Instagram Reels</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {trendingMusic.map((track: any, i) => (
              <motion.div
                key={i}
                className="glass-card glass-card-hover p-4 flex items-center gap-4 cursor-pointer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex-shrink-0 flex items-center justify-center text-xl"
                  style={{ background: 'linear-gradient(135deg, rgba(139,92,246,0.3), rgba(236,72,153,0.2))' }}
                >
                  🎵
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold truncate" style={{ color: 'var(--text-primary)' }}>
                    {track.title || track.name || `Track ${i + 1}`}
                  </p>
                  <p className="text-xs truncate mt-0.5" style={{ color: 'var(--text-muted)' }}>
                    {track.artist || track.author_name || 'Artist Unknown'}
                  </p>
                </div>
                <div className="flex-shrink-0">
                  <div className="flex gap-0.5 items-end h-6">
                    {[3, 5, 4, 6, 3, 5].map((h, j) => (
                      <div
                        key={j}
                        className="w-1 rounded-full animate-bounce-gentle"
                        style={{
                          height: `${h * 3}px`,
                          background: 'linear-gradient(to top, #8b5cf6, #ec4899)',
                          animationDelay: `${j * 0.1}s`,
                        }}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* Features Section */}
      <section className="px-6 py-16 max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-black mb-3" style={{ color: 'var(--text-primary)' }}>
            Everything you need to <span className="text-gradient">explore Instagram</span>
          </h2>
          <p style={{ color: 'var(--text-secondary)' }}>Powered by 37 real-time API endpoints</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { icon: '👤', title: 'Full Profiles', desc: 'Bio, stats, engagement rate, country info, and account history', color: '#8b5cf6' },
            { icon: '📖', title: 'Stories Viewer', desc: 'View all active stories with video playback and download support', color: '#ec4899' },
            { icon: '✨', title: 'Highlights', desc: 'Browse all saved highlight reels with full story detail view', color: '#f59e0b' },
            { icon: '🎬', title: 'Reels Discovery', desc: 'Explore reels by profile, search query, or trending audio', color: '#10b981' },
            { icon: '#️⃣', title: 'Hashtag Explorer', desc: 'Search hashtags, view feed, track metrics and trends', color: '#6366f1' },
            { icon: '💬', title: 'Post Comments', desc: 'Live comments, replies, and likers for any public post', color: '#f43f5e' },
          ].map((feat) => (
            <motion.div
              key={feat.title}
              className="glass-card glass-card-hover p-6"
              whileHover={{ y: -4 }}
            >
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl mb-4"
                style={{ background: `${feat.color}22`, border: `1px solid ${feat.color}44` }}
              >
                {feat.icon}
              </div>
              <h3 className="font-bold text-base mb-2" style={{ color: 'var(--text-primary)' }}>{feat.title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{feat.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomePage;
