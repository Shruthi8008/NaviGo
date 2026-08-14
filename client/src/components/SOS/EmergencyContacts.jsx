import React, { useState } from 'react';
import { useSOSContext } from '../../context/SOSContext';
import { UserPlus, Trash2, Shield, Phone } from 'lucide-react';

export default function EmergencyContacts() {
  const { contacts, setContacts } = useSOSContext();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [relationship, setRelationship] = useState('Family');

  const handleAdd = (e) => {
    e.preventDefault();
    if (contacts.length >= 5) {
      alert('Maximum 5 emergency contacts allowed.');
      return;
    }
    if (!name || !phone) return;

    const newC = {
      _id: 'ec_' + Date.now(),
      name,
      phone,
      relationship,
    };
    setContacts([...contacts, newC]);
    setName('');
    setPhone('');
  };

  const handleRemove = (id) => {
    setContacts(contacts.filter((c) => c._id !== id));
  };

  return (
    <div className="bg-[#1A1A2E] border border-white/10 rounded-2xl p-6 space-y-6">
      <div>
        <h3 className="font-['Outfit'] font-bold text-lg text-white flex items-center gap-2">
          <Shield className="w-5 h-5 text-[#6C3FC5]" />
          <span>Emergency Contacts (Max 5)</span>
        </h3>
        <p className="text-xs text-[#9898B0] mt-0.5">
          These contacts will receive immediate SMS & live location alerts when you trigger SOS.
        </p>
      </div>

      {/* Contacts List */}
      <div className="space-y-2">
        {contacts.length === 0 ? (
          <div className="bg-[#22223B]/60 border border-dashed border-white/10 rounded-xl p-4 text-center text-xs text-[#9898B0]">
            No emergency contacts added yet. Add your trusted family & friends below to receive SOS alerts!
          </div>
        ) : (
          contacts.map((c) => (
            <div
              key={c._id}
              className="flex items-center justify-between bg-[#22223B] border border-white/5 rounded-xl p-3"
            >
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-lg bg-[#6C3FC5]/30 text-[#00BFA5] flex items-center justify-center font-bold text-xs">
                  {c.name.charAt(0)}
                </div>
                <div>
                  <div className="text-xs font-bold text-white">{c.name}</div>
                  <div className="text-[10px] text-[#9898B0] flex items-center space-x-1">
                    <Phone className="w-3 h-3 text-[#00BFA5]" />
                    <span>{c.phone} • {c.relationship}</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => handleRemove(c._id)}
                className="text-rose-400 hover:text-rose-300 p-1.5 rounded-lg hover:bg-rose-500/10 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))
        )}
      </div>

      {/* Add Contact Form */}
      {contacts.length < 5 && (
        <form onSubmit={handleAdd} className="pt-4 border-t border-white/10 space-y-3">
          <span className="text-xs font-bold text-white block">Add New Contact</span>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <input
              type="text"
              required
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="bg-[#22223B] border border-white/10 rounded-xl p-2 text-xs text-white outline-none"
            />
            <input
              type="tel"
              required
              placeholder="Phone number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="bg-[#22223B] border border-white/10 rounded-xl p-2 text-xs text-white outline-none"
            />
            <select
              value={relationship}
              onChange={(e) => setRelationship(e.target.value)}
              className="bg-[#22223B] border border-white/10 rounded-xl p-2 text-xs text-white outline-none"
            >
              <option value="Family">Family</option>
              <option value="Sister">Sister</option>
              <option value="Friend">Friend</option>
              <option value="Partner">Partner</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full py-2.5 rounded-xl bg-[#6C3FC5] hover:bg-[#7D4BD8] text-white font-semibold text-xs flex items-center justify-center space-x-1.5 transition-colors"
          >
            <UserPlus className="w-4 h-4" />
            <span>Add Emergency Contact</span>
          </button>
        </form>
      )}
    </div>
  );
}
