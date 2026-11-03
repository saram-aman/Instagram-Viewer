import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MagnifyingGlassIcon, XMarkIcon } from '@heroicons/react/24/outline';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

import Headers from './Components/Headers/Headers';
import Profile from './Components/Profile/Profile';
import Status from './Components/Status/Status';
import Story from './Components/Story/Story';
import { InstagramProfile, InstagramPost, InstagramStory } from './types/instagram';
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
    const [stories, setStories] = useState<InstagramStory[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [searchFocused, setSearchFocused] = useState<boolean>(false);
    const [activeTab, setActiveTab] = useState<string>('posts');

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
                    page_info: {
                        has_next_page: false,
                        end_cursor: null
                    },
                    edges: postsData.map(post => ({
                        node: {
                            ...post,
                            edge_media_preview_like: {
                                count: 0
                            },
                            edge_media_to_comment: {
                                count: 0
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
                display_url: post.permalink,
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
                permalink: post.permalink
            })));

            // Mock stories for demo (in real app, fetch from API)
            setStories([
                {
                    id: 'story-1',
                    display_url: profileData.avatar_hd || profileData.avatar,
                    owner: {
                        id: profileData.id,
                        username: profileData.username,
                        profile_pic_url: profileData.avatar_hd || profileData.avatar
                    },
                    taken_at_timestamp: Date.now() / 1000
                }
            ]);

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
        <div className="min-h-screen bg-gradient-to-br from-purple-900 via-indigo-900 to-pink-800 animate-gradient">
            <div className="absolute inset-0 bg-black/20"></div>
            <Headers
                username={username}
                setUsername={setUsername}
                onSearch={handleSearch}
                onFocusChange={setSearchFocused}
            />
            <main className="container mx-auto px-4 py-8 max-w-6xl relative z-10">
                <AnimatePresence>
                    {error && (
                        <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.3 }}
                            className="bg-red-500/90 backdrop-blur-sm border-l-4 border-red-300 text-white p-4 mb-6 rounded-2xl shadow-xl"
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
                        <div className="bg-white/10 backdrop-blur-lg rounded-3xl shadow-2xl p-6 border border-white/20">
                            <div className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-6">
                                <Skeleton circle width={150} height={150} baseColor="#ffffff" highlightColor="#f0f0f0" />
                                <div className="w-full space-y-3">
                                    <Skeleton width={200} height={28} baseColor="#ffffff" highlightColor="#f0f0f0" />
                                    <Skeleton width={150} height={24} baseColor="#ffffff" highlightColor="#f0f0f0" />
                                    <Skeleton width={300} height={20} count={3} baseColor="#ffffff" highlightColor="#f0f0f0" />
                                </div>
                            </div>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            {[...Array(6)].map((_, i) => (
                                <Skeleton key={i} height={300} className="rounded-2xl" baseColor="#ffffff" highlightColor="#f0f0f0" />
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
                            <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                                className="w-24 h-24 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-2xl animate-float"
                            >
                                <MagnifyingGlassIcon className="h-12 w-12 text-white" />
                            </motion.div>
                            <h2 className="text-4xl font-bold text-white mb-4 animate-gradient-text bg-gradient-to-r from-pink-300 via-purple-300 to-indigo-300 bg-clip-text text-transparent">
                                Instagram Viewer
                            </h2>
                            <p className="text-gray-300 mb-8 text-lg">Explore profiles, stories, highlights, and posts with a modern experience</p>
                            <div className="relative max-w-md mx-auto">
                                <input
                                    type="text"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    onKeyDown={(e) => e.key === 'Enter' && handleSearch(e)}
                                    onFocus={() => setSearchFocused(true)}
                                    className="w-full px-6 py-4 pr-14 rounded-2xl bg-white/10 backdrop-blur-lg border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent shadow-xl"
                                    placeholder="Enter Instagram username..."
                                />
                                <button
                                    onClick={handleSearch}
                                    disabled={!username.trim()}
                                    className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-gradient-to-r from-pink-500 to-purple-600 text-white p-2.5 rounded-xl hover:opacity-90 disabled:opacity-50 transition-all hover:scale-105 shadow-lg"
                                >
                                    <MagnifyingGlassIcon className="h-5 w-5" />
                                </button>
                            </div>
                        </div>
                    </motion.div>
                ) : profile ? (
                    <div className="max-w-5xl mx-auto space-y-6">
                        <motion.div
                            variants={containerVariants}
                            initial="hidden"
                            animate="visible"
                        >
                            {/* Stories */}
                            {stories.length > 0 && (
                                <motion.div variants={itemVariants}>
                                    <Story stories={stories} />
                                </motion.div>
                            )}

                            {/* Status Component */}
                            <motion.div variants={itemVariants}>
                                <Status profile={profile} />
                            </motion.div>

                            {/* Profile Component */}
                            <motion.div variants={itemVariants}>
                                <Profile
                                    profile={profile}
                                    loading={loading}
                                    posts={posts}
                                    onTabChange={setActiveTab}
                                    activeTab={activeTab}
                                />
                            </motion.div>
                        </motion.div>
                    </div>
                ) : (
                    <div className="text-center py-12">
                        <h2 className="text-2xl font-semibold text-white">Search for an Instagram profile</h2>
                        <p className="text-gray-300 mt-2">Enter a username above to get started</p>
                    </div>
                )}
            </main>
        </div>
    );
}

export default App;