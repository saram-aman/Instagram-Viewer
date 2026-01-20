import React, { useState } from 'react';
import Headers from './Components/Headers/Headers';
import { InstagramProfile, InstagramPost } from './types/instagram';
import instagramService from './Services/instagram.service';

function App() {
    const [username, setUsername] = useState<string>('');
    const [profile, setProfile] = useState<InstagramProfile | null>(null);
    const [posts, setPosts] = useState<InstagramPost[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const fetchProfile = async (username: string) => {
        if (!username.trim()) return;

        setLoading(true);
        setError(null);

        try {
            // Fetch profile data
            const { profile: profileData, posts: postsData } = await instagramService.searchProfile(username);
            console.log("API Response:", { profile: profileData, posts: postsData });
            
            // Update profile data with all required properties
            setProfile({
                id: profileData.id || '', // Add default empty string for id
                username: profileData.username,
                name: profileData.name,
                avatar: profileData.avatar,
                avatar_hd: profileData.avatar_hd || profileData.avatar, // Fallback to avatar if avatar_hd is not available
                followers: profileData.followers,
                following: profileData.following,
                posts: profileData.posts,
                is_business: profileData.is_business || false,
                is_private: profileData.is_private,
                is_verified: profileData.is_verified || false,
                website: profileData.website,
                biography: profileData.biography,
                external_url: profileData.external_url,
                media_count: profileData.media_count || 0,
                follower_count: profileData.follower_count || 0,
                following_count: profileData.following_count || 0,
                full_name: profileData.full_name || profileData.username, // Fallback to username if full_name is not available
                profile_pic_url: profileData.avatar // Add profile_pic_url which is required by InstagramProfile
            });

            // Update posts
            setPosts(postsData.map(post => ({
                id: post.id,
                shortcode: post.permalink.split('/').filter(Boolean).pop() || '',
                display_url: post.permalink, // Using permalink as fallback for display_url
                is_video: post.is_video,
                video_url: post.permalink,
                video_view_count: 0, // Not provided in the response
                edge_media_preview_like: {
                    count: 0 // Not provided in the response
                },
                edge_media_to_comment: {
                    count: 0 // Not provided in the response
                },
                edge_media_to_caption: {
                    edges: []
                },
                taken_at_timestamp: 0, // Not provided in the response
                owner: {
                    id: '', // Not provided in the response
                    username: profileData.username,
                    profile_pic_url: profileData.avatar_hd || profileData.avatar
                }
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
        <div className="min-h-screen bg-gray-50">
            <Headers
                username={username}
                setUsername={setUsername}
                onSearch={handleSearch}
            />
            <main className="container mx-auto px-4 py-8">
                {error && (
                    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4" role="alert">
                        <span className="block sm:inline">{error}</span>
                    </div>
                )}
                {loading ? (
                    <div className="flex justify-center items-center h-64">
                        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
                    </div>
                ) : profile ? (
                    <div className="max-w-4xl mx-auto">
                        {/* Profile Header */}
                        <div className="bg-white rounded-lg shadow p-6 mb-8">
                            <div className="flex flex-col md:flex-row items-center">
                                <img 
                                    src={profile.avatar_hd || profile.avatar} 
                                    alt={profile.username} 
                                    className="w-24 h-24 md:w-32 md:h-32 rounded-full object-cover border-2 border-gray-200 mb-4 md:mb-0 md:mr-8"
                                />
                                <div className="text-center md:text-left">
                                    <h1 className="text-2xl font-bold">{profile.name}</h1>
                                    <p className="text-gray-600 mb-4">@{profile.username}</p>
                                    <div className="flex justify-center md:justify-start space-x-6 mb-4">
                                        <div className="text-center">
                                            <p className="font-semibold">{profile.posts}</p>
                                            <p className="text-sm text-gray-500">Posts</p>
                                        </div>
                                        <div className="text-center">
                                            <p className="font-semibold">{profile.followers}</p>
                                            <p className="text-sm text-gray-500">Followers</p>
                                        </div>
                                        <div className="text-center">
                                            <p className="font-semibold">{profile.following}</p>
                                            <p className="text-sm text-gray-500">Following</p>
                                        </div>
                                    </div>
                                    {profile.is_business && (
                                        <span className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                                            Business Account
                                        </span>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Posts Grid */}
                        <div className="mb-8">
                            <h2 className="text-xl font-semibold mb-4">Posts</h2>
                            {posts.length > 0 ? (
                                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                    {posts.map((post) => (
                                        <div key={post.id} className="aspect-square relative group">
                                            {post.is_video && (
                                                <div className="absolute top-2 right-2 z-10">
                                                    <span className="bg-black bg-opacity-50 text-white text-xs px-2 py-1 rounded-full flex items-center">
                                                        <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 24 24">
                                                            <path d="M8 5v14l11-7z" />
                                                        </svg>
                                                        Reel
                                                    </span>
                                                </div>
                                            )}
                                            <a 
                                                href={`https://www.instagram.com/p/${post.shortcode}`} 
                                                target="_blank" 
                                                rel="noopener noreferrer"
                                                className="block w-full h-full bg-gray-200 rounded-md overflow-hidden group-hover:opacity-90 transition-opacity"
                                            >
                                                {/* Placeholder for post image */}
                                                <div className="w-full h-full flex items-center justify-center bg-gray-100">
                                                    <span className="text-gray-400">
                                                        {post.is_video ? '🎥 Video' : '📷 Photo'}
                                                    </span>
                                                </div>
                                            </a>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-gray-500 text-center py-8">No posts found</p>
                            )}
                        </div>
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