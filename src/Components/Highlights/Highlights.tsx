import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { InstagramHighlight } from '../../types/instagram';
import HighlightsModal from './HighlightsModal';

interface HighlightsProps {
  highlights: InstagramHighlight[];
  loading?: boolean;
}

const Highlights: React.FC<HighlightsProps> = ({ highlights, loading = false }) => {
  const [selectedHighlight, setSelectedHighlight] = useState<InstagramHighlight | null>(null);

  if (loading) {
    return (
      <div className="flex space-x-6 overflow-x-auto py-4 px-4 -mx-4">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="flex-shrink-0 flex flex-col items-center space-y-2">
            <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-yellow-400 to-pink-500 p-0.5">
              <div className="bg-white p-0.5 rounded-full h-full w-full flex items-center justify-center">
                <div className="w-full h-full rounded-full bg-gray-200 animate-pulse"></div>
              </div>
            </div>
            <div className="h-4 w-16 bg-gray-200 rounded animate-pulse"></div>
          </div>
        ))}
      </div>
    );
  }

  if (!highlights || highlights.length === 0) {
    return null;
  }

  return (
    <>
      <div className="flex space-x-6 overflow-x-auto py-4 px-4 -mx-4 scrollbar-hide">
        {highlights.map((highlight) => (
          <motion.div
            key={highlight.id}
            className="flex-shrink-0 flex flex-col items-center space-y-2 cursor-pointer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setSelectedHighlight(highlight)}
          >
            <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-500 p-0.5 shadow-md hover:shadow-lg transition-shadow">
              <div className="bg-white p-0.5 rounded-full h-full w-full flex items-center justify-center relative group">
                <img
                  src={highlight.cover_media?.thumbnail_src || '/default-highlight.jpg'}
                  alt={highlight.title || 'Highlight'}
                  className="w-full h-full rounded-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 rounded-full bg-black/0 group-hover:bg-black/10 transition-all" />
              </div>
            </div>
            <span className="text-xs text-gray-700 truncate w-20 text-center font-medium">
              {highlight.title || 'Highlight'}
            </span>
          </motion.div>
        ))}
      </div>

      {selectedHighlight && (
        <HighlightsModal
          highlight={selectedHighlight}
          onClose={() => setSelectedHighlight(null)}
        />
      )}
    </>
  );
};

export default Highlights;