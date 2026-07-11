const POLLING_INTERVAL = 10000; // Poll queue position every 10 seconds

import { useState, useEffect, useCallback, useRef } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

export const useQueue = () => {
  const { user } = useAuth();
  const [activeTicket, setActiveTicket] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const pollingRef = useRef(null);

  // Fetch active queue status
  const fetchQueueStatus = useCallback(async () => {
    if (!user) return;
    try {
      const response = await api.get('/queue/status');
      if (response.data && response.data.success) {
        setActiveTicket(response.data.data);
      }
    } catch (err) {
      console.error('Failed to fetch queue status:', err.message);
      setError(err.message || 'Failed to fetch queue status');
    }
  }, [user]);

  // Fetch queue history
  const fetchQueueHistory = useCallback(async () => {
    if (!user) return;
    try {
      const response = await api.get('/queue/history');
      if (response.data && response.data.success) {
        setHistory(response.data.data);
      }
    } catch (err) {
      console.error('Failed to fetch queue history:', err.message);
    }
  }, [user]);

  // Initialize and load data
  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    await Promise.all([fetchQueueStatus(), fetchQueueHistory()]);
    setLoading(false);
  }, [fetchQueueStatus, fetchQueueHistory]);

  useEffect(() => {
    if (user && user.role === 'student') {
      loadData();

      // Start status polling
      pollingRef.current = setInterval(() => {
        fetchQueueStatus();
      }, POLLING_INTERVAL);
    }

    return () => {
      if (pollingRef.current) {
        clearInterval(pollingRef.current);
      }
    };
  }, [user, loadData, fetchQueueStatus]);

  // Join queue
  const joinQueue = async (office) => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.post('/queue/join', { office });
      if (response.data && response.data.success) {
        setActiveTicket(response.data.data);
        await fetchQueueHistory();
        return { success: true, data: response.data.data };
      }
    } catch (err) {
      setError(err.message || 'Failed to join queue');
      return { success: false, error: err.message || 'Failed to join queue' };
    } finally {
      setLoading(false);
    }
  };

  // Leave queue
  const leaveQueue = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.post('/queue/leave');
      if (response.data && response.data.success) {
        setActiveTicket(null);
        await fetchQueueHistory();
        return { success: true };
      }
    } catch (err) {
      setError(err.message || 'Failed to leave queue');
      return { success: false, error: err.message || 'Failed to leave queue' };
    } finally {
      setLoading(false);
    }
  };

  return {
    activeTicket,
    history,
    loading,
    error,
    joinQueue,
    leaveQueue,
    refreshQueue: fetchQueueStatus,
    loadData
  };
};
