import { Link } from 'react-router-dom';
import { FiClock, FiMail, FiMapPin, FiPhone } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className="bg-secondary text-slate-400 dark:bg-secondary-dark border-t border-slate-800 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="p-2 bg-primary/20 text-primary rounded-xl">
                <FiClock className="h-5 w-5" />
              </div>
              <span className="font-outfit text-lg font-bold tracking-tight text-white">
                Queue<span className="text-primary">Less</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400">
              A Smart Virtual Queue Management System designed to eliminate physical waiting lines in college offices, making campus operations smoother and smarter.
            </p>
          </div>

          {/* Supported Offices */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Supported Offices</h3>
            <ul className="space-y-2 text-sm">
              <li>Fee Counter</li>
              <li>Exam Cell</li>
              <li>College Library</li>
              <li>Hostel Office</li>
              <li>Administration</li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="hover:text-primary transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-primary transition-colors">Login</Link>
              </li>
              <li>
                <Link to="/register" className="hover:text-primary transition-colors">Register</Link>
              </li>
            </ul>
          </div>

          {/* Contact / Help */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Support & Contact</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <FiMail className="text-primary" />
                <span>support@queueless.edu</span>
              </li>
              <li className="flex items-center gap-2">
                <FiPhone className="text-primary" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-2">
                <FiMapPin className="text-primary" />
                <span>Main Block, College Campus</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-800 text-center md:flex md:justify-between text-xs text-slate-500">
          <p>© {new Date().getFullYear()} QueueLess. All rights reserved.</p>
          <p className="mt-2 md:mt-0">Designed & Developed for College Campus Optimization.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
