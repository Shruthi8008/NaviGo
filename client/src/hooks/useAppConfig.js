import { useState, useEffect } from 'react';
import { API_URL } from '../constants/appConfig';
import axios from 'axios';

// In-memory cache for app config keys to prevent duplicate HTTP requests
const configCache = {};

export const useAppConfig = (key) => {
  const [data, setData] = useState(configCache[key] || null);
  const [isLoading, setIsLoading] = useState(!configCache[key]);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (configCache[key]) {
      setData(configCache[key]);
      setIsLoading(false);
      return;
    }

    let isMounted = true;
    const fetchConfig = async () => {
      try {
        setIsLoading(true);
        const res = await axios.get(`${API_URL}/admin/config/${key}`);
        const value = res.data && res.data.data !== undefined ? res.data.data : null;
        configCache[key] = value;
        if (isMounted) {
          setData(value);
          setIsLoading(false);
        }
      } catch (err) {
        if (isMounted) {
          setError(err);
          setIsLoading(false);
        }
      }
    };

    fetchConfig();
    return () => {
      isMounted = false;
    };
  }, [key]);

  return { data, isLoading, error };
};
