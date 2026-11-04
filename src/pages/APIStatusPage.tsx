import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface APIEndpoint {
  id: number;
  method: string;
  path: string;
  name: string;
  category: string;
  description: string;
}

const API_ENDPOINTS: APIEndpoint[] = [
  // Profile & Account
  { id: 1, method: 'GET', path: '/profile', name: 'Get Profile', category: 'Profile', description: 'Full profile data by username handle' },
  { id: 2, method: 'GET', path: '/basic-profile', name: 'Basic Profile', category: 'Profile', description: 'Lightweight profile info by user ID' },
  { id: 3, method: 'GET', path: '/profile/full', name: 'Full Profile', category: 'Profile', description: 'Profile + posts in a single call' },
  { id: 4, method: 'GET', path: '/profile/about', name: 'Profile About', category: 'Profile', description: 'Business info, category, contact details' },
  { id: 5, method: 'GET', path: '/profile/country', name: 'Profile Country', category: 'Profile', description: 'Country info and account creation date' },
  { id: 6, method: 'GET', path: '/engagement', name: 'Engagement Stats', category: 'Profile', description: 'Avg likes, comments, views, engagement rate' },
  { id: 7, method: 'GET', path: '/followers', name: 'Followers List', category: 'Profile', description: 'Paginated list of followers' },
  { id: 8, method: 'GET', path: '/following', name: 'Following List', category: 'Profile', description: 'Paginated list of accounts following' },
  { id: 9, method: 'GET', path: '/similar', name: 'Similar Accounts', category: 'Profile', description: 'Suggested/related accounts' },
  { id: 10, method: 'GET', path: '/user/embed', name: 'User Embed', category: 'Profile', description: 'Embeddable profile widget HTML' },
  // Posts
  { id: 11, method: 'GET', path: '/profile/posts', name: 'Profile Posts', category: 'Posts', description: 'Paginated posts for a profile' },
  { id: 12, method: 'GET', path: '/profile/posts/full', name: 'Profile Posts Full', category: 'Posts', description: 'Full post data with extended metadata' },
  { id: 13, method: 'GET', path: '/tagged', name: 'Tagged Posts', category: 'Posts', description: 'Posts where the user is tagged' },
  { id: 14, method: 'GET', path: '/post', name: 'Get Post', category: 'Posts', description: 'Full post data from URL or shortcode' },
  { id: 15, method: 'GET', path: '/post/stats', name: 'Post Stats', category: 'Posts', description: 'Shares and additional post statistics' },
  { id: 16, method: 'GET', path: '/post/likers', name: 'Post Likers', category: 'Posts', description: 'Users who liked a specific post' },
  // Comments
  { id: 17, method: 'GET', path: '/post/comments', name: 'Post Comments', category: 'Comments', description: 'Comments on a post, sortable by top/recent' },
  { id: 18, method: 'GET', path: '/post/comment/replies', name: 'Comment Replies', category: 'Comments', description: 'Replies to a specific comment' },
  { id: 19, method: 'GET', path: '/comment', name: 'Get Comment', category: 'Comments', description: 'Single comment by URL or ID' },
  { id: 20, method: 'GET', path: '/comment/likers', name: 'Comment Likers', category: 'Comments', description: 'Users who liked a specific comment' },
  // Reels
  { id: 21, method: 'GET', path: '/profile/reels', name: 'Profile Reels', category: 'Reels', description: 'Paginated reels for a profile' },
  { id: 22, method: 'GET', path: '/profile/reels/full', name: 'Profile Reels Full', category: 'Reels', description: 'Full reel data with extended metadata' },
  { id: 23, method: 'GET', path: '/search/reels', name: 'Search Reels', category: 'Reels', description: 'Find reels by keyword query' },
  // Stories & Highlights
  { id: 24, method: 'GET', path: '/stories', name: 'Get Stories', category: 'Stories', description: 'Active stories for a username' },
  { id: 25, method: 'GET', path: '/story/download', name: 'Download Story', category: 'Stories', description: 'Get download URL for a specific story' },
  { id: 26, method: 'GET', path: '/highlights', name: 'Get Highlights', category: 'Stories', description: 'All highlight reels for a profile' },
  { id: 27, method: 'GET', path: '/highlight/detail', name: 'Highlight Detail', category: 'Stories', description: 'All stories within a specific highlight' },
  // Search & Discovery
  { id: 28, method: 'GET', path: '/search', name: 'Search All', category: 'Search', description: 'Search across profiles, hashtags, locations' },
  { id: 29, method: 'GET', path: '/search/profiles', name: 'Search Profiles', category: 'Search', description: 'Find Instagram profiles by keyword' },
  { id: 30, method: 'GET', path: '/search/hashtag', name: 'Search Hashtag', category: 'Search', description: 'Look up hashtag details and stats' },
  { id: 31, method: 'GET', path: '/search/hashtag/feed', name: 'Hashtag Feed', category: 'Search', description: 'Posts from a hashtag feed' },
  { id: 32, method: 'GET', path: '/search/location', name: 'Search Location', category: 'Search', description: 'Find Instagram locations by keyword' },
  { id: 33, method: 'GET', path: '/search/mentions', name: 'Search Mentions', category: 'Search', description: 'Posts mentioning a specific user' },
  { id: 34, method: 'GET', path: '/search/popular', name: 'Popular Feed', category: 'Search', description: 'Currently trending and popular posts' },
  // Hashtags & Locations
  { id: 35, method: 'GET', path: '/hashtag', name: 'Get Hashtag', category: 'Discovery', description: 'Hashtag info by name' },
  { id: 36, method: 'GET', path: '/location', name: 'Get Location', category: 'Discovery', description: 'Location details by ID' },
  { id: 37, method: 'GET', path: '/location/posts', name: 'Location Posts', category: 'Discovery', description: 'Posts tagged at a specific location' },
  // Audio & Media
  { id: 38, method: 'GET', path: '/audio', name: 'Get Audio', category: 'Audio', description: 'Audio track details by ID' },
  { id: 39, method: 'GET', path: '/audio/reels', name: 'Audio Reels', category: 'Audio', description: 'Reels using a specific audio track' },
  { id: 40, method: 'GET', path: '/music/trending', name: 'Trending Music', category: 'Audio', description: 'Currently trending music on Reels' },
  { id: 41, method: 'GET', path: '/media/transcript', name: 'Media Transcript', category: 'Media', description: 'Speech-to-text transcript for video content' },
  { id: 42, method: 'GET', path: '/media/screen-text', name: 'Screen Text', category: 'Media', description: 'On-screen text extraction via OCR' },
];

const CATEGORY_COLORS: Record<string, string> = {
  Profile: '#8b5cf6',
  Posts: '#ec4899',
  Comments: '#f59e0b',
  Reels: '#10b981',
  Stories: '#f43f5e',
  Search: '#6366f1',
  Discovery: '#0ea5e9',
  Audio: '#a855f7',
  Media: '#14b8a6',
};

const CATEGORIES = Array.from(new Set(API_ENDPOINTS.map(e => e.category)));

const APIStatusPage: React.FC = () => {
  const [filter, setFilter] = useState<string>('All');

  const filteredEndpoints = filter === 'All'
    ? API_ENDPOINTS
    : API_ENDPOINTS.filter(e => e.category === filter);

  const totalCount = API_ENDPOINTS.length;

  return (
    <div className="p-4 lg:p-6 max-w-7xl mx-auto min-h-screen">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-2xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #8b5cf6, #ec4899)' }}>
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </div>
          <div>
            <h1 className="text-3xl font-black" style={{ color: 'var(--text-primary)' }}>API Dashboard</h1>
            <p style={{ color: 'var(--text-secondary)' }}>All {totalCount} Instagram API endpoints — powered by SocialCrawl</p>
          </div>
        </div>

        {/* Summary stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
          <div className="glass-card p-4 text-center">
            <p className="text-3xl font-black text-gradient">{totalCount}</p>
            <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>Total Endpoints</p>
          </div>
          <div className="glass-card p-4 text-center">
            <p className="text-3xl font-black" style={{ color: '#10b981' }}>{totalCount}</p>
            <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>Active</p>
          </div>
          <div className="glass-card p-4 text-center">
            <p className="text-3xl font-black" style={{ color: '#8b5cf6' }}>{CATEGORIES.length}</p>
            <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>Categories</p>
          </div>
          <div className="glass-card p-4 text-center">
            <p className="text-3xl font-black" style={{ color: '#f59e0b' }}>v1</p>
            <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>API Version</p>
          </div>
        </div>
      </div>

      {/* Category Filter */}
      <div className="mb-6 overflow-x-auto">
        <div className="tab-nav inline-flex min-w-max">
          <button
            className={`tab-btn ${filter === 'All' ? 'active' : ''}`}
            onClick={() => setFilter('All')}
          >
            All ({totalCount})
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              className={`tab-btn ${filter === cat ? 'active' : ''}`}
              onClick={() => setFilter(cat)}
              style={filter === cat ? { borderColor: CATEGORY_COLORS[cat] + '55', background: CATEGORY_COLORS[cat] + '22', color: CATEGORY_COLORS[cat] } : {}}
            >
              {cat} ({API_ENDPOINTS.filter(e => e.category === cat).length})
            </button>
          ))}
        </div>
      </div>

      {/* Endpoints Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredEndpoints.map((endpoint, i) => {
          const color = CATEGORY_COLORS[endpoint.category] || '#8b5cf6';
          return (
            <motion.div
              key={endpoint.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03 }}
              className="glass-card glass-card-hover p-5"
            >
              {/* Top row */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold px-2 py-1 rounded-lg" style={{ background: 'rgba(16,185,129,0.15)', color: '#34d399', border: '1px solid rgba(16,185,129,0.25)' }}>
                    {endpoint.method}
                  </span>
                  <span className="text-xs font-semibold px-2 py-1 rounded-lg" style={{ background: `${color}18`, color, border: `1px solid ${color}35` }}>
                    {endpoint.category}
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-xs" style={{ color: '#34d399' }}>Live</span>
                </div>
              </div>

              {/* Endpoint name */}
              <h3 className="font-bold text-sm mb-1" style={{ color: 'var(--text-primary)' }}>
                #{endpoint.id} {endpoint.name}
              </h3>

              {/* Path */}
              <code className="text-xs font-mono px-2 py-1 rounded-md block mb-2 truncate" style={{ background: 'rgba(255,255,255,0.05)', color: color }}>
                {endpoint.path}
              </code>

              {/* Description */}
              <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                {endpoint.description}
              </p>
            </motion.div>
          );
        })}
      </div>

      {/* Footer note */}
      <div className="mt-10 glass-card p-5 text-center">
        <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
          All endpoints powered by{' '}
          <a href="https://socialcrawl.dev" target="_blank" rel="noopener noreferrer" className="text-gradient font-semibold">
            SocialCrawl API
          </a>{' '}
          — Base URL: <code className="text-xs font-mono px-2 py-0.5 rounded" style={{ background: 'rgba(255,255,255,0.08)' }}>https://www.socialcrawl.dev/v1/instagram</code>
        </p>
      </div>
    </div>
  );
};

export default APIStatusPage;
