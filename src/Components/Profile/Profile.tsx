import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { InstagramProfile, InstagramPost, InstagramHighlight } from '../../types/instagram';
import ProfileHeader from './ProfileHeader';
import PostGrid from '../Posts/PostGrid';
import Highlights from '../Highlights/Highlights';
import ReelsGrid from '../Reels/ReelsGrid';
import instagramService from '../../Services/instagram.service';

interface ProfileProps {
  profile: InstagramProfile | null;
  loading: boolean;
  posts: InstagramPost[];
  onTabChange: (tab: string) => void;
  activeTab: string;
}

const Profile: React.FC<ProfileProps> = ({ profile, loading, posts, onTabChange, activeTab }) => {
  const [highlights, setHighlights] = useState<InstagramHighlight[]>([]);
  const [reels, setReels] = useState<InstagramPost[]>([]);
  const [taggedPosts, setTaggedPosts] = useState<InstagramPost[]>([]);
  const [reelsLoading, setReelsLoading] = useState(false);
  const [taggedLoading, setTaggedLoading] = useState(false);
  const [highlightsLoading, setHighlightsLoading] = useState(false);

  useEffect(() => {
    if (!profile?.username) return;

    setHighlightsLoading(true);
    instagramService.getHighlights(profile.username)
      .then(setHighlights)
      .catch(console.error)
      .finally(() => setHighlightsLoading(false));
  }, [profile]);

  useEffect(() => {
    if (!profile?.username) return;

    if (activeTab === 'reels' && reels.length === 0) {
      setReelsLoading(true);
      instagramService.getProfileReels(profile.username)
        .then(setReels)
        .catch(console.error)
        .finally(() => setReelsLoading(false));
    }

    if (activeTab === 'tagged' && taggedPosts.length === 0) {
      setTaggedLoading(true);
      instagramService.getTaggedPosts(profile.username)
        .then(setTaggedPosts)
        .catch(console.error)
        .finally(() => setTaggedLoading(false));
    }
  }, [activeTab, profile, reels.length, taggedPosts.length]);

  const renderTabContent = () => {
    if (!profile) return null;

    switch (activeTab) {
      case 'posts':
        return (
          <motion.div
            key="posts"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <PostGrid
              posts={posts}
              loading={loading}
              onPostClick={(post) => console.log('Post clicked:', post)}
            />
          </motion.div>
        );

      case 'reels':
        return (
          <motion.div
            key="reels"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <ReelsGrid reels={reels} loading={reelsLoading} />
          </motion.div>
        );

      case 'tagged':
        return (
          <motion.div
            key="tagged"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <PostGrid
              posts={taggedPosts}
              loading={taggedLoading}
              onPostClick={(post) => console.log('Tagged post clicked:', post)}
            />
          </motion.div>
        );

      case 'saved':
        return (
          <motion.div
            key="saved"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="py-16 text-center"
          >
            <span className="text-5xl block mb-4">🔖</span>
            <h3 className="text-lg font-bold mb-2" style={{ color: 'var(--text-primary)' }}>Saved Posts</h3>
            <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
              Saved posts require authentication to view.
            </p>
          </motion.div>
        );

      default:
        return null;
    }
  };

  if (loading && !profile) {
    return (
      <div className="glass-card p-6 space-y-4">
        <div className="flex gap-6 items-start">
          <div className="w-28 h-28 rounded-full skeleton flex-shrink-0" />
          <div className="flex-1 space-y-3">
            <div className="h-6 skeleton rounded w-40" />
            <div className="flex gap-6">
              {[...Array(3)].map((_, i) => <div key={i} className="h-10 skeleton rounded w-16" />)}
            </div>
            <div className="h-4 skeleton rounded w-full" />
            <div className="h-4 skeleton rounded w-3/4" />
          </div>
        </div>
      </div>
    );
  }

  if (!profile) return null;

  return (
    <div className="space-y-5">
      <ProfileHeader profile={profile} activeTab={activeTab} onTabChange={onTabChange} />

      {/* Highlights */}
      {(highlights.length > 0 || highlightsLoading) && (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card p-4"
        >
          <Highlights highlights={highlights} loading={highlightsLoading} />
        </motion.div>
      )}

      {/* Tab Content */}
      <div>{renderTabContent()}</div>
    </div>
  );
};

export default Profile;
