import React from 'react';
import { InstagramProfile } from '../../types/instagram';
import { formatNumber } from '../../utils/formatters';

interface ProfileHeaderProps {
  profile: InstagramProfile;
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const ProfileHeader: React.FC<ProfileHeaderProps> = ({ profile, activeTab, onTabChange }) => {
  return (
    <div className="bg-white shadow-sm rounded-lg p-6 mb-6">
      <div className="flex flex-col md:flex-row items-center md:items-start space-y-6 md:space-y-0 md:space-x-12">
        {/* Profile Picture */}
        <div className="flex-shrink-0">
          <div className="relative">
            <img
              src={profile.avatar_hd || profile.profile_pic_url}
              alt={profile.username}
              className="w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-white shadow-lg"
            />
            {profile.is_verified && (
              <div className="absolute -bottom-2 -right-2 bg-blue-500 rounded-full p-1">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M22.5 12.5c0-1.58-.875-2.95-2.148-3.6.154-.532.1-1.2-.252-1.767-.454-.59-1.166-.95-1.85-.902-.896.1-1.753.304-2.614.542-.953-.95-2.23-1.52-3.635-1.52-1.52 0-2.903.57-3.97 1.5-1.064.923-1.706 2.2-1.706 3.588 0 .12.01.24.02.36-1.5.45-2.5 1.78-2.5 3.3 0 1.94 1.57 3.5 3.5 3.5H19c2.76 0 5-2.24 5-5 0-2.1-1.34-3.9-3.2-4.6z" />
                </svg>
              </div>
            )}
          </div>
        </div>

        {/* Profile Info */}
        <div className="flex-1 w-full">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
            <h1 className="text-2xl font-bold text-gray-900">{profile.username}</h1>
            <div className="flex space-x-4 mt-4 md:mt-0">
              <button className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors">
                Follow
              </button>
              <button className="p-2 text-gray-700 hover:bg-gray-100 rounded-full">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z" />
                </svg>
              </button>
            </div>
          </div>

          {/* Stats */}
          <div className="flex space-x-8 mb-6">
            <div className="text-center">
              <div className="font-semibold text-gray-900">{formatNumber(profile.media_count)}</div>
              <div className="text-gray-500 text-sm">Posts</div>
            </div>
            <div className="text-center">
              <div className="font-semibold text-gray-900">{formatNumber(profile.follower_count)}</div>
              <div className="text-gray-500 text-sm">Followers</div>
            </div>
            <div className="text-center">
              <div className="font-semibold text-gray-900">{formatNumber(profile.following_count)}</div>
              <div className="text-gray-500 text-sm">Following</div>
            </div>
          </div>

          {/* Bio */}
          <div className="mb-4">
            <h2 className="font-semibold text-gray-900">{profile.full_name}</h2>
            {profile.biography && <p className="text-gray-800">{profile.biography}</p>}
            {profile.website && (
              <a 
                href={profile.website.startsWith('http') ? profile.website : `https://${profile.website}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-500 hover:underline"
              >
                {profile.website}
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-t border-gray-200 mt-6 pt-4">
        <nav className="flex space-x-8">
          <button
            onClick={() => onTabChange('posts')}
            className={`py-2 px-4 border-b-2 font-medium text-sm ${activeTab === 'posts' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
          >
            <div className="flex items-center space-x-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
              </svg>
              <span>POSTS</span>
            </div>
          </button>
          
          <button
            onClick={() => onTabChange('reels')}
            className={`py-2 px-4 border-b-2 font-medium text-sm ${activeTab === 'reels' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
          >
            <div className="flex items-center space-x-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z" />
              </svg>
              <span>REELS</span>
            </div>
          </button>
          
          <button
            onClick={() => onTabChange('saved')}
            className={`py-2 px-4 border-b-2 font-medium text-sm ${activeTab === 'saved' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
          >
            <div className="flex items-center space-x-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
              </svg>
              <span>SAVED</span>
            </div>
          </button>
          
          <button
            onClick={() => onTabChange('tagged')}
            className={`py-2 px-4 border-b-2 font-medium text-sm ${activeTab === 'tagged' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
          >
            <div className="flex items-center space-x-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A2 2 0 013 12V7a4 4 0 014-4z" />
              </svg>
              <span>TAGGED</span>
            </div>
          </button>
        </nav>
      </div>
    </div>
  );
};

export default ProfileHeader;
