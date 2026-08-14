import React, { useState } from 'react';
import Modal from '../UI/Modal';
import { safetyService } from '../../services/safetyService';

export default function IncidentReport({ isOpen, onClose }) {
  const [type, setType] = useState('harassment');
  const [address, setAddress] = useState('');
  const [description, setDescription] = useState('');
  const [severity, setSeverity] = useState('high');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await safetyService.reportIncident({
        type,
        address,
        description,
        severity,
        location: { lat: 12.9716, lng: 77.5946 },
      });
      alert('Incident report submitted! Thank you for warning the community.');
      onClose();
    } catch (err) {
      alert('Failed to submit report');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="🚨 Report Safety Incident">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-[#9898B0] mb-1">Incident Type</label>
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="w-full bg-[#22223B] border border-white/10 rounded-xl p-2.5 text-xs text-white outline-none"
          >
            <option value="harassment">Catcalling / Harassment</option>
            <option value="theft">Snatching / Theft</option>
            <option value="assault">Physical Assault</option>
            <option value="poor_lighting">Poor / Dysfunctional Streetlights</option>
            <option value="suspicious_activity">Suspicious Activity / Stalking</option>
            <option value="accident">Accident Blackspot</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#9898B0] mb-1">Location / Address</label>
          <input
            type="text"
            required
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="e.g. Near Bus Station Gate 2..."
            className="w-full bg-[#22223B] border border-white/10 rounded-xl p-2.5 text-xs text-white outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#9898B0] mb-1">Severity Level</label>
          <div className="grid grid-cols-3 gap-2">
            {['low', 'medium', 'high'].map((sev) => (
              <button
                key={sev}
                type="button"
                onClick={() => setSeverity(sev)}
                className={`py-2 rounded-xl text-xs font-bold capitalize transition-colors ${
                  severity === sev
                    ? sev === 'high'
                      ? 'bg-rose-600 text-white'
                      : 'bg-amber-500 text-black'
                    : 'bg-[#22223B] text-[#9898B0]'
                }`}
              >
                {sev}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#9898B0] mb-1">Details & Description</label>
          <textarea
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe what happened to help other women avoid danger..."
            className="w-full bg-[#22223B] border border-white/10 rounded-xl p-2.5 text-xs text-white outline-none"
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-3 rounded-xl bg-gradient-to-r from-rose-600 to-rose-700 text-white font-bold text-sm shadow-lg hover:opacity-95"
        >
          {isSubmitting ? 'Submitting Report...' : 'Submit Incident Report'}
        </button>
      </form>
    </Modal>
  );
}
