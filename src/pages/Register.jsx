import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiUser, FiMail, FiLock, FiBookOpen, FiAward, FiAlertCircle, FiArrowRight } from 'react-icons/fi';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [department, setDepartment] = useState('');
  const [year, setYear] = useState('');
  const [role, setRole] = useState('student');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  const [error, setError] = useState(null);
  const [formLoading, setFormLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    // Validations
    if (!name || !email || !department || !year || !password || !confirmPassword) {
      setError('Please fill in all fields');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters long');
      return;
    }

    setFormLoading(true);
    const result = await register(name, email, password, confirmPassword, department, year, role);
    setFormLoading(false);

    if (result.success) {
      if (result.user.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/dashboard');
      }
    } else {
      setError(result.error || 'Registration failed');
    }
  };

  const departments = [
    'Computer Science & Engineering',
    'Information Technology',
    'Electronics & Communication',
    'Electrical Engineering',
    'Mechanical Engineering',
    'Civil Engineering',
    'Business Administration',
    'Basic Sciences & Humanities'
  ];

  return (
    <>
      <Navbar />
      <div className="flex-1 flex items-center justify-center py-16 px-4 bg-gradient-to-b from-blue-50/20 to-transparent dark:from-slate-950/20 dark:to-transparent">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-xl animate-fade-in"
        >
          {/* Header */}
          <div className="text-center mb-8">
            <h2 className="font-outfit text-3xl font-bold text-secondary dark:text-white">Create Your Account</h2>
            <p className="text-slate-500 dark:text-slate-400 mt-2">Join virtual queues from anywhere on campus instantly</p>
          </div>

          {/* Form Card */}
          <div className="bg-white dark:bg-darkCard p-8 rounded-3xl border border-slate-150 dark:border-slate-800 shadow-xl">
            
            {error && (
              <div className="mb-6 p-4 bg-rose-50 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-900 rounded-xl text-rose-600 dark:text-rose-400 text-sm flex items-start gap-3">
                <FiAlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
                <p>{error}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              
              {/* Name & Email in Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="form-label" htmlFor="name">Full Name</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-slate-450">
                      <FiUser />
                    </span>
                    <input
                      id="name"
                      type="text"
                      placeholder="John Doe"
                      className="form-input pl-11"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="form-label" htmlFor="email">Email Address</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-slate-450">
                      <FiMail />
                    </span>
                    <input
                      id="email"
                      type="email"
                      placeholder="johndoe@college.edu"
                      className="form-input pl-11"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Department & Year in Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                
                {/* Department dropdown */}
                <div className="sm:col-span-1">
                  <label className="form-label" htmlFor="department">Department</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-slate-450 pointer-events-none">
                      <FiBookOpen />
                    </span>
                    <select
                      id="department"
                      className="form-input pl-11 appearance-none bg-slate-50 dark:bg-slate-900"
                      value={department}
                      onChange={(e) => setDepartment(e.target.value)}
                      required
                    >
                      <option value="">Select Dept</option>
                      {departments.map((dept, index) => (
                        <option key={index} value={dept}>{dept.split(' ')[0]} {dept.split(' ')[1] || ''}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Year dropdown */}
                <div>
                  <label className="form-label" htmlFor="year">Year of Study</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-slate-450 pointer-events-none">
                      <FiAward />
                    </span>
                    <select
                      id="year"
                      className="form-input pl-11 appearance-none bg-slate-50 dark:bg-slate-900"
                      value={year}
                      onChange={(e) => setYear(e.target.value)}
                      required
                    >
                      <option value="">Select Year</option>
                      <option value="1">1st Year</option>
                      <option value="2">2nd Year</option>
                      <option value="3">3rd Year</option>
                      <option value="4">4th Year</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Passwords in Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="form-label" htmlFor="password">Password</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-slate-450">
                      <FiLock />
                    </span>
                    <input
                      id="password"
                      type="password"
                      placeholder="••••••••"
                      className="form-input pl-11"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="form-label" htmlFor="confirmPassword">Confirm Password</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-slate-450">
                      <FiLock />
                    </span>
                    <input
                      id="confirmPassword"
                      type="password"
                      placeholder="••••••••"
                      className="form-input pl-11"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={formLoading}
                className="btn-primary w-full py-3.5 mt-4"
              >
                {formLoading ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Creating account...
                  </span>
                ) : (
                  <>
                    Create Account & Get Started <FiArrowRight />
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Footer Link */}
          <p className="text-center text-sm text-slate-500 dark:text-slate-400 mt-6">
            Already have an account?{' '}
            <Link to="/login" className="text-primary hover:underline font-semibold">
              Sign in here
            </Link>
          </p>
        </motion.div>
      </div>
      <Footer />
    </>
  );
};

export default Register;
