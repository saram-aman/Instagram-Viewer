import React from 'react';
import { motion } from 'framer-motion';
import { formatNumber } from '../../utils/formatters';

interface EngagementCardProps {
  engagement: any;
  profile: any;
}

const EngagementCard: React.FC<EngagementCardProps> = ({ engagement, profile }) => {
  const engagementRate = engagement?.engagement_rate
    ? (engagement.engagement_rate * 100).toFixed(2)
    : profile?.follower_count > 0
    ? ((((profile?.edge_owner_to_timeline_media?.edges?.[0]?.node?.edge_media_preview_like?.count || 0) + (profile?.edge_owner_to_timeline_media?.edges?.[0]?.node?.edge_media_to_comment?.count || 0)) / profile.follower_count) * 100).toFixed(2)
    : '—';

  const getEngagementColor = (rate: string) => {
    const r = parseFloat(rate);
    if (isNaN(r)) return '#6366f1';
    if (r >= 6) return '#10b981';
    if (r >= 3) return '#f59e0b';
    if (r >= 1) return '#8b5cf6';
    return '#ef4444';
  };

  const getEngagementLabel = (rate: string) => {
    const r = parseFloat(rate);
    if (isNaN(r)) return 'Unknown';
    if (r >= 6) return 'Excellent';
    if (r >= 3) return 'Good';
    if (r >= 1) return 'Average';
    return 'Below Avg';
  };

  const color = getEngagementColor(engagementRate as string);

  const metrics = [
    {
      label: 'Avg Likes',
      value: engagement?.average_likes ? formatNumber(engagement.average_likes) : '—',
      icon: '❤️',
    },
    {
      label: 'Avg Comments',
      value: engagement?.average_comments ? formatNumber(engagement.average_comments) : '—',
      icon: '💬',
    },
    {
      label: 'Avg Views',
      value: engagement?.average_views ? formatNumber(engagement.average_views) : '—',
      icon: '👁️',
    },
    {
      label: 'Post Freq',
      value: engagement?.posting_frequency || '—',
      icon: '📅',
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="glass-card p-5"
    >
      <div className="flex items-center gap-3 mb-5">
        <div className="w-9 h-9 rounded-xl flex items-center justify-center text-lg" style={{ background: `${color}22`, border: `1px solid ${color}44` }}>
          📊
        </div>
        <div>
          <h3 className="font-bold text-sm" style={{ color: 'var(--text-primary)' }}>Engagement Analytics</h3>
          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Based on recent posts</p>
        </div>
      </div>

      {/* Engagement Rate Circle */}
      <div className="flex items-center gap-4 mb-5 p-4 rounded-2xl" style={{ background: `${color}11`, border: `1px solid ${color}33` }}>
        <div className="relative w-16 h-16 flex-shrink-0">
          <svg className="w-16 h-16 -rotate-90" viewBox="0 0 36 36">
            <circle cx="18" cy="18" r="15.9" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="2.5" />
            <circle
              cx="18" cy="18" r="15.9"
              fill="none"
              stroke={color}
              strokeWidth="2.5"
              strokeDasharray={`${Math.min(parseFloat(engagementRate as string) * 10, 100)} 100`}
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-xs font-black" style={{ color }}>
              {engagementRate === '—' ? '?' : `${engagementRate}%`}
            </span>
          </div>
        </div>
        <div>
          <p className="text-2xl font-black" style={{ color }}>
            {engagementRate === '—' ? '—' : `${engagementRate}%`}
          </p>
          <p className="text-sm font-semibold" style={{ color }}>
            {getEngagementLabel(engagementRate as string)}
          </p>
          <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>Engagement Rate</p>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 gap-3">
        {metrics.map((m) => (
          <div key={m.label} className="p-3 rounded-xl" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-subtle)' }}>
            <span className="text-lg block mb-1">{m.icon}</span>
            <p className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>{m.value}</p>
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{m.label}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default EngagementCard;
