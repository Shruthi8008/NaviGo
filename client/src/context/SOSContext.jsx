import React, { createContext, useContext, useState } from 'react';

const SOSContext = createContext();

export const SOSProvider = ({ children }) => {
  const [isSosActive, setIsSosActive] = useState(false);
  const [isSosModalOpen, setIsSosModalOpen] = useState(false);
  const [activeSosDetails, setActiveSosDetails] = useState(null);
  const [contacts, setContactsState] = useState(() => {
    const saved = localStorage.getItem('saferoute_contacts');
    return saved ? JSON.parse(saved) : [];
  });

  const setContacts = (newContacts) => {
    const updated = typeof newContacts === 'function' ? newContacts(contacts) : newContacts;
    setContactsState(updated);
    localStorage.setItem('saferoute_contacts', JSON.stringify(updated));
  };

  const triggerSOSAlert = (locationData) => {
    setIsSosActive(true);
    setIsSosModalOpen(true);
    setActiveSosDetails({
      triggeredAt: new Date().toISOString(),
      location: locationData || { lat: 12.9716, lng: 77.5946 },
      address: 'MG Road Junction, Bengaluru',
    });
  };

  const resolveSOS = () => {
    setIsSosActive(false);
    setIsSosModalOpen(false);
    setActiveSosDetails(null);
  };

  return (
    <SOSContext.Provider
      value={{
        isSosActive,
        isSosModalOpen,
        setIsSosModalOpen,
        activeSosDetails,
        contacts,
        setContacts,
        triggerSOSAlert,
        resolveSOS,
      }}
    >
      {children}
    </SOSContext.Provider>
  );
};

export const useSOSContext = () => useContext(SOSContext);
