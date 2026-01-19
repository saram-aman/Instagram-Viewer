import React, { useState, useRef } from 'react';
import { InstagramReel } from '../../types/instagram';
import { LazyLoadImage } from 'react-lazy-load-image-component';
import 'react-lazy-load-image-component/src/effects/opacity.css';

interface ReelsProps {
  reels: InstagramReel[];
}

const Reels: React.FC<ReelsProps> = ({ reels }) => {
  const [hoveredReel, setHoveredReel] = useState<string | null>(null);
  const videoRefs = useRef<{ [key: string]: HTMLVideoElement | null }>({});

  if (!reels || reels.length === 0) return null;

  const handleMouseEnter = (reel: InstagramReel) => {
    setHoveredReel(reel.id);
    const video = videoRefs.current[reel.id];
    if (video) {
      video.currentTime = 0;
      video.play().catch(error => console.error('Error playing video:', error));
    }
  };

  const handleMouseLeave = (reel: InstagramReel) => {
    setHoveredReel(null);
    const video = videoRefs.current[reel.id];
    if (video) {
      video.pause();
      video.currentTime = 0;
    }
  };

  return (
    <div className="mb-12">
      <h2 className="text-xl font-semibold text-gray-800 mb-4 pb-2 border-b border-gray-200">
        Reels
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {reels.map((reel, index) => (
          <div 
            key={reel.id || index} 
            className="relative group cursor-pointer aspect-[9/16] rounded-lg overflow-hidden bg-black"
            onMouseEnter={() => handleMouseEnter(reel)}
            onMouseLeave={() => handleMouseLeave(reel)}
          >
            {hoveredReel === reel.id ? (
              <video
                ref={el => videoRefs.current[reel.id] = el}
                src={reel.video_url}
                loop
                muted
                className="w-full h-full object-cover"
                onClick={(e) => {
                  e.stopPropagation();
                  const video = videoRefs.current[reel.id];
                  if (video) {
                    if (video.paused) {
                      video.play().catch(error => console.error('Error playing video:', error));
                    } else {
                      video.pause();
                    }
                  }
                }}
              />
            ) : (
              <LazyLoadImage
                src={reel.thumbnail_src || reel.display_url}
                alt={`Reel ${index + 1}`}
                effect="opacity"
                className="w-full h-full object-cover"
                placeholderSrc="data:image/gif;base64,R0lGODlhAQABAIAAAP///wAAACH5BAEAAAAALAAAAAABAAEAAAICRAEAOw=="
              />
            )}
            
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-2">
              <div className="text-white w-full">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 21.593c-5.63-5.539-11-10.297-11-12.402 0-3.791 3.068-5.191 5.281-5.191 1.312 0 4.151.501 5.719 4.457 1.59-3.968 4.464-4.447 5.726-4.447 2.54 0 5.274 1.621 5.274 5.181 0 2.069-5.136 8.402-11 12.402z"></path>
                    </svg>
                    <span className="text-xs">{reel.edge_media_preview_like?.count?.toLocaleString() || '0'}</span>
                  </div>
                  <div className="flex items-center">
                    <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.656 17.008a9.993 9.993 0 10-3.59 3.615L22 22l-1.344-4.992zM12 20a7.99 7.99 0 01-2.382-.366 1 1 0 00-.923.277l-.086.081-1.006.98a1 1 0 01-1.414 0l-1.007-.98a1 1 0 00-.923-.277A8 8 0 114 12a1 1 0 10-2 0c0 5.523 4.477 10 10 10s10-4.477 10-10-4.477-10-10-10a1 1 0 100 2 8 8 0 018 8 1 1 0 102 0c0-5.523-4.477-10-10-10z"></path>
                    </svg>
                    <span className="text-xs">{reel.edge_media_to_comment?.count?.toLocaleString() || '0'}</span>
                  </div>
                </div>
                {reel.view_count && (
                  <div className="flex items-center mt-1">
                    <span className="text-xs">{reel.view_count.toLocaleString()} views</span>
                  </div>
                )}
              </div>
            </div>
            
            <div className="absolute top-2 right-2 bg-black bg-opacity-70 text-white p-1 rounded-full">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.04c-5.5 0-10 4.49-10 10.02 0 5 3.66 9.15 8.44 9.9v-7H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33v7a10 10 0 008.44-9.9c0-5.53-4.5-10.02-10-10.02z"></path>
              </svg>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Reels;