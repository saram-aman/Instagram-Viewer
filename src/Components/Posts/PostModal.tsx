import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { XMarkIcon, HeartIcon, ChatBubbleLeftIcon, BookmarkIcon, ShareIcon } from '@heroicons/react/24/outline';
import { HeartIcon as HeartSolidIcon, BookmarkIcon as BookmarkSolidIcon } from '@heroicons/react/24/solid';
import { InstagramPost } from '../../types/instagram';

interface PostModalProps {
  post: InstagramPost;
  onClose: () => void;
}

const PostModal: React.FC<PostModalProps> = ({ post, onClose }) => {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [likes, setLikes] = useState(post.edge_media_preview_like?.count || 0);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const handleLike = () => {
    setLiked(!liked);
    setLikes(liked ? likes - 1 : likes + 1);
  };

  const handleSave = () => {
    setSaved(!saved);
  };

  const caption = post.edge_media_to_caption?.edges[0]?.node.text || '';

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col md:flex-row shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Image/Video Section */}
          <div className="flex-1 bg-black flex items-center justify-center min-h-[300px] md:min-h-[500px]">
            {post.is_video && post.video_url ? (
              <video
                src={post.video_url}
                className="max-w-full max-h-full object-contain"
                controls
                autoPlay
              />
            ) : (
              <img
                src={post.display_url}
                alt="Post"
                className="max-w-full max-h-full object-contain"
              />
            )}
          </div>

          {/* Details Section */}
          <div className="w-full md:w-96 flex flex-col bg-white/10 backdrop-blur-lg">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-white/20">
              <div className="flex items-center gap-3">
                <img
                  src={post.owner?.profile_pic_url}
                  alt={post.owner?.username}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold text-white">{post.owner?.username}</p>
                  <p className="text-xs text-gray-400">
                    {new Date(post.taken_at_timestamp * 1000).toLocaleDateString()}
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-white/10 rounded-full transition-colors"
              >
                <XMarkIcon className="w-5 h-5 text-white" />
              </button>
            </div>

            {/* Caption */}
            <div className="flex-1 overflow-y-auto p-4">
              <p className="text-gray-200 whitespace-pre-wrap">
                <span className="font-semibold text-white">{post.owner?.username}</span> {caption}
              </p>
            </div>

            {/* Actions */}
            <div className="p-4 border-t border-white/20">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-4">
                  <button
                    onClick={handleLike}
                    className={`p-2 rounded-full transition-colors ${liked ? 'text-red-400' : 'text-gray-300 hover:bg-white/10'}`}
                  >
                    {liked ? (
                      <HeartSolidIcon className="w-6 h-6" />
                    ) : (
                      <HeartIcon className="w-6 h-6" />
                    )}
                  </button>
                  <button className="p-2 text-gray-300 hover:bg-white/10 rounded-full transition-colors">
                    <ChatBubbleLeftIcon className="w-6 h-6" />
                  </button>
                  <button className="p-2 text-gray-300 hover:bg-white/10 rounded-full transition-colors">
                    <ShareIcon className="w-6 h-6" />
                  </button>
                </div>
                <button
                  onClick={handleSave}
                  className={`p-2 rounded-full transition-colors ${saved ? 'text-yellow-400' : 'text-gray-300 hover:bg-white/10'}`}
                >
                  {saved ? (
                    <BookmarkSolidIcon className="w-6 h-6" />
                  ) : (
                    <BookmarkIcon className="w-6 h-6" />
                  )}
                </button>
              </div>

              {/* Stats */}
              <div className="space-y-2">
                <p className="font-semibold text-white">
                  {likes.toLocaleString()} likes
                </p>
                <p className="text-sm text-gray-400">
                  {post.edge_media_to_comment?.count || 0} comments
                </p>
              </div>

              {/* View on Instagram */}
              <a
                href={post.permalink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 block w-full text-center py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-medium hover:opacity-90 transition-opacity"
              >
                View on Instagram
              </a>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default PostModal;
