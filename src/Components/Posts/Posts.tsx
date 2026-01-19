import React from 'react';
import { InstagramPost } from '../../types/instagram';

interface PostsProps {
  posts: InstagramPost[];
}

const Posts: React.FC<PostsProps> = ({ posts }) => {
  if (!posts || posts.length === 0) {
    return (
      <div className="mb-12">
        <h2 className="text-xl font-semibold text-gray-800 mb-4 pb-2 border-b border-gray-200">
          Posts
        </h2>
        <p className="text-gray-500 text-center py-8">No posts found</p>
      </div>
    );
  }

  return (
    <div className="mb-12">
      <h2 className="text-xl font-semibold text-gray-800 mb-4 pb-2 border-b border-gray-200">
        Posts
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {posts.map((post, index) => (
          <a
            key={post.id || index}
            href={`https://www.instagram.com/p/${post.shortcode}`}
            target="_blank"
            rel="noopener noreferrer"
            className="block relative group aspect-square overflow-hidden rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300"
          >
            {post.display_url ? (
              <img 
                src={post.display_url} 
                alt={`Post by ${post.owner?.username || 'user'}`}
                className="w-full h-full object-cover"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.onerror = null;
                  target.src = 'https://via.placeholder.com/300x300?text=Image+Not+Available';
                }}
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gray-100">
                <span className="text-gray-400">
                  {post.is_video ? '🎥 Video' : '📷 Photo'}
                </span>
              </div>
            )}
            {post.is_video && (
              <div className="absolute top-2 right-2 bg-black bg-opacity-50 text-white text-xs px-2 py-1 rounded-full flex items-center">
                <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
                Reel
              </div>
            )}
            <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
              <div className="text-white opacity-0 group-hover:opacity-100 flex items-center space-x-4">
                <div className="flex items-center">
                  <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                  <span>{post.edge_media_preview_like?.count.toLocaleString() || '0'}</span>
                </div>
                <div className="flex items-center">
                  <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                  <span>{post.edge_media_to_comment?.count.toLocaleString() || '0'}</span>
                </div>
              </div>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
};

export default Posts;