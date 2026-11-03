import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { XMarkIcon, ChevronLeftIcon, ChevronRightIcon, PauseIcon, PlayIcon } from '@heroicons/react/24/outline';
import { InstagramStory } from '../../types/instagram';

interface StoryModalProps {
  stories: InstagramStory[];
  initialIndex?: number;
  onClose: () => void;
}

const StoryModal: React.FC<StoryModalProps> = ({ stories, initialIndex = 0, onClose }) => {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [progress, setProgress] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const progressIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const STORY_DURATION = 5000; // 5 seconds per story

  const currentStory = stories[currentIndex];

  const handleNext = useCallback(() => {
    if (currentIndex < stories.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      onClose();
    }
  }, [currentIndex, stories.length, onClose]);

  const handlePrevious = useCallback(() => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  }, [currentIndex]);

  useEffect(() => {
    if (!currentStory) return;

    // Reset progress when story changes
    setProgress(0);
    
    // Clear existing interval
    if (progressIntervalRef.current) {
      clearInterval(progressIntervalRef.current);
    }

    // If paused, don't start progress
    if (isPaused) return;

    // Start progress
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          handleNext();
          return 0;
        }
        return prev + (100 / (STORY_DURATION / 100));
      });
    }, 100);

    progressIntervalRef.current = interval;

    return () => {
      if (progressIntervalRef.current) {
        clearInterval(progressIntervalRef.current);
      }
    };
  }, [currentIndex, isPaused, currentStory, handleNext]);

  useEffect(() => {
    // Handle keyboard navigation
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrevious();
      if (e.key === 'Escape') onClose();
      if (e.key === ' ') {
        e.preventDefault();
        setIsPaused(!isPaused);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNext, handlePrevious, onClose, isPaused]);

  const handleStoryClick = (e: React.MouseEvent) => {
    const clickX = e.clientX;
    const windowWidth = window.innerWidth;
    
    if (clickX < windowWidth / 3) {
      handlePrevious();
    } else if (clickX > (windowWidth * 2) / 3) {
      handleNext();
    } else {
      setIsPaused(!isPaused);
    }
  };

  if (!currentStory) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-black flex items-center justify-center"
        onClick={onClose}
      >
        {/* Modal Content */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="relative w-full h-full max-w-4xl max-h-screen"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Progress Bars */}
          <div className="absolute top-4 left-4 right-4 z-10 flex gap-1">
            {stories.map((_, index) => (
              <div
                key={index}
                className="flex-1 h-1 bg-white/30 rounded-full overflow-hidden"
              >
                <motion.div
                  className="h-full bg-white"
                  initial={{ width: 0 }}
                  animate={{
                    width: index < currentIndex ? '100%' : index === currentIndex ? `${progress}%` : '0%',
                  }}
                  transition={{ duration: 0.1 }}
                />
              </div>
            ))}
          </div>

          {/* Header */}
          <div className="absolute top-8 left-4 right-4 z-10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img
                src={currentStory.owner?.profile_pic_url}
                alt={currentStory.owner?.username}
                className="w-10 h-10 rounded-full border-2 border-white object-cover"
              />
              <div>
                <p className="text-white font-semibold text-sm">
                  {currentStory.owner?.username}
                </p>
                <p className="text-white/70 text-xs">
                  {new Date(currentStory.taken_at_timestamp * 1000).toLocaleTimeString()}
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-white hover:bg-white/20 rounded-full transition-colors"
            >
              <XMarkIcon className="w-6 h-6" />
            </button>
          </div>

          {/* Story Content */}
          <div
            className="w-full h-full flex items-center justify-center cursor-pointer"
            onClick={handleStoryClick}
          >
            {currentStory.video_url ? (
              <video
                ref={videoRef}
                src={currentStory.video_url}
                className="w-full h-full object-contain"
                autoPlay
                muted
                playsInline
                onPlay={() => setIsPaused(false)}
                onPause={() => setIsPaused(true)}
              />
            ) : (
              <img
                src={currentStory.display_url}
                alt="Story"
                className="w-full h-full object-contain"
              />
            )}
          </div>

          {/* Pause Overlay */}
          {isPaused && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/30">
              <PlayIcon className="w-16 h-16 text-white" />
            </div>
          )}

          {/* Navigation Buttons */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              handlePrevious();
            }}
            className="absolute left-4 top-1/2 -translate-y-1/2 p-3 text-white hover:bg-white/20 rounded-full transition-colors disabled:opacity-30"
            disabled={currentIndex === 0}
          >
            <ChevronLeftIcon className="w-8 h-8" />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              handleNext();
            }}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-3 text-white hover:bg-white/20 rounded-full transition-colors disabled:opacity-30"
            disabled={currentIndex === stories.length - 1}
          >
            <ChevronRightIcon className="w-8 h-8" />
          </button>

          {/* Pause/Play Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsPaused(!isPaused);
              if (videoRef.current) {
                if (isPaused) {
                  videoRef.current.play();
                } else {
                  videoRef.current.pause();
                }
              }
            }}
            className="absolute bottom-8 right-4 p-3 text-white hover:bg-white/20 rounded-full transition-colors"
          >
            {isPaused ? (
              <PlayIcon className="w-6 h-6" />
            ) : (
              <PauseIcon className="w-6 h-6" />
            )}
          </button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default StoryModal;
