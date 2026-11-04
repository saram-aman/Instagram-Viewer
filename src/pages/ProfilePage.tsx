import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import instagramService from '../Services/instagram.service';
import { InstagramProfile, InstagramPost, InstagramStory } from '../types/instagram';
import { formatNumber } from '../utils/formatters';
import Profile from '../Components/Profile/Profile';
import Story from '../Components/Story/Story';
import EngagementCard from '../Components/Profile/EngagementCard';
import FollowersModal from '../Components/Profile/FollowersModal';

const ProfilePage: React.FC = () => {
  const { username } = useParams<{ username: string }>();
  const navigate = useNavigate();
  const [profile, setProfile] = useState<InstagramProfile | null>(null);
  const [posts, setPosts] = useState<InstagramPost[]>([]);
  const [stories, setStories] = useState<InstagramStory[]>([]);
  const [engagement, setEngagement] = useState<any>(null);
  const [similarAccounts, setSimilarAccounts] = useState<any[]>([]);
  const [countryInfo, setCountryInfo] = useState<any>(null);
  const [aboutInfo, setAboutInfo] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState('posts');
  const [followersModal, setFollowersModal] = useState<'followers' | 'following' | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const fetchProfile = useCallback(async (uname: string) => {
    setLoading(true);
    setError(null);
    setProfile(null);
    setPosts([]);
    setStories([]);
    setEngagement(null);
    setSimilarAccounts([]);
    setCountryInfo(null);
    setAboutInfo(null);

    try {
      // Core data - profile + posts (required)
      const { profile: profileData, posts: postsData } = await instagramService.searchProfile(uname);

      const mappedProfile: InstagramProfile = {
        id: profileData.id || '',
        username: profileData.username,
        name: profileData.full_name || profileData.username,
        full_name: profileData.full_name || profileData.username,
        avatar: profileData.avatar || '',
        avatar_hd: profileData.avatar_hd || profileData.avatar || '',
        followers: profileData.follower_count || 0,
        following: profileData.following_count || 0,
        posts: profileData.posts || 0,
        is_business: false,
        is_private: profileData.is_private || false,
        is_verified: profileData.is_verified || false,
        website: profileData.website,
        biography: profileData.biography,
        external_url: profileData.external_url,
        media_count: profileData.posts || 0,
        follower_count: profileData.follower_count || 0,
        following_count: profileData.following_count || 0,
        profile_pic_url: profileData.avatar || '',
        profile_pic_url_hd: profileData.avatar_hd || profileData.avatar || '',
        edge_owner_to_timeline_media: {
          count: profileData.posts || 0,
          page_info: { has_next_page: false, end_cursor: null },
          edges: postsData.map(post => ({ node: { ...post, edge_media_preview_like: { count: 0 }, edge_media_to_comment: { count: 0 }, is_video: post.is_video || false, video_url: post.video_url || '' } }))
        }
      };

      setProfile(mappedProfile);
      setPosts(postsData);

      // Load secondary data in parallel (non-blocking)
      Promise.allSettled([
        instagramService.getStories(uname),
        instagramService.getEngagement(uname),
        instagramService.getSimilarAccounts(uname),
        profileData.id ? instagramService.getProfileCountry(profileData.id) : Promise.resolve(null),
        instagramService.getProfileAbout(uname),
      ]).then(([storiesRes, engagementRes, similarRes, countryRes, aboutRes]) => {
        if (storiesRes.status === 'fulfilled') setStories(storiesRes.value);
        if (engagementRes.status === 'fulfilled') setEngagement(engagementRes.value);
        if (similarRes.status === 'fulfilled') setSimilarAccounts(similarRes.value.slice(0, 8));
        if (countryRes.status === 'fulfilled' && countryRes.value) setCountryInfo(countryRes.value);
        if (aboutRes.status === 'fulfilled') setAboutInfo(aboutRes.value);
      });

    } catch (err) {
      console.error('Error fetching profile:', err);
      setError('Profile not found or private. Please check the username.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (username) {
      fetchProfile(username);
    }
  }, [username, fetchProfile]);

  const handleNewSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/profile/${searchQuery.trim()}`);
      setSearchQuery('');
    }
  };

  if (loading) {
    return (
      <div className="p-6 max-w-7xl mx-auto">
        {/* Search bar */}
        <div className="mb-8">
          <form onSubmit={handleNewSearch} className="flex gap-3 max-w-md">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search another profile..."
              className="glass-input flex-1 px-4 py-2.5 text-sm"
            />
            <button type="submit" className="btn-primary">Search</button>
          </form>
        </div>
        {/* Skeleton */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-3 space-y-6">
            <div className="glass-card p-6 space-y-4">
              <div className="flex gap-6 items-start">
                <div className="w-28 h-28 rounded-full skeleton flex-shrink-0" />
                <div className="flex-1 space-y-3">
                  <div className="h-6 skeleton rounded w-40" />
                  <div className="h-4 skeleton rounded w-32" />
                  <div className="flex gap-6">
                    {[...Array(3)].map((_, i) => <div key={i} className="h-10 skeleton rounded w-16" />)}
                  </div>
                  <div className="h-4 skeleton rounded w-full" />
                  <div className="h-4 skeleton rounded w-3/4" />
                </div>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {[...Array(9)].map((_, i) => <div key={i} className="aspect-square skeleton rounded-2xl" />)}
            </div>
          </div>
          <div className="space-y-4">
            <div className="glass-card p-5 space-y-4">
              <div className="h-5 skeleton rounded w-32" />
              {[...Array(4)].map((_, i) => <div key={i} className="h-12 skeleton rounded-xl" />)}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6">
        <div className="glass-card p-10 max-w-md w-full text-center">
          <span className="text-6xl block mb-6">😕</span>
          <h2 className="text-xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>Profile Not Found</h2>
          <p className="text-sm mb-6" style={{ color: 'var(--text-secondary)' }}>{error}</p>
          <div className="space-y-3">
            <form onSubmit={handleNewSearch} className="flex gap-2">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Try another username..."
                className="glass-input flex-1 px-3 py-2 text-sm"
              />
              <button type="submit" className="btn-primary">Go</button>
            </form>
            <button onClick={() => navigate('/')} className="btn-secondary w-full text-sm">← Back to Home</button>
          </div>
        </div>
      </div>
    );
  }

  if (!profile) return null;

  return (
    <div className="p-4 lg:p-6 max-w-7xl mx-auto">
      {/* Top search bar */}
      <div className="mb-6 flex gap-3 items-center flex-wrap">
        <form onSubmit={handleNewSearch} className="flex gap-2 flex-1 max-w-sm">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search another profile..."
            className="glass-input flex-1 px-4 py-2 text-sm"
          />
          <button type="submit" className="btn-primary text-sm">Search</button>
        </form>
        <div className="flex gap-2 ml-auto">
          <button onClick={() => navigate('/explore')} className="btn-secondary text-sm">
            🔍 Explore
          </button>
          <button onClick={() => navigate('/reels')} className="btn-secondary text-sm">
            🎬 Reels
          </button>
        </div>
      </div>

      {/* Main Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left: Profile + content */}
        <div className="lg:col-span-3 space-y-6">
          {/* Stories strip */}
          {stories.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card p-4"
            >
              <Story stories={stories} />
            </motion.div>
          )}

          {/* Profile main component */}
          <Profile
            profile={profile}
            loading={false}
            posts={posts}
            onTabChange={setActiveTab}
            activeTab={activeTab}
          />
        </div>

        {/* Right: Sidebar */}
        <div className="space-y-5">
          {/* Account Info Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="glass-card p-5"
          >
            <h3 className="section-title text-sm mb-4">Account Info</h3>
            <div className="space-y-3">
              {profile.is_verified && (
                <div className="flex items-center gap-2 text-sm">
                  <span className="text-blue-400">✓</span>
                  <span style={{ color: 'var(--text-secondary)' }}>Verified Account</span>
                </div>
              )}
              {profile.is_private && (
                <div className="flex items-center gap-2 text-sm">
                  <span>🔒</span>
                  <span style={{ color: 'var(--text-secondary)' }}>Private Account</span>
                </div>
              )}
              {profile.is_business && (
                <div className="flex items-center gap-2 text-sm">
                  <span>💼</span>
                  <span style={{ color: 'var(--text-secondary)' }}>Business Account</span>
                </div>
              )}
              {countryInfo?.country && (
                <div className="flex items-center gap-2 text-sm">
                  <span>🌍</span>
                  <span style={{ color: 'var(--text-secondary)' }}>{countryInfo.country}</span>
                </div>
              )}
              {countryInfo?.account_created && (
                <div className="flex items-center gap-2 text-sm">
                  <span>📅</span>
                  <span style={{ color: 'var(--text-secondary)' }}>
                    Joined {new Date(countryInfo.account_created).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                  </span>
                </div>
              )}

              {/* Stat buttons - open followers modal */}
              <div className="grid grid-cols-3 gap-2 pt-2 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
                <div className="text-center p-3 rounded-xl transition-fast cursor-pointer"
                  style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-subtle)' }}
                  onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.07)'}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.03)'}
                >
                  <p className="text-base font-black" style={{ color: 'var(--text-primary)' }}>{formatNumber(profile.media_count)}</p>
                  <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Posts</p>
                </div>
                <div className="text-center p-3 rounded-xl transition-fast cursor-pointer"
                  style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-subtle)' }}
                  onClick={() => setFollowersModal('followers')}
                  onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(139,92,246,0.1)'; e.currentTarget.style.borderColor = 'rgba(139,92,246,0.3)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.03)'; e.currentTarget.style.borderColor = 'var(--border-subtle)'; }}
                >
                  <p className="text-base font-black text-gradient">{formatNumber(profile.follower_count)}</p>
                  <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Followers</p>
                </div>
                <div className="text-center p-3 rounded-xl transition-fast cursor-pointer"
                  style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-subtle)' }}
                  onClick={() => setFollowersModal('following')}
                  onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(139,92,246,0.1)'; e.currentTarget.style.borderColor = 'rgba(139,92,246,0.3)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.03)'; e.currentTarget.style.borderColor = 'var(--border-subtle)'; }}
                >
                  <p className="text-base font-black text-gradient">{formatNumber(profile.following_count)}</p>
                  <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Following</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Engagement Card */}
          <EngagementCard engagement={engagement} profile={profile} />

          {/* About Info */}
          {aboutInfo && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="glass-card p-5"
            >
              <h3 className="section-title text-sm mb-3">About</h3>
              {aboutInfo.category && (
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs px-2 py-1 rounded-lg" style={{ background: 'rgba(139,92,246,0.15)', color: '#a78bfa', border: '1px solid rgba(139,92,246,0.25)' }}>
                    {aboutInfo.category}
                  </span>
                </div>
              )}
              {aboutInfo.phone && (
                <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>📞 {aboutInfo.phone}</p>
              )}
              {aboutInfo.email && (
                <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>📧 {aboutInfo.email}</p>
              )}
              {aboutInfo.address && (
                <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>📍 {aboutInfo.address}</p>
              )}
            </motion.div>
          )}

          {/* Similar Accounts */}
          {similarAccounts.length > 0 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="glass-card p-5"
            >
              <h3 className="section-title text-sm mb-4">Similar Accounts</h3>
              <div className="space-y-3">
                {similarAccounts.map((acc: any, i) => (
                  <div
                    key={acc.id || i}
                    className="flex items-center gap-3 cursor-pointer p-2 rounded-xl transition-fast"
                    style={{ borderRadius: '12px' }}
                    onClick={() => navigate(`/profile/${acc.username}`)}
                    onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
                    onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                  >
                    <img
                      src={acc.profile_pic_url || `https://ui-avatars.com/api/?name=${acc.username}&background=8b5cf6&color=fff`}
                      alt={acc.username}
                      className="w-10 h-10 rounded-full object-cover flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold truncate" style={{ color: 'var(--text-primary)' }}>
                        {acc.username}
                        {acc.is_verified && <span className="text-blue-400 ml-1">✓</span>}
                      </p>
                      {acc.follower_count !== undefined && (
                        <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{formatNumber(acc.follower_count)} followers</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
            className="glass-card p-5"
          >
            <h3 className="section-title text-sm mb-4">Quick Actions</h3>
            <div className="space-y-2">
              <button
                onClick={() => navigate(`/hashtag/explore`)}
                className="btn-secondary w-full text-sm text-left flex items-center gap-2"
                style={{ justifyContent: 'flex-start' }}
              >
                <span>#️⃣</span> Browse Hashtags
              </button>
              <button
                onClick={() => navigate('/reels')}
                className="btn-secondary w-full text-sm text-left flex items-center gap-2"
                style={{ justifyContent: 'flex-start' }}
              >
                <span>🎬</span> Discover Reels
              </button>
              <button
                onClick={() => navigate('/api-status')}
                className="btn-secondary w-full text-sm text-left flex items-center gap-2"
                style={{ justifyContent: 'flex-start' }}
              >
                <span>⚡</span> API Dashboard
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Followers/Following Modal */}
      <AnimatePresence>
        {followersModal && (
          <FollowersModal
            username={profile.username}
            mode={followersModal}
            onClose={() => setFollowersModal(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProfilePage;
