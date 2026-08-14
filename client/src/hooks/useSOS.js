import { useSOSContext } from '../context/SOSContext';

export function useSOS() {
  const { isSosActive, isSosModalOpen, triggerSOSAlert, resolveSOS, contacts } = useSOSContext();

  const handleHoldComplete = (location) => {
    if ('vibrate' in navigator) {
      navigator.vibrate([200, 100, 200, 100, 400]);
    }
    triggerSOSAlert(location);
  };

  return {
    isSosActive,
    isSosModalOpen,
    handleHoldComplete,
    resolveSOS,
    contacts,
  };
}
