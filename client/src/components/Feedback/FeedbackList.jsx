import React, { useEffect, useState } from 'react';
import FeedbackCard from './FeedbackCard';
import RatingStars from './RatingStars';
import { feedbackService } from '../../services/feedbackService';

export default function FeedbackList({ routeId = 'all' }) {
  const [data, setData] = useState(null);

  useEffect(() => {
    feedbackService.getRouteFeedback(routeId).then((res) => {
      if (res && res.data) setData(res.data);
    });
  }, [routeId]);

  if (!data) return null;

  const { averageRating = 0, totalCount = 0, tagFrequency = {}, feedbacks = [] } = data;

  return (
    <div id="feedback-section" className="space-y-4">
      {/* Overview Aggregation Header */}
      <div className="bg-[#22223B]/90 border border-white/10 rounded-2xl p-5 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-['Outfit'] font-bold text-lg text-white">
              Community Safety Reviews
            </h3>
            <p className="text-xs text-[#9898B0]">Based on verified women travel experiences</p>
          </div>
          <div className="text-right">
            <div className="font-['Outfit'] font-extrabold text-3xl text-white flex items-center justify-end space-x-2">
              <span>{averageRating}</span>
              <span className="text-[#9898B0] text-sm font-normal">/ 5</span>
            </div>
            <RatingStars rating={Math.round(averageRating)} size={16} />
          </div>
        </div>

        {/* Tag Frequency Aggregation */}
        {tagFrequency && Object.keys(tagFrequency).length > 0 && (
          <div className="pt-3 border-t border-white/10 space-y-2">
            <span className="text-[10px] font-bold text-[#9898B0] uppercase tracking-wider">
              Popular Safety Tags
            </span>
            <div className="flex flex-wrap gap-2">
              {Object.entries(tagFrequency).map(([tag, count]) => (
                <div
                  key={tag}
                  className="flex items-center space-x-1.5 bg-[#1A1A2E] border border-white/10 px-2.5 py-1 rounded-full text-xs font-semibold"
                >
                  <span className="text-white">#{tag}</span>
                  <span className="bg-[#6C3FC5]/40 text-[#00BFA5] text-[10px] px-1.5 py-0.2 rounded-full">
                    {count}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Reviews List */}
      <div className="space-y-3">
        {feedbacks && feedbacks.length > 0 ? (
          feedbacks.map((item) => (
            <FeedbackCard key={item._id} feedback={item} />
          ))
        ) : (
          <div className="bg-[#1A1A2E]/80 border border-white/10 rounded-2xl p-8 text-center space-y-2">
            <p className="text-sm font-semibold text-white">No community reviews submitted yet</p>
            <p className="text-xs text-[#9898B0]">Be the first to publish a safety review for this area!</p>
          </div>
        )}
      </div>
    </div>
  );
}
