import React, { useState } from 'react';
import FeedbackList from '../components/Feedback/FeedbackList';
import FeedbackModal from '../components/Feedback/FeedbackModal';
import { Plus, MessageSquare } from 'lucide-react';

export default function FeedbackPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-8 space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-['Outfit'] font-bold text-2xl text-white flex items-center gap-2">
            <MessageSquare className="w-6 h-6 text-[#6C3FC5]" />
            <span>Community Safety Feedback</span>
          </h1>
          <p className="text-xs text-[#9898B0] mt-1">
            Browse real user reviews, street light status, CCTV coverage, and night safety tips.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#6C3FC5] to-[#00BFA5] text-white text-xs font-bold shadow-lg flex items-center space-x-1.5"
        >
          <Plus className="w-4 h-4" />
          <span>Write Safety Review</span>
        </button>
      </div>

      {/* Main Feedback List from Database */}
      <FeedbackList routeId="all" />

      {/* Submission Modal */}
      <FeedbackModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}
