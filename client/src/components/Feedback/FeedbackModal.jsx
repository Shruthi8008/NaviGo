import React, { useState } from 'react';
import Modal from '../UI/Modal';
import RatingStars from './RatingStars';
import { feedbackService } from '../../services/feedbackService';
import { useAppConfig } from '../../hooks/useAppConfig';

export default function FeedbackModal({ isOpen, onClose, routeId = 'r_1' }) {
  const [rating, setRating] = useState(5);
  const [safetyRating, setSafetyRating] = useState(4);
  const [comment, setComment] = useState('');
  const [selectedTags, setSelectedTags] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Fetch tags dynamically from server / AppConfig DB via hook
  const { data: dbTags } = useAppConfig('feedback_tags');
  const availableTags = dbTags && Array.isArray(dbTags) ? dbTags : [
    'well-lit', 'dark-area', 'police-nearby', 'cctv-visible',
    'crowded', 'isolated', 'safe-to-travel', 'avoid-at-night',
    'good-road', 'accident-prone', 'harassment-reported'
  ];

  const safetyEmojis = [
    { value: 1, emoji: '😰', label: 'Very Unsafe' },
    { value: 2, emoji: '😟', label: 'Unsafe' },
    { value: 3, emoji: '😐', label: 'Neutral' },
    { value: 4, emoji: '🙂', label: 'Safe' },
    { value: 5, emoji: '😊', label: 'Very Safe' },
  ];

  const toggleTag = (tag) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter((t) => t !== tag));
    } else {
      setSelectedTags([...selectedTags, tag]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await feedbackService.submitFeedback({
        routeId,
        rating,
        safetyRating,
        comment,
        tags: selectedTags,
      });
      alert('Thank you! Your feedback has been published.');
      onClose();
    } catch (err) {
      alert('Failed to submit feedback');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="📝 Add Route Feedback">
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Star Rating */}
        <div>
          <label className="block text-xs font-semibold text-[#9898B0] mb-1">Overall Trip Rating</label>
          <RatingStars rating={rating} onSelect={(val) => setRating(val)} size={24} />
        </div>

        {/* Emoji Safety Rating Selector */}
        <div>
          <label className="block text-xs font-semibold text-[#9898B0] mb-2">Safety Feeling Score</label>
          <div className="grid grid-cols-5 gap-2">
            {safetyEmojis.map((item) => (
              <button
                key={item.value}
                type="button"
                onClick={() => setSafetyRating(item.value)}
                className={`flex flex-col items-center p-2 rounded-xl border transition-all ${
                  safetyRating === item.value
                    ? 'bg-[#6C3FC5]/30 border-[#6C3FC5] scale-105'
                    : 'bg-[#22223B] border-white/5 opacity-70'
                }`}
              >
                <span className="text-xl">{item.emoji}</span>
                <span className="text-[10px] font-semibold text-gray-300 mt-1">{item.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Tag Pill Selector */}
        <div>
          <label className="block text-xs font-semibold text-[#9898B0] mb-2">Route Attributes / Tags</label>
          <div className="flex flex-wrap gap-1.5">
            {availableTags.map((tag) => {
              const isSelected = selectedTags.includes(tag);
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => toggleTag(tag)}
                  className={`text-xs font-semibold px-3 py-1 rounded-full border transition-all ${
                    isSelected
                      ? 'bg-[#00BFA5] text-black border-[#00BFA5]'
                      : 'bg-[#22223B] text-[#9898B0] border-white/10 hover:text-white'
                  }`}
                >
                  #{tag}
                </button>
              );
            })}
          </div>
        </div>

        {/* Comment Text Area */}
        <div>
          <label className="block text-xs font-semibold text-[#9898B0] mb-1">Comments & Tips</label>
          <textarea
            rows={3}
            required
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Share specific lighting, CCTV, or patrol observations..."
            className="w-full bg-[#22223B] border border-white/10 rounded-xl p-3 text-xs text-white outline-none"
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-3 rounded-xl bg-gradient-to-r from-[#6C3FC5] to-[#00BFA5] text-white font-bold text-sm shadow-lg hover:opacity-95"
        >
          {isSubmitting ? 'Publishing Feedback...' : 'Publish Feedback'}
        </button>
      </form>
    </Modal>
  );
}
