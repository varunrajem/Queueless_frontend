import { useState, useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { useQueue } from '../hooks/useQueue';
import { 
  FiClock, FiUser, FiUsers, FiRefreshCw, FiLogOut, FiPlus, 
  FiTrash2, FiMaximize2, FiCalendar, FiCheckCircle, FiXCircle, FiAlertCircle 
} from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SkeletonLoader from '../components/SkeletonLoader';
import QRModal from '../components/QRModal';

const StudentDashboard = () => {
  const { user } = useAuth();
  const { 
    activeTicket, history, loading, error, 
    joinQueue, leaveQueue, refreshQueue 
  } = useQueue();

  const [selectedOffice, setSelectedOffice] = useState('');
  const [isQRModalOpen, setIsQRModalOpen] = useState(false);
  const [actionError, setActionError] = useState(null);
  const [btnLoading, setBtnLoading] = useState(false);
  const lastPositionRef = useRef(null);

  // Request browser notification permissions on mount
  useEffect(() => {
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }
  }, []);

  // Trigger browser notifications when position changes
  useEffect(() => {
    if (activeTicket) {
      const currentPos = activeTicket.position;
      const currentStatus = activeTicket.status;

      if (lastPositionRef.current !== null && lastPositionRef.current !== currentPos) {
        if (currentStatus === 'active') {
          if ('Notification' in window && Notification.permission === 'granted') {
            new Notification('QueueLess: Your Turn is Active!', {
              body: `Token ${activeTicket.tokenNumber} is now active at ${activeTicket.office.replace('-', ' ')}! Go to the counter.`,
            });
          }
        } else if (currentPos > 1 && currentPos <= 4) {
          if ('Notification' in window && Notification.permission === 'granted') {
            new Notification('QueueLess: Queue Progressing', {
              body: `Only ${currentPos - 1} student(s) ahead of you for ${activeTicket.office.replace('-', ' ')}. Get ready!`,
            });
          }
        }
      }
      lastPositionRef.current = currentPos;
    } else {
      lastPositionRef.current = null;
    }
  }, [activeTicket]);

  const handleJoin = async (e) => {
    e.preventDefault();
    setActionError(null);
    if (!selectedOffice) {
      setActionError('Please select an office queue to join');
      return;
    }

    setBtnLoading(true);
    const result = await joinQueue(selectedOffice);
    setBtnLoading(false);

    if (!result.success) {
      setActionError(result.error);
    }
  };

  const handleLeave = async () => {
    if (!window.confirm('Are you sure you want to leave this virtual queue? Your position will be lost.')) {
      return;
    }
    setActionError(null);
    setBtnLoading(true);
    const result = await leaveQueue();
    setBtnLoading(false);

    if (!result.success) {
      setActionError(result.error);
    }
  };

  const offices = [
    { value: 'fee-office', label: 'Fee Counter' },
    { value: 'library', label: 'College Library' },
    { value: 'exam-cell', label: 'Exam Cell' },
    { value: 'hostel-office', label: 'Hostel Office' },
    { value: 'administration', label: 'Administration' }
  ];

  const getOfficeLabel = (value) => {
    const found = offices.find(o => o.value === value);
    return found ? found.label : value;
  };

  // Format joined date nicely
  const formatDate = (dateString) => {
    const d = new Date(dateString);
    return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }) + ' ' + d.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <>
      <Navbar />
      <div className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        {/* Welcome Banner */}
        <div className="md:flex md:items-center md:justify-between mb-8 pb-6 border-b border-slate-200 dark:border-slate-800">
          <div>
            <h1 className="font-outfit text-3xl font-bold text-secondary dark:text-white">Student Dashboard</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Welcome back, <span className="font-semibold text-slate-700 dark:text-slate-350">{user?.name}</span> ({user?.department}, Year {user?.year})
            </p>
          </div>
          <button 
            onClick={() => refreshQueue()}
            className="btn-secondary py-2 mt-4 md:mt-0 text-sm flex items-center gap-1.5 self-start"
            disabled={loading}
          >
            <FiRefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} /> Refresh Queue
          </button>
        </div>

        {/* Global Error Alert */}
        {actionError && (
          <div className="mb-6 p-4 bg-rose-50 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-900 rounded-xl text-rose-600 dark:text-rose-400 text-sm flex items-center gap-3">
            <FiAlertCircle className="h-5 w-5 shrink-0" />
            <p>{actionError}</p>
          </div>
        )}

        {/* Loading State */}
        {loading && !activeTicket && history.length === 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <SkeletonLoader type="card" />
            </div>
            <div>
              <SkeletonLoader type="card" />
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            
            {/* Left/Middle Pane: Active Queue Status */}
            <div className="lg:col-span-2 space-y-6">
              
              <AnimatePresence mode="wait">
                {activeTicket ? (
                  <motion.div
                    key="active-queue"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.3 }}
                    className="bg-white dark:bg-darkCard rounded-3xl border border-slate-200/60 dark:border-slate-800 shadow-xl overflow-hidden"
                  >
                    {/* Header bar */}
                    <div className="px-6 py-4 bg-gradient-to-r from-primary/10 to-accent/10 dark:from-primary/20 dark:to-accent/20 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="flex h-2 w-2 relative">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                        </span>
                        <h2 className="font-outfit font-bold text-slate-800 dark:text-white">Active Queue Entry</h2>
                      </div>
                      
                      {activeTicket.status === 'active' ? (
                        <span className="px-3 py-1 text-xs font-bold bg-emerald-500 text-white rounded-full animate-pulse">
                          ACTIVE / YOUR TURN
                        </span>
                      ) : (
                        <span className="px-3 py-1 text-xs font-bold bg-amber-500 text-white rounded-full">
                          WAITING
                        </span>
                      )}
                    </div>

                    <div className="p-6 md:p-8 space-y-6">
                      
                      {/* Alert Notification if turn is near */}
                      {activeTicket.position > 1 && activeTicket.position <= 4 && (
                        <div className="p-4 bg-blue-50 dark:bg-blue-950/20 border border-blue-150 dark:border-blue-900 rounded-2xl flex items-start gap-3">
                          <FiAlertCircle className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                          <div className="text-xs text-slate-700 dark:text-slate-350">
                            <p className="font-bold text-primary">Get ready to visit!</p>
                            <p className="mt-0.5">Only {activeTicket.position - 1} student(s) ahead of you in line. Start heading to the office now.</p>
                          </div>
                        </div>
                      )}

                      {/* Main Metrics grid */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                        
                        <div className="bg-slate-50 dark:bg-slate-900/60 p-5 rounded-2xl border border-slate-100 dark:border-slate-850 text-center">
                          <p className="text-xs text-slate-450 dark:text-slate-400 font-semibold uppercase tracking-wider">Office</p>
                          <p className="text-lg font-bold text-slate-800 dark:text-white mt-1 capitalize truncate">
                            {getOfficeLabel(activeTicket.office)}
                          </p>
                        </div>

                        <div className="bg-slate-50 dark:bg-slate-900/60 p-5 rounded-2xl border border-slate-100 dark:border-slate-850 text-center relative group">
                          <p className="text-xs text-slate-450 dark:text-slate-400 font-semibold uppercase tracking-wider">Token Number</p>
                          <p className="text-xl font-extrabold text-primary font-outfit mt-1 flex items-center justify-center gap-1.5">
                            {activeTicket.tokenNumber}
                            <button 
                              onClick={() => setIsQRModalOpen(true)}
                              className="p-1 hover:bg-primary/10 rounded-lg text-primary transition-colors"
                              title="Show QR Code"
                            >
                              <FiMaximize2 className="h-4 w-4" />
                            </button>
                          </p>
                        </div>

                        <div className="bg-slate-50 dark:bg-slate-900/60 p-5 rounded-2xl border border-slate-100 dark:border-slate-850 text-center">
                          <p className="text-xs text-slate-450 dark:text-slate-400 font-semibold uppercase tracking-wider">Position</p>
                          <p className="text-3xl font-extrabold font-outfit text-secondary dark:text-white mt-1">
                            {activeTicket.position}
                          </p>
                          <span className="text-[10px] text-slate-500 block mt-1 truncate">
                            {activeTicket.studentsAhead} students ahead
                          </span>
                        </div>

                        <div className="bg-slate-50 dark:bg-slate-900/60 p-5 rounded-2xl border border-slate-100 dark:border-slate-850 text-center">
                          <p className="text-xs text-slate-450 dark:text-slate-400 font-semibold uppercase tracking-wider">Est. Wait Time</p>
                          {activeTicket.status === 'active' ? (
                            <p className="text-lg font-bold text-emerald-500 mt-2 animate-pulse">Now Serving</p>
                          ) : (
                            <>
                              <p className="text-3xl font-extrabold font-outfit text-primary mt-1">
                                {activeTicket.estimatedWaitTime} <span className="text-xs">Min</span>
                              </p>
                              <span className="text-[10px] text-slate-500 block mt-1 truncate">
                                4 min avg service
                              </span>
                            </>
                          )}
                        </div>
                      </div>

                      {/* Ticket footer buttons */}
                      <div className="flex flex-col sm:flex-row gap-3 border-t border-slate-100 dark:border-slate-800 pt-6">
                        <button
                          onClick={() => setIsQRModalOpen(true)}
                          className="btn-secondary py-3 flex-1 flex items-center justify-center gap-2"
                        >
                          <FiMaximize2 /> Show QR Code Ticket
                        </button>
                        <button
                          onClick={handleLeave}
                          disabled={btnLoading}
                          className="btn-danger py-3 flex-1 flex items-center justify-center gap-2"
                        >
                          <FiTrash2 /> Leave Virtual Queue
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="join-queue"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    className="bg-white dark:bg-darkCard rounded-3xl border border-slate-200/60 dark:border-slate-800 shadow-xl p-8 text-center space-y-6"
                  >
                    <div className="p-4 bg-primary/10 text-primary rounded-full w-fit mx-auto">
                      <FiPlus className="h-8 w-8" />
                    </div>
                    <div className="max-w-sm mx-auto space-y-2">
                      <h2 className="font-outfit text-2xl font-bold text-secondary dark:text-white">Join a Virtual Queue</h2>
                      <p className="text-sm text-slate-500 dark:text-slate-400">
                        You are not currently in any queue. Select an office below to join and track your status virtually.
                      </p>
                    </div>

                    <form onSubmit={handleJoin} className="max-w-md mx-auto flex flex-col sm:flex-row gap-3">
                      <div className="flex-1 relative">
                        <select
                          className="form-input appearance-none py-3.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
                          value={selectedOffice}
                          onChange={(e) => setSelectedOffice(e.target.value)}
                          required
                        >
                          <option value="">Select Office Counter</option>
                          {offices.map((off) => (
                            <option key={off.value} value={off.value}>{off.label}</option>
                          ))}
                        </select>
                      </div>
                      <button
                        type="submit"
                        disabled={btnLoading}
                        className="btn-primary py-3.5 px-8"
                      >
                        {btnLoading ? 'Joining...' : 'Join Queue'}
                      </button>
                    </form>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* History Log */}
              <div className="bg-white dark:bg-darkCard rounded-3xl border border-slate-200/60 dark:border-slate-800 shadow-xl overflow-hidden">
                <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <h2 className="font-outfit font-bold text-slate-800 dark:text-white flex items-center gap-2">
                    <FiCalendar className="text-slate-400" /> Queue Transaction History
                  </h2>
                </div>

                <div className="divide-y divide-slate-100 dark:divide-slate-800">
                  {history.length === 0 ? (
                    <div className="p-8 text-center text-slate-400">
                      <FiClock className="h-8 w-8 mx-auto mb-2 text-slate-300" />
                      <p className="text-sm font-semibold">No history found</p>
                      <p className="text-xs text-slate-400 mt-0.5">Your completed queue entries will appear here.</p>
                    </div>
                  ) : (
                    history.map((ticket) => (
                      <div key={ticket._id} className="p-5 flex items-center justify-between hover:bg-slate-50/50 dark:hover:bg-slate-900/10 transition-colors">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-slate-800 dark:text-white text-sm">
                              {getOfficeLabel(ticket.office)}
                            </span>
                            <span className="px-2 py-0.5 text-[10px] font-mono font-bold bg-slate-100 dark:bg-slate-800 rounded text-slate-655">
                              {ticket.tokenNumber}
                            </span>
                          </div>
                          <div className="text-[11px] text-slate-500">
                            <span>Joined: {formatDate(ticket.joinedTime)}</span>
                            {ticket.servedTime && (
                              <span className="ml-3">Served: {formatDate(ticket.servedTime)}</span>
                            )}
                          </div>
                        </div>

                        <div>
                          {ticket.status === 'completed' ? (
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/20 dark:text-emerald-400 rounded-full">
                              <FiCheckCircle className="h-3 w-3" /> Completed
                            </span>
                          ) : ticket.status === 'skipped' ? (
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-amber-600 bg-amber-50 dark:bg-amber-955/20 dark:text-amber-400 rounded-full">
                              Skipped
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-rose-600 bg-rose-50 dark:bg-rose-950/20 dark:text-rose-455 rounded-full">
                              <FiXCircle className="h-3 w-3" /> Cancelled
                            </span>
                          )}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>

            {/* Right Pane: Help / Working Hours */}
            <div className="space-y-6">
              
              {/* Profile Card */}
              <div className="bg-white dark:bg-darkCard rounded-3xl border border-slate-200/60 dark:border-slate-800 shadow-xl p-6 text-center">
                <div className="h-16 w-16 bg-primary/10 text-primary flex items-center justify-center font-bold text-2xl rounded-2xl mx-auto mb-4">
                  {user?.name.charAt(0).toUpperCase()}
                </div>
                <h3 className="font-outfit font-bold text-secondary dark:text-white text-lg">{user?.name}</h3>
                <p className="text-xs text-slate-500 mt-1">{user?.email}</p>
                <div className="flex justify-center gap-2 mt-4 pt-4 border-t border-slate-100 dark:border-slate-800">
                  <span className="px-2.5 py-1 text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-655 rounded-lg uppercase">
                    {user?.department.split(' ')[0]}
                  </span>
                  <span className="px-2.5 py-1 text-xs font-semibold bg-primary/10 text-primary dark:bg-primary/20 rounded-lg">
                    Year {user?.year}
                  </span>
                </div>
              </div>

              {/* Working Hours card */}
              <div className="bg-white dark:bg-darkCard rounded-3xl border border-slate-200/60 dark:border-slate-800 shadow-xl p-6">
                <h3 className="font-outfit font-bold text-secondary dark:text-white mb-4 flex items-center gap-2">
                  <FiClock className="text-primary" /> Office Working Hours
                </h3>
                <ul className="space-y-3 text-xs text-slate-600 dark:text-slate-400">
                  <li className="flex justify-between pb-2 border-b border-slate-50 dark:border-slate-850">
                    <span className="font-medium">Fee Counter</span>
                    <span>09:30 AM - 03:30 PM</span>
                  </li>
                  <li className="flex justify-between pb-2 border-b border-slate-50 dark:border-slate-850">
                    <span className="font-medium">Exam Cell</span>
                    <span>10:00 AM - 04:30 PM</span>
                  </li>
                  <li className="flex justify-between pb-2 border-b border-slate-50 dark:border-slate-850">
                    <span className="font-medium">Library desk</span>
                    <span>09:00 AM - 06:00 PM</span>
                  </li>
                  <li className="flex justify-between pb-2 border-b border-slate-50 dark:border-slate-850">
                    <span className="font-medium">Hostel Office</span>
                    <span>11:00 AM - 05:00 PM</span>
                  </li>
                  <li className="flex justify-between">
                    <span className="font-medium">Administration</span>
                    <span>10:00 AM - 05:00 PM</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
      <Footer />

      {/* QR Code Ticket Modal */}
      {activeTicket && (
        <QRModal 
          isOpen={isQRModalOpen} 
          onClose={() => setIsQRModalOpen(false)} 
          tokenNumber={activeTicket.tokenNumber} 
          officeName={activeTicket.office} 
        />
      )}
    </>
  );
};

export default StudentDashboard;
