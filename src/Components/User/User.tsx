import React from 'react';
import { InstagramProfile } from '../../types/instagram';

interface UserProps {
  profile: InstagramProfile;
}

const User: React.FC<UserProps> = ({ profile }) => {
  if (!profile) return null;

  return (
    <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
      <div className="flex flex-col md:flex-row items-center md:items-start">
        <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-4 border-pink-500 mb-4 md:mb-0 md:mr-8 flex-shrink-0">
          <img 
            src={profile.avatar_hd} 
            alt={profile.username} 
            className="w-full h-full object-cover"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.onerror = null;
              target.src = 'https://www.instagram.com/static/images/ico/favicon-192.png/68d99ba29cc8.png';
            }}
          />
        </div>
        
        <div className="flex-1 text-center md:text-left">
          <div className="flex flex-col md:flex-row md:items-center mb-4">
            <h2 className="text-2xl font-semibold text-gray-800">{profile.username}</h2>
            {profile.is_verified && (
              <span className="ml-2 text-blue-500" title="Verified">
                <svg className="w-5 h-5 inline" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M22.5 12.5c0-1.58-.875-2.95-2.148-3.6.154-.532.2-.85-.2-1.25-.4-.4-.72-.35-1.25-.2-1.45.7-3.45.5-4.55-.6-1.1-1.1-1.3-3.1-.6-4.55-.5-.15-.85-.2-1.25.2-.4.4-.35.72-.2 1.25-1.45.7-2.45 2.05-2.45 3.6s1 2.9 2.45 3.6c-.15.53-.2.85.2 1.25.4.4.72.35 1.25.2 1.1.5 2.45.5 3.55 0 1.1.5 2.45 0 3.55 0 .53.15.85.2 1.25-.2.4-.4.35-.72.2-1.25 1.45-.7 2.4-2.05 2.4-3.6z"></path>
                  <path d="M12 15.5c-1.93 0-3.5-1.57-3.5-3.5s1.57-3.5 3.5-3.5 3.5 1.57 3.5 3.5-1.57 3.5-3.5 3.5z"></path>
                </svg>
              </span>
            )}
          </div>
          
          <div className="flex justify-center md:justify-start space-x-8 mb-4">
            <div className="text-center">
              <span className="block font-semibold text-gray-800">{profile.media_count?.toLocaleString() || '0'}</span>
              <span className="text-gray-600 text-sm">Posts</span>
            </div>
            <div className="text-center">
              <span className="block font-semibold text-gray-800">{profile.follower_count?.toLocaleString() || '0'}</span>
              <span className="text-gray-600 text-sm">Followers</span>
            </div>
            <div className="text-center">
              <span className="block font-semibold text-gray-800">{profile.following_count?.toLocaleString() || '0'}</span>
              <span className="text-gray-600 text-sm">Following</span>
            </div>
          </div>
          
          <div className="text-center md:text-left">
            {profile.full_name && (
              <h3 className="font-semibold text-gray-800">{profile.full_name}</h3>
            )}
            {profile.biography && (
              <p className="text-gray-700 mt-1">{profile.biography}</p>
            )}
            {profile.website && (
              <a 
                href={profile.website.startsWith('http') ? profile.website : `https://${profile.website}`} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-blue-500 hover:underline block mt-1 break-all"
              >
                {profile.website}
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default User;