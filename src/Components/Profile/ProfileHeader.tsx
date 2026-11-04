import React from 'react';
import { motion } from 'framer-motion';
import { InstagramProfile } from '../../types/instagram';
import { formatNumber } from '../../utils/formatters';

interface ProfileHeaderProps {
  profile: InstagramProfile;
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const TABS = [
  {
    id: 'posts',
    label: 'Posts',
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
      </svg>
    ),
  },
  {
    id: 'reels',
    label: 'Reels',
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z" />
      </svg>
    ),
  },
  {
    id: 'tagged',
    label: 'Tagged',
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A2 2 0 013 12V7a4 4 0 014-4z" />
      </svg>
    ),
  },
  {
    id: 'saved',
    label: 'Saved',
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
      </svg>
    ),
  },
];

const ProfileHeader: React.FC<ProfileHeaderProps> = ({ profile, activeTab, onTabChange }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="glass-card p-6"
    >
      {/* Profile top section */}
      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 mb-6">
        {/* Avatar */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 15 }}
          className="flex-shrink-0"
        >
          <div className="relative">
            <div className="avatar-ring" style={{ padding: 3 }}>
              <div className="avatar-ring-inner" style={{ padding: 2 }}>
                <img
                  src={profile.avatar_hd || profile.profile_pic_url}
                  alt={profile.username}
                  className="w-28 h-28 sm:w-32 sm:h-32 rounded-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${profile.username}&background=8b5cf6&color=fff&size=128`;
                  }}
                />
              </div>
            </div>
            {profile.is_verified && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.4, type: 'spring' }}
                className="absolute -bottom-1 -right-1 badge-verified"
                style={{ width: 26, height: 26 }}
              >
                <svg className="w-3.5 h-3.5 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" />
                </svg>
              </motion.div>
            )}
          </div>
        </motion.div>

        {/* Profile info */}
        <div className="flex-1 w-full text-center sm:text-left">
          {/* Username row */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-4">
            <motion.h1
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 }}
              className="text-2xl font-black"
              style={{ color: 'var(--text-primary)' }}
            >
              {profile.username}
            </motion.h1>
            <motion.div
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="flex gap-2 justify-center sm:justify-start"
            >
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="btn-primary text-sm"
                style={{ padding: '7px 20px' }}
              >
                Follow
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="btn-secondary text-sm"
                style={{ padding: '7px 14px' }}
              >
                Message
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="btn-icon"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z" />
                </svg>
              </motion.button>
            </motion.div>
          </div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="flex gap-6 mb-4 justify-center sm:justify-start"
          >
            {[
              { label: 'posts', value: profile.media_count },
              { label: 'followers', value: profile.follower_count },
              { label: 'following', value: profile.following_count },
            ].map((stat) => (
              <div key={stat.label} className="text-center sm:text-left">
                <span className="font-black text-lg block" style={{ color: 'var(--text-primary)' }}>
                  {formatNumber(stat.value)}
                </span>
                <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>{stat.label}</span>
              </div>
            ))}
          </motion.div>

          {/* Bio */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            {profile.full_name && (
              <p className="font-semibold text-sm mb-1" style={{ color: 'var(--text-primary)' }}>{profile.full_name}</p>
            )}
            {profile.biography && (
              <p className="text-sm leading-relaxed whitespace-pre-line" style={{ color: 'var(--text-secondary)' }}>
                {profile.biography}
              </p>
            )}
            {profile.website && (
              <a
                href={profile.website.startsWith('http') ? profile.website : `https://${profile.website}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium inline-flex items-center gap-1 mt-1 hover:underline"
                style={{ color: '#a78bfa' }}
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                </svg>
                {profile.website}
              </a>
            )}
          </motion.div>
        </div>
      </div>

      {/* Tabs */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="border-t pt-4"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        <nav className="flex gap-1 overflow-x-auto scrollbar-hide">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all duration-200 ${
                activeTab === tab.id
                  ? 'text-purple-300'
                  : 'hover:text-white'
              }`}
              style={
                activeTab === tab.id
                  ? { background: 'rgba(139,92,246,0.15)', border: '1px solid rgba(139,92,246,0.3)', color: '#c084fc' }
                  : { color: 'var(--text-secondary)', border: '1px solid transparent' }
              }
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </nav>
      </motion.div>
    </motion.div>
  );
};

export default ProfileHeader;
