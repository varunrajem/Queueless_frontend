import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { FiClock, FiActivity, FiMap, FiBell, FiZap, FiArrowRight, FiCheckCircle } from 'react-icons/fi';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const LandingPage = () => {
  const { user } = useAuth();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 100 } }
  };

  const features = [
    {
      icon: <FiClock className="h-6 w-6" />,
      title: 'Estimated Waiting Time',
      description: 'Know exactly how long you have to wait based on the average service speed, allowing you to utilize your time productively.'
    },
    {
      icon: <FiActivity className="h-6 w-6" />,
      title: 'Live Queue Tracking',
      description: 'Watch your position count down in real time. Refresh whenever you want or let our smart system update it automatically.'
    },
    {
      icon: <FiMap className="h-6 w-6" />,
      title: 'Multiple Offices',
      description: 'Join virtual queues for Fee Counter, Exam Cell, College Library, Hostel Office, or general Administration.'
    },
    {
      icon: <FiBell className="h-6 w-6" />,
      title: 'Smart Notifications',
      description: 'Receive alert updates directly in your browser when you have only a few students remaining ahead of you.'
    },
    {
      icon: <FiZap className="h-6 w-6" />,
      title: 'Real-Time Updates',
      description: 'Instant updates propagate across the network as soon as administrators call the next student in line.'
    }
  ];

  return (
    <>
      <Navbar />
      
      {/* Hero Section */}
      <section id="home" className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center py-20 px-4 overflow-hidden bg-gradient-to-b from-blue-50/50 via-white to-transparent dark:from-slate-950 dark:via-slate-900 dark:to-transparent transition-colors duration-200">
        
        {/* Glow Spheres */}
        <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-primary/10 rounded-full blur-3xl -z-10 animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/10 w-80 h-80 bg-accent/15 rounded-full blur-3xl -z-10 animate-pulse" style={{ animationDelay: '2s' }}></div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Hero Left Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="space-y-6 text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 dark:bg-primary/20 border border-primary/20 rounded-full text-xs font-semibold text-primary dark:text-primary-light">
              <span className="w-2 h-2 rounded-full bg-primary animate-ping"></span>
              Virtual Campus Queue System
            </div>
            
            <h1 className="font-outfit text-5xl sm:text-6xl font-extrabold tracking-tight text-secondary dark:text-white leading-[1.1]">
              Skip the <span className="gradient-text">Queue</span>.<br />
              Not Your <span className="gradient-text-purple">Lecture</span>.
            </h1>
            
            <p className="text-lg text-slate-600 dark:text-slate-350 max-w-lg mx-auto lg:mx-0">
              Join virtual queues, track your position in real time, and visit college offices only when it's your turn. Save 20-60 minutes on every transaction.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Link 
                to={user ? (user.role === 'admin' ? '/admin' : '/dashboard') : '/login'} 
                className="btn-primary w-full sm:w-auto"
              >
                Join Queue <FiArrowRight />
              </Link>
              <a 
                href="#features" 
                className="btn-secondary w-full sm:w-auto"
              >
                Learn More
              </a>
            </div>

            {/* Micro details */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-200/60 dark:border-slate-800/80 max-w-md mx-auto lg:mx-0">
              <div>
                <p className="text-2xl font-bold font-outfit text-primary">0 min</p>
                <p className="text-xs text-slate-500 dark:text-slate-450">Physical Wait Time</p>
              </div>
              <div>
                <p className="text-2xl font-bold font-outfit text-secondary dark:text-white">5+</p>
                <p className="text-xs text-slate-500 dark:text-slate-450">Active Offices</p>
              </div>
              <div>
                <p className="text-2xl font-bold font-outfit text-[#8B5CF6]">100%</p>
                <p className="text-xs text-slate-500 dark:text-slate-450">Virtual Tracker</p>
              </div>
            </div>
          </motion.div>

          {/* Hero Right: Interactive Dashboard Preview */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative lg:ml-6"
          >
            {/* Background design elements */}
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-accent/10 rounded-3xl blur-xl -z-10"></div>
            
            {/* Dashboard Mockup card */}
            <div className="bg-white dark:bg-darkCard rounded-3xl border border-slate-200/60 dark:border-slate-800 shadow-2xl p-6 md:p-8 relative">
              
              {/* Card Header */}
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-850 pb-4 mb-6">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-red-400"></div>
                  <div className="h-3 w-3 rounded-full bg-yellow-400"></div>
                  <div className="h-3 w-3 rounded-full bg-green-400"></div>
                </div>
                <span className="text-xs bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20 dark:text-emerald-400 px-2.5 py-1 rounded-md font-semibold tracking-wide uppercase">
                  Live Queue Tracker
                </span>
              </div>

              {/* Ticket UI Mockup */}
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-outfit text-sm font-semibold text-slate-500 dark:text-slate-400">Office Name</h3>
                    <p className="text-lg font-bold text-slate-800 dark:text-white mt-0.5">Exam Cell Counter</p>
                  </div>
                  <div className="bg-primary/5 dark:bg-primary/10 border border-primary/20 dark:border-primary-dark/30 rounded-xl px-4 py-2 text-right">
                    <p className="text-[10px] text-primary font-bold tracking-wider uppercase">Token</p>
                    <p className="text-xl font-extrabold text-primary font-outfit">EXM-109</p>
                  </div>
                </div>

                {/* Queue status wheel */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-850 rounded-2xl p-4 text-center">
                    <p className="text-xs text-slate-500 dark:text-slate-400">Current Position</p>
                    <p className="text-3xl font-extrabold font-outfit text-secondary dark:text-white mt-1">03</p>
                    <span className="text-[10px] font-semibold text-amber-500 bg-amber-50 dark:bg-amber-950/20 dark:text-amber-400 px-1.5 py-0.5 rounded mt-1.5 inline-block">
                      2 Students Ahead
                    </span>
                  </div>

                  <div className="bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-850 rounded-2xl p-4 text-center">
                    <p className="text-xs text-slate-500 dark:text-slate-400">Est. Wait Time</p>
                    <p className="text-3xl font-extrabold font-outfit text-primary mt-1">08 <span className="text-xs">Min</span></p>
                    <span className="text-[10px] font-semibold text-primary-light bg-primary/5 px-1.5 py-0.5 rounded mt-1.5 inline-block">
                      4 min / student
                    </span>
                  </div>
                </div>

                {/* Notification Badge Mockup */}
                <div className="p-3 bg-blue-50/80 dark:bg-slate-900/80 border border-blue-100 dark:border-slate-800 rounded-xl flex items-center gap-3">
                  <div className="h-8 w-8 bg-primary/10 text-primary flex items-center justify-center rounded-lg animate-bounce">
                    <FiBell />
                  </div>
                  <div className="text-left text-xs text-slate-700 dark:text-slate-350">
                    <p className="font-semibold">Status Update</p>
                    <p className="text-[11px] text-slate-550 mt-0.5">Please head to the office now! Only 2 students left ahead.</p>
                  </div>
                </div>

                {/* Mockup actions */}
                <div className="flex gap-2">
                  <div className="h-10 bg-rose-50 dark:bg-rose-950/20 border border-rose-150 rounded-xl flex-1 animate-pulse"></div>
                  <div className="h-10 bg-slate-900 dark:bg-slate-800 rounded-xl flex-1 animate-pulse"></div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 px-4 bg-white dark:bg-darkBg transition-colors duration-200">
        <div className="max-w-7xl mx-auto">
          
          {/* Section Header */}
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <h2 className="font-outfit text-3xl sm:text-4xl font-bold tracking-tight text-secondary dark:text-white">
              Revolutionizing Campus waiting system
            </h2>
            <p className="text-slate-650 dark:text-slate-350">
              QueueLess provides smart, automated tools for student ease and office efficiency, optimizing waiting cycles dynamically.
            </p>
          </div>

          {/* Features Grid */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {features.map((feature, index) => (
              <motion.div 
                key={index} 
                variants={itemVariants}
                className="interactive-card p-6 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="p-3 bg-primary/10 text-primary rounded-xl w-fit">
                    {feature.icon}
                  </div>
                  <h3 className="font-outfit text-lg font-bold text-secondary dark:text-white">{feature.title}</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-24 px-4 bg-[#F8FAFC] dark:bg-slate-900/40 transition-colors duration-200">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <h2 className="font-outfit text-3xl sm:text-4xl font-bold tracking-tight text-secondary dark:text-white">
              How It Works
            </h2>
            <p className="text-slate-650 dark:text-slate-350">
              Four simple steps to saving time. Just join virtually and walk in when it's your turn.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            
            {/* Connection line for desktop */}
            <div className="hidden md:block absolute top-1/2 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-primary to-accent -translate-y-12 -z-10 opacity-30"></div>

            {/* Step 1 */}
            <div className="text-center space-y-4 bg-white dark:bg-darkCard p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm">
              <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center font-bold text-lg mx-auto shadow-md shadow-primary/20">1</div>
              <h3 className="font-outfit font-bold text-secondary dark:text-white">Select Office</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">Log in and select the office you want to visit (Fee Counter, Library, etc.).</p>
            </div>

            {/* Step 2 */}
            <div className="text-center space-y-4 bg-white dark:bg-darkCard p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm">
              <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center font-bold text-lg mx-auto shadow-md shadow-primary/20">2</div>
              <h3 className="font-outfit font-bold text-secondary dark:text-white">Join Virtually</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">Click Join Queue. The system generates your unique Token and assigns your position.</p>
            </div>

            {/* Step 3 */}
            <div className="text-center space-y-4 bg-white dark:bg-darkCard p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm">
              <div className="w-12 h-12 bg-[#8B5CF6] text-white rounded-full flex items-center justify-center font-bold text-lg mx-auto shadow-md shadow-purple-500/20">3</div>
              <h3 className="font-outfit font-bold text-secondary dark:text-white">Track Position</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">Monitor your position and wait timer dynamically from anywhere on campus.</p>
            </div>

            {/* Step 4 */}
            <div className="text-center space-y-4 bg-white dark:bg-darkCard p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm">
              <div className="w-12 h-12 bg-emerald-500 text-white rounded-full flex items-center justify-center font-bold text-lg mx-auto shadow-md shadow-emerald-500/20">4</div>
              <h3 className="font-outfit font-bold text-secondary dark:text-white">Visit Office</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">Walk into the office when you receive a notification that your turn is active.</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-4 bg-white dark:bg-darkBg transition-colors duration-200">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* About Image Mockup */}
          <div className="space-y-4 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 rounded-3xl p-8 relative">
            <h3 className="font-outfit text-xl font-bold text-secondary dark:text-white flex items-center gap-2">
              <FiCheckCircle className="text-emerald-500" /> College Office Case Study
            </h3>
            <p className="text-sm text-slate-655 leading-relaxed">
              In traditional systems, a student spends an average of 42 minutes waiting in line at the Fee Office or Exam Cell. 
              This causes lost lectures, campus congestion, and administrative friction.
            </p>
            <div className="p-4 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900 rounded-2xl text-left">
              <p className="text-xs font-bold text-emerald-800 dark:text-emerald-400 uppercase tracking-wide">QueueLess Impact</p>
              <p className="text-sm text-emerald-700 dark:text-emerald-300 font-semibold mt-1">
                Reduces physical line occupancy by over 85% and redirects student wait time back to academic workspaces or libraries.
              </p>
            </div>
          </div>

          {/* About Text */}
          <div className="space-y-6">
            <h2 className="font-outfit text-3xl sm:text-4xl font-bold tracking-tight text-secondary dark:text-white">
              Bridging the gap between Campus Admin and Student Convenience
            </h2>
            <p className="text-slate-650 dark:text-slate-350 leading-relaxed">
              QueueLess was conceptualized by observing daily student queue trends. By introducing a smart scheduling algorithm, the app distributes office traffic evenly across working hours. 
            </p>
            <p className="text-slate-650 dark:text-slate-350 leading-relaxed">
              Administrators gain complete visibility through queue analytics, and students enjoy a premium virtual dashboard.
            </p>
            <Link 
              to="/register" 
              className="btn-primary w-fit"
            >
              Get Started Now
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default LandingPage;
