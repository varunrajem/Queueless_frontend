import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { 
  FiClock, FiUsers, FiUserCheck, FiCoffee, FiTrendingUp, FiPlay, 
  FiPause, FiFolderMinus, FiSearch, FiTrash2, FiRefreshCw, FiAlertCircle, 
  FiCheckCircle, FiUnlock, FiLock, FiXCircle
} from 'react-icons/fi';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SkeletonLoader from '../components/SkeletonLoader';

const AdminDashboard = () => {
  const { user } = useAuth();
  
  const [selectedOffice, setSelectedOffice] = useState('fee-office');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [stats, setStats] = useState({
    visitorsToday: 0,
    servedToday: 0,
    avgWaitTime: 0,
    currentQueueLength: 0
  });
  const [officeState, setOfficeState] = useState({
    isPaused: false,
    isOpen: true
  });
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch admin dashboard details
  const fetchDashboardData = useCallback(async (showSkeleton = false) => {
    if (showSkeleton) setLoading(true);
    setError(null);
    try {
      const response = await api.get('/admin/dashboard', {
        params: {
          office: selectedOffice,
          search: searchQuery,
          status: statusFilter
        }
      });
      if (response.data && response.data.success) {
        setStats(response.data.stats);
        setTickets(response.data.data);
        
        // Find matching state for currently selected office
        const state = response.data.officeStates.find(s => s.office === selectedOffice);
        if (state) {
          setOfficeState({
            isPaused: state.isPaused,
            isOpen: state.isOpen
          });
        }
      }
    } catch (err) {
      console.error('Failed to load admin stats:', err.message);
      setError(err.message || 'Error pulling dashboard stats');
    } finally {
      if (showSkeleton) setLoading(false);
    }
  }, [selectedOffice, searchQuery, statusFilter]);

  // Load on change of criteria
  useEffect(() => {
    fetchDashboardData(true);
  }, [selectedOffice, statusFilter, fetchDashboardData]);

  // Handle auto polling (poll every 8 seconds for real-time adjustments)
  useEffect(() => {
    const pollInterval = setInterval(() => {
      fetchDashboardData(false);
    }, 8000);

    return () => clearInterval(pollInterval);
  }, [fetchDashboardData]);

  // Advance queue (Next Student)
  const handleNext = async () => {
    setActionLoading(true);
    setError(null);
    try {
      const response = await api.put('/admin/next', { office: selectedOffice });
      if (response.data && response.data.success) {
        await fetchDashboardData(false);
      }
    } catch (err) {
      setError(err.message || 'Failed calling next student');
    } finally {
      setActionLoading(false);
    }
  };

  // Skip student (Skip current active student)
  const handleSkip = async () => {
    setActionLoading(true);
    setError(null);
    try {
      const response = await api.put('/admin/skip', { office: selectedOffice });
      if (response.data && response.data.success) {
        await fetchDashboardData(false);
      }
    } catch (err) {
      setError(err.message || 'Failed skipping current student');
    } finally {
      setActionLoading(false);
    }
  };

  // Toggle Pause/Resume
  const handleTogglePause = async () => {
    setActionLoading(true);
    setError(null);
    try {
      const endpoint = officeState.isPaused ? '/admin/resume' : '/admin/pause';
      const response = await api.put(endpoint, { office: selectedOffice });
      if (response.data && response.data.success) {
        setOfficeState(prev => ({ ...prev, isPaused: !prev.isPaused }));
        await fetchDashboardData(false);
      }
    } catch (err) {
      setError(err.message || 'Failed updating pause settings');
    } finally {
      setActionLoading(false);
    }
  };

  // Toggle Open/Close
  const handleToggleOpen = async () => {
    setActionLoading(true);
    setError(null);
    try {
      const nextOpenState = !officeState.isOpen;
      const response = await api.put('/admin/toggle-open', { office: selectedOffice, isOpen: nextOpenState });
      if (response.data && response.data.success) {
        setOfficeState(prev => ({ ...prev, isOpen: nextOpenState }));
        await fetchDashboardData(false);
      }
    } catch (err) {
      setError(err.message || 'Failed updating counter operational hours');
    } finally {
      setActionLoading(false);
    }
  };

  // Remove student from queue
  const handleRemove = async (ticketId) => {
    if (!window.confirm('Are you sure you want to remove this student from the virtual queue?')) {
      return;
    }
    setActionLoading(true);
    setError(null);
    try {
      const response = await api.delete(`/admin/remove/${ticketId}`);
      if (response.data && response.data.success) {
        await fetchDashboardData(false);
      }
    } catch (err) {
      setError(err.message || 'Failed removing ticket');
    } finally {
      setActionLoading(false);
    }
  };

  // Trigger search on form submit
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchDashboardData(false);
  };

  const offices = [
    { value: 'fee-office', label: 'Fee Counter' },
    { value: 'library', label: 'College Library' },
    { value: 'exam-cell', label: 'Exam Cell' },
    { value: 'hostel-office', label: 'Hostel Office' },
    { value: 'administration', label: 'Administration' }
  ];

  // Helper to format timestamps
  const formatTime = (timeString) => {
    const date = new Date(timeString);
    return date.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  };

  return (
    <>
      <Navbar />
      <div className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        
        {/* Header */}
        <div className="md:flex md:items-center md:justify-between mb-8 pb-6 border-b border-slate-200 dark:border-slate-800">
          <div>
            <h1 className="font-outfit text-3xl font-bold text-secondary dark:text-white">Admin Queue Console</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Currently logged in as, <span className="font-semibold text-slate-700 dark:text-slate-350">{user?.name}</span> (Administrator)
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mt-4 md:mt-0">
            {/* Office dropdown */}
            <select
              className="px-4 py-2 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/40 text-sm font-semibold"
              value={selectedOffice}
              onChange={(e) => setSelectedOffice(e.target.value)}
            >
              {offices.map((off) => (
                <option key={off.value} value={off.value}>{off.label}</option>
              ))}
            </select>

            <button 
              onClick={() => fetchDashboardData(true)}
              className="btn-secondary py-2 text-sm flex items-center justify-center gap-1.5"
              disabled={loading || actionLoading}
            >
              <FiRefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} /> Refresh
            </button>
          </div>
        </div>

        {/* Global Error Banner */}
        {error && (
          <div className="mb-6 p-4 bg-rose-50 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-900 rounded-xl text-rose-650 dark:text-rose-455 text-sm flex items-center gap-3">
            <FiAlertCircle className="h-5 w-5 shrink-0" />
            <p>{error}</p>
          </div>
        )}

        {/* 1. Statistics Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          
          <div className="bg-white dark:bg-darkCard p-5 rounded-2xl border border-slate-200/60 dark:border-slate-800 shadow-md">
            <div className="flex justify-between items-start">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Today's Visitors</span>
              <div className="p-2 bg-blue-50 dark:bg-blue-950/20 text-blue-650 rounded-lg"><FiUsers /></div>
            </div>
            <p className="text-2xl font-extrabold font-outfit text-secondary dark:text-white mt-2">{stats.visitorsToday}</p>
            <span className="text-[10px] text-slate-500 block mt-1">Total tickets today</span>
          </div>

          <div className="bg-white dark:bg-darkCard p-5 rounded-2xl border border-slate-200/60 dark:border-slate-800 shadow-md">
            <div className="flex justify-between items-start">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Students Served</span>
              <div className="p-2 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-650 rounded-lg"><FiUserCheck /></div>
            </div>
            <p className="text-2xl font-extrabold font-outfit text-emerald-600 mt-2">{stats.servedToday}</p>
            <span className="text-[10px] text-slate-500 block mt-1">Completed visits today</span>
          </div>

          <div className="bg-white dark:bg-darkCard p-5 rounded-2xl border border-slate-200/60 dark:border-slate-800 shadow-md">
            <div className="flex justify-between items-start">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Avg Waiting Time</span>
              <div className="p-2 bg-purple-50 dark:bg-purple-950/20 text-purple-650 rounded-lg"><FiClock /></div>
            </div>
            <p className="text-2xl font-extrabold font-outfit text-secondary dark:text-white mt-2">
              {stats.avgWaitTime} <span className="text-sm font-semibold">Min</span>
            </p>
            <span className="text-[10px] text-slate-500 block mt-1">Avg time in queue</span>
          </div>

          <div className="bg-white dark:bg-darkCard p-5 rounded-2xl border border-slate-200/60 dark:border-slate-800 shadow-md">
            <div className="flex justify-between items-start">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Queue Length</span>
              <div className="p-2 bg-amber-50 dark:bg-amber-950/20 text-amber-600 rounded-lg"><FiTrendingUp /></div>
            </div>
            <p className="text-2xl font-extrabold font-outfit text-primary mt-2">{stats.currentQueueLength}</p>
            <span className="text-[10px] text-slate-500 block mt-1">Waiting & active tickets</span>
          </div>
        </div>

        {/* 2. Operations & Queue controls */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start mb-8">
          
          {/* Queue Console Controls */}
          <div className="bg-white dark:bg-darkCard p-6 rounded-3xl border border-slate-200/60 dark:border-slate-800 shadow-md space-y-6">
            <h2 className="font-outfit font-bold text-lg text-secondary dark:text-white border-b border-slate-100 dark:border-slate-800 pb-3">
              Manage Active Queue
            </h2>

            <div className="flex flex-col gap-3">
              {/* Next Student Button */}
              <button
                onClick={handleNext}
                disabled={actionLoading || loading || officeState.isPaused || !officeState.isOpen}
                className="btn-primary py-3.5 flex items-center justify-center gap-2 disabled:from-slate-250 disabled:to-slate-300 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <FiPlay /> Next Student
              </button>

              {/* Skip Student Button */}
              <button
                onClick={handleSkip}
                disabled={actionLoading || loading || officeState.isPaused || !officeState.isOpen || !tickets.some(t => t.status === 'active')}
                className="py-3 px-4 font-semibold text-sm rounded-xl border border-rose-200 text-rose-600 hover:bg-rose-50 dark:border-rose-900/40 dark:text-rose-400 hover:dark:bg-rose-950/20 flex items-center justify-center gap-2 transition-all active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <FiXCircle /> Skip Student
              </button>

              {/* Pause / Resume button */}
              <button
                onClick={handleTogglePause}
                disabled={actionLoading || loading || !officeState.isOpen}
                className={`py-3 px-4 font-semibold text-sm rounded-xl border flex items-center justify-center gap-2 transition-all active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed ${
                  officeState.isPaused 
                    ? 'bg-amber-50 border-amber-200 text-amber-700 hover:bg-amber-100 dark:bg-amber-955/20 dark:border-amber-900 dark:text-amber-400' 
                    : 'bg-white border-slate-200 hover:bg-slate-50 dark:bg-slate-800 dark:border-slate-700 text-slate-700 dark:text-white'
                }`}
              >
                {officeState.isPaused ? (
                  <>
                    <FiPlay /> Resume Queue
                  </>
                ) : (
                  <>
                    <FiPause /> Pause Queue
                  </>
                )}
              </button>

              {/* Open / Close button */}
              <button
                onClick={handleToggleOpen}
                disabled={actionLoading || loading}
                className={`py-3 px-4 font-semibold text-sm rounded-xl border flex items-center justify-center gap-2 transition-all active:scale-95 ${
                  officeState.isOpen
                    ? 'bg-rose-50 border-rose-200 text-rose-600 hover:bg-rose-100 dark:bg-rose-950/20 dark:border-rose-900 dark:text-rose-400'
                    : 'bg-emerald-50 border-emerald-200 text-emerald-700 hover:bg-emerald-100 dark:bg-emerald-950/20 dark:border-emerald-900 dark:text-emerald-450'
                }`}
              >
                {officeState.isOpen ? (
                  <>
                    <FiLock /> Close Queue (No New Joins)
                  </>
                ) : (
                  <>
                    <FiUnlock /> Open Queue (Allow Joins)
                  </>
                )}
              </button>
            </div>

            {/* Operational Indicators */}
            <div className="bg-slate-50 dark:bg-slate-900/60 p-4 rounded-2xl border border-slate-100 dark:border-slate-850 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-450">Queue Joins:</span>
                <span className={`font-bold ${officeState.isOpen ? 'text-emerald-500' : 'text-rose-500'}`}>
                  {officeState.isOpen ? 'OPEN' : 'CLOSED'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-455">Queue Mode:</span>
                <span className={`font-bold ${officeState.isPaused ? 'text-amber-500 animate-pulse' : 'text-emerald-500'}`}>
                  {officeState.isPaused ? 'PAUSED' : 'ACTIVE'}
                </span>
              </div>
            </div>
          </div>

          {/* Analytics: Visually Mocked distribution charts */}
          <div className="lg:col-span-2 bg-white dark:bg-darkCard p-6 rounded-3xl border border-slate-200/60 dark:border-slate-800 shadow-md">
            <h2 className="font-outfit font-bold text-lg text-secondary dark:text-white border-b border-slate-100 dark:border-slate-800 pb-3 flex items-center justify-between">
              Queue Load Analytics
              <span className="text-xs bg-primary/10 text-primary dark:bg-primary/20 px-2 py-0.5 rounded font-mono font-semibold">Live</span>
            </h2>
            
            <div className="mt-6 space-y-5">
              <div className="text-xs text-slate-500">Distribution of visitor volumes across office lines:</div>
              
              {/* Render simple HTML bar meters to represent analytics */}
              <div className="space-y-4">
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold">
                    <span>Fee Counter</span>
                    <span>{selectedOffice === 'fee-office' ? stats.visitorsToday : 14} Tickets</span>
                  </div>
                  <div className="w-full bg-slate-100 dark:bg-slate-800 h-2.5 rounded-full overflow-hidden">
                    <div 
                      className="bg-primary h-full rounded-full transition-all duration-500" 
                      style={{ width: `${selectedOffice === 'fee-office' ? Math.min(stats.visitorsToday * 5, 100) : 70}%` }}
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold">
                    <span>Exam Cell</span>
                    <span>{selectedOffice === 'exam-cell' ? stats.visitorsToday : 8} Tickets</span>
                  </div>
                  <div className="w-full bg-slate-100 dark:bg-slate-800 h-2.5 rounded-full overflow-hidden">
                    <div 
                      className="bg-[#8B5CF6] h-full rounded-full transition-all duration-500" 
                      style={{ width: `${selectedOffice === 'exam-cell' ? Math.min(stats.visitorsToday * 5, 100) : 40}%` }}
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold">
                    <span>College Library</span>
                    <span>{selectedOffice === 'library' ? stats.visitorsToday : 11} Tickets</span>
                  </div>
                  <div className="w-full bg-slate-100 dark:bg-slate-800 h-2.5 rounded-full overflow-hidden">
                    <div 
                      className="bg-accent h-full rounded-full transition-all duration-500" 
                      style={{ width: `${selectedOffice === 'library' ? Math.min(stats.visitorsToday * 5, 100) : 55}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 3. Search and Table panel */}
        <div className="bg-white dark:bg-darkCard rounded-3xl border border-slate-200/60 dark:border-slate-800 shadow-md overflow-hidden">
          
          {/* Table Header / Filters */}
          <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <h2 className="font-outfit font-bold text-lg text-secondary dark:text-white">Student Ticket List</h2>
            
            {/* Filters panel */}
            <div className="flex flex-col sm:flex-row gap-3">
              {/* Search Form */}
              <form onSubmit={handleSearchSubmit} className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400 pointer-events-none">
                  <FiSearch />
                </span>
                <input
                  type="text"
                  placeholder="Search name, token..."
                  className="w-full pl-9 pr-4 py-2 border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/40 text-sm placeholder:text-slate-400 text-slate-700 dark:text-white"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </form>

              {/* Status filter dropdown */}
              <select
                className="px-4 py-2 border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/40 text-sm"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="">Status: Active & Waiting</option>
                <option value="active">Active Only</option>
                <option value="waiting">Waiting Only</option>
                <option value="completed">Completed Only</option>
                <option value="cancelled">Cancelled Only</option>
              </select>
            </div>
          </div>

          {/* Ticket Table */}
          {loading ? (
            <div className="p-6">
              <SkeletonLoader type="table" />
            </div>
          ) : tickets.length === 0 ? (
            <div className="p-12 text-center text-slate-400">
              <FiFolderMinus className="h-10 w-10 mx-auto mb-3 text-slate-300" />
              <p className="text-sm font-semibold">No students in queue</p>
              <p className="text-xs text-slate-400 mt-1">
                There are no students matching the filter or search criteria for this office.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 text-xs font-bold text-slate-450 uppercase tracking-wider">
                    <th className="px-6 py-4">Position</th>
                    <th className="px-6 py-4">Token</th>
                    <th className="px-6 py-4">Student Details</th>
                    <th className="px-6 py-4">Joined Time</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
                  {tickets.map((t, idx) => (
                    <tr key={t._id} className="hover:bg-slate-50/50 dark:hover:bg-slate-900/10 transition-colors">
                      {/* Position */}
                      <td className="px-6 py-4 font-bold font-outfit">
                        {t.status === 'active' || t.status === 'completed' || t.status === 'cancelled' || t.status === 'skipped' ? (
                          <span className="text-slate-400">—</span>
                        ) : (
                          <span>{t.position}</span>
                        )}
                      </td>

                      {/* Token */}
                      <td className="px-6 py-4 font-mono font-bold text-primary">
                        {t.tokenNumber}
                      </td>

                      {/* Student details */}
                      <td className="px-6 py-4">
                        <div className="font-semibold text-slate-800 dark:text-white">
                          {t.student ? t.student.name : 'Unknown User'}
                        </div>
                        <div className="text-xs text-slate-450">
                          {t.student ? `${t.student.department} • Year ${t.student.year}` : 'N/A'}
                        </div>
                      </td>

                      {/* Joined Time */}
                      <td className="px-6 py-4 text-xs font-medium text-slate-500">
                        {formatTime(t.joinedTime)}
                      </td>

                      {/* Status */}
                      <td className="px-6 py-4">
                        {t.status === 'active' && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/20 dark:text-emerald-400 rounded-full animate-pulse">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Active
                          </span>
                        )}
                        {t.status === 'waiting' && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-amber-600 bg-amber-50 dark:bg-amber-955/20 dark:text-amber-400 rounded-full">
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span> Waiting
                          </span>
                        )}
                        {t.status === 'completed' && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-slate-600 bg-slate-50 dark:bg-slate-800 dark:text-slate-350 rounded-full">
                            <FiCheckCircle className="h-3 w-3" /> Served
                          </span>
                        )}
                        {t.status === 'skipped' && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-amber-600 bg-amber-50 dark:bg-amber-955/20 dark:text-amber-400 rounded-full">
                            Skipped
                          </span>
                        )}
                        {t.status === 'cancelled' && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-rose-600 bg-rose-50 dark:bg-rose-955/20 dark:text-rose-455 rounded-full">
                            Cancelled
                          </span>
                        )}
                      </td>

                      {/* Actions */}
                      <td className="px-6 py-4 text-center">
                        {t.status === 'waiting' || t.status === 'active' ? (
                          <button
                            onClick={() => handleRemove(t._id)}
                            disabled={actionLoading || loading}
                            className="p-2 text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30 rounded-lg transition-colors inline-block"
                            title="Remove Student"
                          >
                            <FiTrash2 className="h-4 w-4" />
                          </button>
                        ) : (
                          <span className="text-slate-300 dark:text-slate-700 text-xs">—</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default AdminDashboard;
