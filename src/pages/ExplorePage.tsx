import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import instagramService from '../Services/instagram.service';
import { formatNumber } from '../utils/formatters';

const ExplorePage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'profiles' | 'hashtags' | 'locations' | 'mentions'>('profiles');
  const [results, setResults] = useState<any>({ accounts: [], hashtags: [], locations: [], mentions: [], hashtagFeed: [] });
  const [loading, setLoading] = useState(false);
  const [popularPosts, setPopularPosts] = useState<any[]>([]);
  const [popularLoading, setPopularLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const loadPopular = async () => {
      setPopularLoading(true);
      try {
        const posts = await instagramService.searchPopular();
        setPopularPosts(posts.slice(0, 12));
      } catch (e) { console.error(e); }
      setPopularLoading(false);
    };
    loadPopular();
  }, []);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setLoading(true);
    setHasSearched(true);
    try {
      if (activeTab === 'profiles') {
        const r = await instagramService.searchProfiles(query);
        setResults({ accounts: r, hashtags: [], locations: [], mentions: [], hashtagFeed: [] });
      } else if (activeTab === 'hashtags') {
        const [ht, feed] = await Promise.allSettled([
          instagramService.searchHashtag(query),
          instagramService.searchHashtagFeed(query),
        ]);
        setResults({
          accounts: [],
          hashtags: ht.status === 'fulfilled' ? [ht.value] : [],
          hashtagFeed: feed.status === 'fulfilled' ? feed.value.posts : [],
          locations: [],
          mentions: [],
        });
      } else if (activeTab === 'locations') {
        const r = await instagramService.searchLocation(query);
        setResults({ accounts: [], hashtags: [], hashtagFeed: [], locations: r, mentions: [] });
      } else if (activeTab === 'mentions') {
        const r = await instagramService.searchMentions(query);
        setResults({ accounts: [], hashtags: [], hashtagFeed: [], locations: [], mentions: r });
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const hasResults = results.accounts.length > 0 || results.hashtags.length > 0 || results.locations.length > 0 || results.mentions.length > 0;

  return (
    <div className="p-4 lg:p-6 max-w-7xl mx-auto min-h-screen">
      <div className="mb-8">
        <h1 className="text-3xl font-black mb-2" style={{ color: 'var(--text-primary)' }}>
          🔍 Explore
        </h1>
        <p style={{ color: 'var(--text-secondary)' }}>Search profiles, hashtags, locations, and mentions</p>
      </div>

      {/* Search bar + tab selector */}
      <div className="glass-card p-5 mb-8">
        <div className="tab-nav mb-4" style={{ overflowX: 'auto' }}>
          {(['profiles', 'hashtags', 'locations', 'mentions'] as const).map((tab) => (
            <button
              key={tab}
              className={`tab-btn capitalize ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab === 'profiles' && '👤 '}
              {tab === 'hashtags' && '#️⃣ '}
              {tab === 'locations' && '📍 '}
              {tab === 'mentions' && '@ '}
              {tab}
            </button>
          ))}
        </div>
        <form onSubmit={handleSearch} className="flex gap-3">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search ${activeTab}...`}
            className="glass-input flex-1 px-4 py-3 text-sm"
          />
          <button type="submit" disabled={loading || !query.trim()} className="btn-primary">
            {loading ? (
              <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
            ) : 'Search'}
          </button>
        </form>
      </div>

      {/* Profile Results */}
      {results.accounts.length > 0 && (
        <div className="mb-8">
          <h2 className="section-title mb-4">Profiles ({results.accounts.length})</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {results.accounts.map((acc: any, i: number) => (
              <motion.div
                key={acc.id || i}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="glass-card glass-card-hover p-4 flex items-center gap-4 cursor-pointer"
                onClick={() => navigate(`/profile/${acc.username}`)}
              >
                <div className="relative flex-shrink-0">
                  <img
                    src={acc.profile_pic_url || `https://ui-avatars.com/api/?name=${acc.username}&background=8b5cf6&color=fff`}
                    alt={acc.username}
                    className="w-14 h-14 rounded-full object-cover"
                  />
                  {acc.is_verified && (
                    <div className="absolute -bottom-0.5 -right-0.5 badge-verified">
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" />
                      </svg>
                    </div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-sm truncate" style={{ color: 'var(--text-primary)' }}>{acc.username}</p>
                  <p className="text-xs truncate mb-1" style={{ color: 'var(--text-muted)' }}>{acc.full_name}</p>
                  {acc.follower_count !== undefined && (
                    <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                      {formatNumber(acc.follower_count)} followers
                    </p>
                  )}
                  {acc.is_private && <span className="text-xs" style={{ color: 'var(--text-muted)' }}>🔒 Private</span>}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Hashtag Results */}
      {results.hashtags && results.hashtags.length > 0 && (
        <div className="mb-8">
          <h2 className="section-title mb-4">Hashtags</h2>
          <div className="flex flex-wrap gap-3 mb-6">
            {results.hashtags.map((ht: any, i: number) => (
              <motion.button
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-card glass-card-hover px-5 py-3 cursor-pointer text-left"
                onClick={() => navigate(`/hashtag/${ht.name || query}`)}
              >
                <p className="font-bold text-gradient">#{ht.name || query}</p>
                {ht.media_count && <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>{formatNumber(ht.media_count)} posts</p>}
              </motion.button>
            ))}
          </div>
          {results.hashtagFeed && results.hashtagFeed.length > 0 && (
            <div>
              <h3 className="font-semibold text-sm mb-3" style={{ color: 'var(--text-secondary)' }}>Recent Posts</h3>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                {results.hashtagFeed.slice(0, 12).map((post: any, i: number) => (
                  <div key={i} className="aspect-square rounded-xl overflow-hidden">
                    <img src={post.display_url} alt="" className="w-full h-full object-cover" loading="lazy" />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Location Results */}
      {results.locations && results.locations.length > 0 && (
        <div className="mb-8">
          <h2 className="section-title mb-4">Locations</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {results.locations.map((loc: any, i: number) => (
              <motion.div
                key={loc.id || i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card glass-card-hover p-4 cursor-pointer"
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0" style={{ background: 'rgba(236,72,153,0.15)', border: '1px solid rgba(236,72,153,0.2)' }}>
                    📍
                  </div>
                  <div>
                    <p className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>{loc.name}</p>
                    {loc.address && <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>{loc.address}</p>}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Mentions Results */}
      {results.mentions && results.mentions.length > 0 && (
        <div className="mb-8">
          <h2 className="section-title mb-4">Mentions ({results.mentions.length})</h2>
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
            {results.mentions.map((post: any, i: number) => (
              <div key={i} className="aspect-square rounded-xl overflow-hidden">
                <img src={post.display_url} alt="" className="w-full h-full object-cover" loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* No results message */}
      {hasSearched && !loading && !hasResults && (
        <div className="text-center py-16">
          <span className="text-5xl block mb-4">🤷</span>
          <h3 className="text-lg font-bold mb-2" style={{ color: 'var(--text-primary)' }}>No results found</h3>
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Try a different search query</p>
        </div>
      )}

      {/* Popular Posts (shown by default when no search) */}
      {!hasSearched && (
        <div>
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="section-title">🔥 Popular Right Now</h2>
              <p className="section-subtitle">Trending posts from across Instagram</p>
            </div>
          </div>
          {popularLoading ? (
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
              {[...Array(12)].map((_, i) => <div key={i} className="aspect-square skeleton rounded-2xl" />)}
            </div>
          ) : (
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
              {popularPosts.map((post: any, i: number) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.03 }}
                  className="aspect-square rounded-2xl overflow-hidden relative group cursor-pointer"
                >
                  <img
                    src={post.display_url || post.thumbnail_src}
                    alt=""
                    className="w-full h-full object-cover transition-slow group-hover:scale-110"
                    loading="lazy"
                    onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-normal" />
                  {post.is_video && (
                    <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-black/60 flex items-center justify-center">
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M6.3 2.841A1.5 1.5 0 004 4.11v11.78a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                      </svg>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ExplorePage;
