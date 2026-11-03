import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { InstagramStory } from '../../types/instagram';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import StoryModal from './StoryModal';

interface StoryProps {
  stories: InstagramStory[];
}

const Story: React.FC<StoryProps> = ({ stories }) => {
  const swiperRef = useRef<any>(null);
  const [selectedStoryIndex, setSelectedStoryIndex] = useState<number | null>(null);

  if (!stories || stories.length === 0) return null;

  return (
    <>
      <div className="mb-8">
        <h2 className="text-xl font-semibold text-gray-800 mb-4 pb-2 border-b border-gray-200">
          Stories
        </h2>
        <div className="relative">
          <Swiper
            modules={[Navigation, Pagination]}
            spaceBetween={16}
            slidesPerView={2.5}
            navigation
            pagination={{ clickable: true }}
            breakpoints={{
              480: {
                slidesPerView: 3.5,
              },
              640: {
                slidesPerView: 4.5,
              },
              768: {
                slidesPerView: 5.5,
              },
              1024: {
                slidesPerView: 6.5,
              },
            }}
            className="py-2 px-1"
            ref={swiperRef}
          >
            {stories.map((story, index) => (
              <SwiperSlide key={story.id || index}>
                <motion.div
                  className="flex flex-col items-center"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedStoryIndex(index)}
                >
                  <div className="relative group cursor-pointer">
                    <div className="w-20 h-20 md:w-24 md:h-24 rounded-full p-0.5 bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-500 animate-gradient">
                      <div className="bg-white p-0.5 rounded-full h-full w-full">
                        <div className="rounded-full overflow-hidden h-full w-full">
                          <img
                            src={story.owner?.profile_pic_url || 'https://www.instagram.com/static/images/ico/favicon-192.png/68d99ba29cc8.png'}
                            alt=""
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              const target = e.target as HTMLImageElement;
                              target.onerror = null;
                              target.src = 'https://www.instagram.com/static/images/ico/favicon-192.png/68d99ba29cc8.png';
                            }}
                          />
                        </div>
                      </div>
                    </div>
                    {story.video_duration && (
                      <div className="absolute bottom-0 right-0 bg-black bg-opacity-70 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z"></path>
                        </svg>
                      </div>
                    )}
                    <div className="absolute inset-0 rounded-full bg-black/0 group-hover:bg-black/20 transition-all duration-300" />
                  </div>
                  <span className="text-xs mt-2 text-gray-600 truncate max-w-full px-1">
                    {story.owner?.username || 'story'}
                  </span>
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      {selectedStoryIndex !== null && (
        <StoryModal
          stories={stories}
          initialIndex={selectedStoryIndex}
          onClose={() => setSelectedStoryIndex(null)}
        />
      )}
    </>
  );
};

export default Story;