import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MagnifyingGlassIcon, XMarkIcon } from '@heroicons/react/24/outline';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

import Headers from './Components/Headers/Headers';
import { InstagramProfile, InstagramPost } from './types/instagram';
import instagramService from './Services/instagram.service';

// Animation variants for Framer Motion
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.4
    }
  }
};

function App() {
    const [username, setUsername] = useState<string>('');
    const [profile, setProfile] = useState<InstagramProfile | null>(null);
    const [posts, setPosts] = useState<InstagramPost[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [searchFocused, setSearchFocused] = useState<boolean>(false);

    const fetchProfile = async (username: string) => {
        if (!username.trim()) return;

        setLoading(true);
        setError(null);

        try {
            // Fetch profile data
            const { profile: profileData, posts: postsData } = await instagramService.searchProfile(username);
            console.log("API Response:", { profile: profileData, posts: postsData });
            
            // Update profile data with all required properties
            const profile: InstagramProfile = {
                id: profileData.id || '',
                username: profileData.username,
                name: profileData.full_name || profileData.username,
                full_name: profileData.full_name || profileData.username,
                avatar: profileData.avatar || '',
                avatar_hd: profileData.avatar_hd || profileData.avatar || '',
                followers: profileData.follower_count || 0,
                following: profileData.following_count || 0,
                posts: profileData.posts || 0,
                is_business: false, // Default value, update if available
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
                    page_info: {
                        has_next_page: false,
                        end_cursor: null
                    },
                    edges: postsData.map(post => ({
                        node: {
                            ...post,
                            edge_media_preview_like: {
                                count: 0 // Default value, update if available
                            },
                            edge_media_to_comment: {
                                count: 0 // Default value, update if available
                            },
                            is_video: post.is_video || false,
                            video_url: post.video_url || ''
                        }
                    }))
                }
            };
            
            setProfile(profile);

            // Update posts
            setPosts(postsData.map(post => ({
                id: post.id,
                shortcode: post.permalink.split('/').filter(Boolean).pop() || '',
                display_url: post.permalink, // Using permalink as fallback for display_url
                is_video: post.is_video,
                video_url: post.permalink,
                video_view_count: 0,
                edge_media_preview_like: {
                    count: 0
                },
                edge_media_to_comment: {
                    count: 0
                },
                edge_media_to_caption: {
                    edges: []
                },
                taken_at_timestamp: 0,
                owner: {
                    id: post.owner?.id || '',
                    username: profileData.username,
                    profile_pic_url: profileData.avatar_hd || profileData.avatar
                },
                permalink: post.permalink // Add this line to include the required permalink
            })));

        } catch (err) {
            console.error('Error fetching data:', err);
            setError('Failed to fetch profile data. Please check the username and try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (username) {
            fetchProfile(username);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
            <Headers
                username={username}
                setUsername={setUsername}
                onSearch={handleSearch}
                onFocusChange={setSearchFocused}
            />
            <main className="container mx-auto px-4 py-8 max-w-6xl">
                <AnimatePresence>
                    {error && (
                        <motion.div 
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.3 }}
                            className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-6 rounded-lg shadow-sm"
                            role="alert"
                        >
                            <div className="flex items-center">
                                <XMarkIcon className="h-5 w-5 mr-2" />
                                <span>{error}</span>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {loading ? (
                    <div className="space-y-8">
                        {/* Profile Skeleton */}
                        <div className="bg-white rounded-2xl shadow-sm p-6">
                            <div className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-6">
                                <Skeleton circle width={150} height={150} />
                                <div className="w-full space-y-3">
                                    <Skeleton width={200} height={28} />
                                    <Skeleton width={150} height={24} />
                                    <Skeleton width={300} height={20} count={3} />
                                </div>
                            </div>
                        </div>
                        
                        {/* Posts Grid Skeleton */}
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            {[...Array(6)].map((_, i) => (
                                <Skeleton key={i} height={300} className="rounded-xl" />
                            ))}
                        </div>
                    </div>
                ) : !searchFocused && !username ? (
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center py-16 px-4"
                    >
                        <div className="max-w-md mx-auto">
                            <div className="w-20 h-20 bg-gradient-to-r from-indigo-400 to-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                                <MagnifyingGlassIcon className="h-10 w-10 text-white" />
                            </div>
                            <h2 className="text-2xl font-bold text-gray-800 mb-2">Search for an Instagram profile</h2>
                            <p className="text-gray-500 mb-8">Enter a username to view profile details and posts</p>
                            <div className="relative max-w-md mx-auto">
                                <input
                                    type="text"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    onKeyDown={(e) => e.key === 'Enter' && handleSearch(e)}
                                    onFocus={() => setSearchFocused(true)}
                                    className="w-full px-6 py-4 pr-12 rounded-full border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent shadow-sm"
                                    placeholder="Search by username..."
                                />
                                <button
                                    onClick={handleSearch}
                                    disabled={!username.trim()}
                                    className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-gradient-to-r from-purple-500 to-indigo-600 text-white p-2 rounded-full hover:opacity-90 disabled:opacity-50 transition-opacity"
                                >
                                    <MagnifyingGlassIcon className="h-5 w-5" />
                                </button>
                            </div>
                        </div>
                    </motion.div>
                ) : profile ? (
                    <div className="max-w-4xl mx-auto">
                        <motion.div 
                            variants={containerVariants}
                            initial="hidden"
                            animate="visible"
                            className="space-y-8"
                        >
                            {/* Profile Card */}
                            <motion.div 
                                variants={itemVariants}
                                className="bg-white rounded-2xl shadow-sm overflow-hidden"
                            >
                                <div className="relative">
                                    <div className="h-32 bg-gradient-to-r from-purple-400 via-pink-500 to-red-500"></div>
                                    <div className="px-6 pb-6 -mt-16">
                                        <div className="flex flex-col md:flex-row items-center md:items-end space-y-4 md:space-y-0 md:space-x-6">
                                            <motion.div 
                                                whileHover={{ scale: 1.05 }}
                                                className="relative group"
                                            >
                                                <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm"></div>
                                                <img 
                                                    src={profile.avatar_hd || profile.avatar} 
                                                    alt={profile.username} 
                                                    className="relative w-32 h-32 rounded-full border-4 border-white shadow-lg object-cover z-10"
                                                />
                                            </motion.div>
                                            <div className="flex-1 text-center md:text-left">
                                                <div className="flex flex-col sm:flex-row sm:items-center justify-center md:justify-start space-y-2 sm:space-y-0 sm:space-x-4">
                                                    <h1 className="text-2xl md:text-3xl font-bold text-gray-800 flex items-center justify-center md:justify-start">
                                                        {profile.username}
                                                        {profile.is_verified && (
                                                            <svg className="w-5 h-5 ml-2 text-blue-500" fill="currentColor" viewBox="0 0 24 24">
                                                                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                                                            </svg>
                                                        )}
                                                    </h1>
                                                    <div className="flex space-x-3 justify-center md:justify-start">
                                                        <button className="px-4 py-1.5 bg-gradient-to-r from-purple-500 to-indigo-600 text-white text-sm font-medium rounded-full hover:opacity-90 transition-opacity shadow-sm">
                                                            Follow
                                                        </button>
                                                        <button className="p-1.5 bg-gray-100 rounded-full text-gray-600 hover:bg-gray-200 transition-colors">
                                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z" />
                                                            </svg>
                                                        </button>
                                                    </div>
                                                </div>
                                                
                                                <div className="flex justify-center md:justify-start space-x-6 mt-4">
                                                    <div className="text-center">
                                                        <div className="font-bold text-gray-900">{profile.followers.toLocaleString()}</div>
                                                        <div className="text-sm text-gray-500">Followers</div>
                                                    </div>
                                                    <div className="text-center">
                                                        <div className="font-bold text-gray-900">{profile.following.toLocaleString()}</div>
                                                        <div className="text-sm text-gray-500">Following</div>
                                                    </div>
                                                    <div className="text-center">
                                                        <div className="font-bold text-gray-900">{profile.media_count.toLocaleString()}</div>
                                                        <div className="text-sm text-gray-500">Posts</div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        
                                        <div className="mt-6">
                                            <h2 className="font-semibold text-gray-900">{profile.full_name}</h2>
                                            {profile.biography && (
                                                <p className="text-gray-600 mt-1">{profile.biography}</p>
                                            )}
                                            {profile.website && (
                                                <a 
                                                    href={profile.website.startsWith('http') ? profile.website : `https://${profile.website}`} 
                                                    target="_blank" 
                                                    rel="noopener noreferrer"
                                                    className="text-blue-500 hover:underline text-sm mt-2 inline-block"
                                                >
                                                    {profile.website}
                                                </a>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </motion.div>

                            {/* Posts Grid */}
                            {posts.length > 0 && (
                                <motion.div variants={itemVariants}>
                                    <div className="flex items-center justify-between mb-4">
                                        <h2 className="text-xl font-semibold text-gray-800">Recent Posts</h2>
                                        <div className="flex space-x-2">
                                            <button className="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded-full hover:bg-gray-200 transition-colors">
                                                All
                                            </button>
                                            <button className="px-3 py-1 text-sm text-gray-500 hover:text-gray-700 transition-colors">
                                                Photos
                                            </button>
                                            <button className="px-3 py-1 text-sm text-gray-500 hover:text-gray-700 transition-colors">
                                                Videos
                                            </button>
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                                        {posts.map((post) => (
                                            <motion.div 
                                                key={post.id} 
                                                className="group relative rounded-xl overflow-hidden bg-white shadow-sm hover:shadow-md transition-shadow duration-300"
                                                whileHover={{ y: -5 }}
                                            >
                                                <div className="relative aspect-square">
                                                    {post.is_video ? (
                                                        <video 
                                                            src={post.video_url}
                                                            className="w-full h-full object-cover"
                                                            poster={post.display_url}
                                                        />
                                                    ) : (
                                                        <img 
                                                            src={post.display_url} 
                                                            alt={`Post by ${profile.username}`}
                                                            className="w-full h-full object-cover"
                                                        />
                                                    )}
                                                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                                                        <div className="flex space-x-6 text-white">
                                                            <div className="flex items-center">
                                                                <svg className="w-6 h-6 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                                                </svg>
                                                                <span className="font-medium">{post.edge_media_preview_like.count.toLocaleString()}</span>
                                                            </div>
                                                            <div className="flex items-center">
                                                                <svg className="w-6 h-6 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                                                                </svg>
                                                                <span className="font-medium">{post.edge_media_to_comment.count.toLocaleString()}</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </motion.div>
                                        ))}
                                    </div>
                                </motion.div>
                            )}
                        </motion.div>
                    </div>
                ) : (
                    <div className="text-center py-12">
                        <h2 className="text-2xl font-semibold text-gray-700">Search for an Instagram profile</h2>
                        <p className="text-gray-500 mt-2">Enter a username above to get started</p>
                    </div>
                )}
            </main>
        </div>
    );
}

export default App;