import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { InstagramPost } from '../../types/instagram';
import { formatNumber } from '../../utils/formatters';
import PostModal from './PostModal';

interface PostGridProps {
  posts: InstagramPost[];
  loading?: boolean;
  onPostClick?: (post: InstagramPost) => void;
}

const PostGrid: React.FC<PostGridProps> = ({ posts, loading = false, onPostClick }) => {
  const [selectedPost, setSelectedPost] = useState<InstagramPost | null>(null);

  const handlePostClick = (post: InstagramPost) => {
    setSelectedPost(post);
    onPostClick?.(post);
  };

  if (loading) {
    return (
      <div className="grid grid-cols-3 gap-1 md:gap-6">
        {[...Array(9)].map((_, i) => (
          <div key={i} className="aspect-square bg-gray-200 animate-pulse rounded-md"></div>
        ))}
      </div>
    );
  }

  if (posts.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <div className="w-16 h-16 rounded-full border-2 border-white/30 flex items-center justify-center mb-4">
          <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        </div>
        <h3 className="text-2xl font-semibold text-white">No Posts Yet</h3>
        <p className="text-gray-400 mt-2">When you share photos, they&apos;ll appear here.</p>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-3 gap-1 md:gap-6">
        {posts.map((post, index) => (
          <motion.div
            key={post.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="relative group aspect-square cursor-pointer"
            onClick={() => handlePostClick(post)}
          >
            <img
              src={post.display_url}
              alt={post.edge_media_to_caption?.edges[0]?.node.text || 'Instagram post'}
              className="w-full h-full object-cover rounded-2xl transition-transform duration-300 group-hover:scale-105 shadow-lg"
            />
            
            {/* Hover overlay */}
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200 rounded-2xl">
              <div className="flex items-center text-white font-semibold space-x-4">
                <span className="flex items-center">
                  <svg className="w-6 h-6 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                  {post.edge_media_preview_like?.count ? formatNumber(post.edge_media_preview_like.count) : '0'}
                </span>
                <span className="flex items-center">
                  <svg className="w-6 h-6 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                  {post.edge_media_to_comment?.count ? formatNumber(post.edge_media_to_comment.count) : '0'}
                </span>
              </div>
            </div>
            
            {/* Video indicator */}
            {post.is_video && (
              <div className="absolute top-2 right-2 text-white bg-black/60 backdrop-blur-sm rounded-full p-1">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M6.3 2.841A1.5 1.5 0 004 4.11v11.78a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                </svg>
              </div>
            )}
          </motion.div>
        ))}
      </div>

      {selectedPost && (
        <PostModal
          post={selectedPost}
          onClose={() => setSelectedPost(null)}
        />
      )}
    </>
  );
};

export default PostGrid;
