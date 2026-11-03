import React from 'react';
import { motion } from 'framer-motion';
import { InstagramProfile } from '../../types/instagram';

interface StatusProps {
  profile: InstagramProfile | null;
}

const Status: React.FC<StatusProps> = ({ profile }) => {
  if (!profile) return null;

  const statusVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: {
        type: 'spring' as const,
        stiffness: 300,
        damping: 20
      }
    }
  };

  const getStatusColor = () => {
    if (profile.is_verified) return 'from-blue-500 to-cyan-500';
    if (profile.is_business) return 'from-purple-500 to-pink-500';
    if (profile.is_private) return 'from-gray-500 to-gray-600';
    return 'from-green-500 to-emerald-500';
  };

  const getStatusText = () => {
    if (profile.is_verified) return 'Verified';
    if (profile.is_business) return 'Business';
    if (profile.is_private) return 'Private';
    return 'Public';
  };

  return (
    <motion.div
      variants={statusVariants}
      initial="hidden"
      animate="visible"
      className="bg-white/10 backdrop-blur-lg border border-white/20 shadow-2xl rounded-3xl p-6 mb-6"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-white">Account Status</h3>
        <motion.div
          whileHover={{ scale: 1.05 }}
          className={`px-4 py-2 rounded-full bg-gradient-to-r ${getStatusColor()} text-white text-sm font-medium shadow-md`}
        >
          {getStatusText()}
        </motion.div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <motion.div
          whileHover={{ y: -5 }}
          className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center border border-white/10"
        >
          <div className="text-2xl font-bold text-white mb-1">
            {profile.follower_count.toLocaleString()}
          </div>
          <div className="text-sm text-gray-300">Followers</div>
        </motion.div>

        <motion.div
          whileHover={{ y: -5 }}
          className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center border border-white/10"
        >
          <div className="text-2xl font-bold text-white mb-1">
            {profile.following_count.toLocaleString()}
          </div>
          <div className="text-sm text-gray-300">Following</div>
        </motion.div>

        <motion.div
          whileHover={{ y: -5 }}
          className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center border border-white/10"
        >
          <div className="text-2xl font-bold text-white mb-1">
            {profile.media_count.toLocaleString()}
          </div>
          <div className="text-sm text-gray-300">Posts</div>
        </motion.div>

        <motion.div
          whileHover={{ y: -5 }}
          className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center border border-white/10"
        >
          <div className="text-2xl font-bold text-white mb-1">
            {profile.is_verified ? '✓' : '○'}
          </div>
          <div className="text-sm text-gray-300">Verified</div>
        </motion.div>
      </div>

      <div className="mt-4 pt-4 border-t border-white/10">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-400">Account Type</span>
          <span className={`font-medium ${profile.is_business ? 'text-purple-300' : 'text-gray-300'}`}>
            {profile.is_business ? 'Business Account' : 'Personal Account'}
          </span>
        </div>
        <div className="flex items-center justify-between text-sm mt-2">
          <span className="text-gray-500">Privacy</span>
          <span className={`font-medium ${profile.is_private ? 'text-gray-600' : 'text-green-600'}`}>
            {profile.is_private ? 'Private' : 'Public'}
          </span>
        </div>
        {profile.external_url && (
          <div className="flex items-center justify-between text-sm mt-2">
            <span className="text-gray-500">Website</span>
            <a
              href={profile.external_url.startsWith('http') ? profile.external_url : `https://${profile.external_url}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500 hover:underline truncate max-w-[200px]"
            >
              {profile.external_url}
            </a>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default Status;
