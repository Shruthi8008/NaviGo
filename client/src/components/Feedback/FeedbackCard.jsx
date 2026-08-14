import React, { useState } from 'react';
import { ThumbsUp, ShieldCheck } from 'lucide-react';
import RatingStars from './RatingStars';
import { formatTimeAgo } from '../../utils/formatters';

export default function FeedbackCard({ feedback }) {
  const [votes, setVotes] = useState(feedback.helpfulVotes || 0);
  const [hasVoted, setHasVoted] = useState(false);

  const handleVote = () => {
    if (!hasVoted) {
      setVotes(votes + 1);
      setHasVoted(true);
    }
  };

  const tagColors = {
    'well-lit': 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
    'cctv-visible': 'bg-[#00BFA5]/10 text-[#00BFA5] border-[#00BFA5]/30',
    'police-nearby': 'bg-purple-500/10 text-purple-400 border-purple-500/30',
    'dark-area': 'bg-gray-500/20 text-gray-300 border-gray-500/30',
    'avoid-at-night': 'bg-rose-500/10 text-rose-400 border-rose-500/30',
    'crowded': 'bg-blue-500/10 text-blue-400 border-blue-500/30',
  };

  return (
    <div className="bg-[#22223B]/70 border border-white/5 hover:border-white/15 rounded-2xl p-4 space-y-3 transition-colors">
      {/* Header User Row */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#6C3FC5] to-[#00BFA5] flex items-center justify-center text-white font-bold text-xs shadow-md">
            {feedback.user?.initials || feedback.user?.name?.charAt(0) || 'A'}
          </div>
          <div>
            <div className="flex items-center space-x-1.5 font-bold text-xs text-white">
              <span>{feedback.user?.name || 'Verified User'}</span>
              <ShieldCheck className="w-3.5 h-3.5 text-[#00BFA5]" />
            </div>
            <p className="text-[10px] text-[#9898B0]">{formatTimeAgo(feedback.createdAt)}</p>
          </div>
        </div>

        <RatingStars rating={feedback.rating} size={14} />
      </div>

      {/* Comment Body */}
      <p className="text-xs text-gray-300 leading-relaxed">{feedback.comment}</p>

      {/* Tag Chips */}
      {feedback.tags && feedback.tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 pt-1">
          {feedback.tags.map((tag) => (
            <span
              key={tag}
              className={`text-[10px] font-medium px-2 py-0.5 rounded-full border ${
                tagColors[tag] || 'bg-white/5 text-gray-300 border-white/10'
              }`}
            >
              #{tag}
            </span>
          ))}
        </div>
      )}

      {/* Footer Helpful Button */}
      <div className="flex items-center justify-between pt-2 border-t border-white/5 text-[11px]">
        <button
          onClick={handleVote}
          className={`flex items-center space-x-1 px-2.5 py-1 rounded-lg border transition-all ${
            hasVoted
              ? 'bg-[#00BFA5]/20 text-[#00BFA5] border-[#00BFA5]/40'
              : 'bg-[#1A1A2E] text-[#9898B0] border-white/10 hover:text-white'
          }`}
        >
          <ThumbsUp className="w-3 h-3" />
          <span>Helpful ({votes})</span>
        </button>
      </div>
    </div>
  );
}
