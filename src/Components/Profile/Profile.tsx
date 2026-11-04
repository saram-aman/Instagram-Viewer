import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { InstagramProfile, InstagramPost, InstagramHighlight } from '../../types/instagram';
import ProfileHeader from './ProfileHeader';
import PostGrid from '../Posts/PostGrid';
import Highlights from '../Highlights/Highlights';
import instagramService from '../../Services/instagram.service';

interface ProfileProps {
  profile: InstagramProfile | null;
  loading: boolean;
  posts: InstagramPost[];
  onTabChange: (tab: string) => void;
  activeTab: string;
}

const Profile: React.FC<ProfileProps> = ({
  profile,
  loading,
  posts,
  onTabChange,
  activeTab,
}) => {
  const [isClient, setIsClient] = useState(false);
  const [highlights, setHighlights] = useState<InstagramHighlight[]>([]);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (profile && profile.username) {
      instagramService.getHighlights(profile.username).then(setHighlights).catch(console.error);
    }
  }, [profile]);

  if (!isClient) {
    return null;
  }

  const renderTabContent = () => {
    if (!profile) return null;

    switch (activeTab) {
      case 'posts':
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <PostGrid 
              posts={posts} 
              loading={loading} 
              onPostClick={(post) => {
                console.log('Post clicked:', post);
              }}
            />
          </motion.div>
        );
      case 'reels':
        return (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="py-12 text-center"
          >
            <h3 className="text-xl font-semibold text-gray-700">Reels Coming Soon</h3>
            <p className="text-gray-500 mt-2">Reels will be displayed here when available.</p>
          </motion.div>
        );
      case 'saved':
        return (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="py-12 text-center"
          >
            <h3 className="text-xl font-semibold text-gray-700">Saved Posts</h3>
            <p className="text-gray-500 mt-2">Your saved posts will appear here.</p>
          </motion.div>
        );
      case 'tagged':
        return (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="py-12 text-center"
          >
            <h3 className="text-xl font-semibold text-gray-700">Tagged Posts</h3>
            <p className="text-gray-500 mt-2">Posts you&apos;re tagged in will appear here.</p>
          </motion.div>
        );
      default:
        return null;
    }
  };

  if (loading && !profile) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="animate-pulse">
          <div className="flex flex-col md:flex-row items-center md:items-start space-y-6 md:space-y-0 md:space-x-12">
            <div className="w-32 h-32 md:w-40 md:h-40 rounded-full bg-gray-200"></div>
            <div className="flex-1 w-full space-y-4">
              <div className="h-8 bg-gray-200 rounded w-1/3"></div>
              <div className="flex space-x-8">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="h-6 bg-gray-200 rounded w-16"></div>
                ))}
              </div>
              <div className="space-y-2">
                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2"></div>
              </div>
            </div>
          </div>
          <div className="mt-12 grid grid-cols-3 gap-6">
            {[...Array(9)].map((_, i) => (
              <div key={i} className="aspect-square bg-gray-200 rounded-md"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
        <div className="bg-white p-8 rounded-2xl shadow-lg">
          <svg
            className="mx-auto h-12 w-12 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
            />
          </svg>
          <h3 className="mt-2 text-lg font-medium text-gray-900">No profile found</h3>
          <p className="mt-1 text-sm text-gray-500">The requested profile could not be found.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <ProfileHeader 
        profile={profile} 
        activeTab={activeTab} 
        onTabChange={onTabChange} 
      />

      {/* Highlights */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Highlights 
          highlights={highlights} 
          loading={loading} 
        />
      </motion.div>

      {/* Tab Content */}
      <div className="mt-6">
        {renderTabContent()}
      </div>
    </div>
  );
};

export default Profile;
