import React from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { HeartPulse, Menu, X, User, CalendarDays, Shield } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { LiveChat } from './LiveChat';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../lib/utils';

export function Layout() {
  const { isLoggedIn } = useAppContext();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const location = useLocation();

  const links = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Departments', path: '/departments' },
    { name: 'Doctors', path: '/doctors' },
    { name: 'Blog', path: '/blog' },
  ];

  // Close mobile menu on route change
  React.useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col font-sans bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors duration-200">
      <header className="sticky top-0 z-40 bg-white/80 dark:bg-gray-950/80 backdrop-blur-xl border-b border-gray-100 dark:border-gray-800 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="bg-blue-600 p-2.5 rounded-xl text-white group-hover:bg-blue-700 group-hover:scale-105 transition-all shadow-md shadow-blue-500/20">
              <HeartPulse size={24} />
            </div>
            <span className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white font-display">
              Medicare
            </span>
          </Link>
          
          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold">
            {links.map((link) => (
              <Link 
                key={link.path} 
                to={link.path}
                className={cn(
                  "hover:text-blue-600 dark:hover:text-blue-400 transition-colors relative py-2",
                  location.pathname === link.path ? "text-blue-600 dark:text-blue-400" : "text-gray-600 dark:text-gray-300"
                )}
              >
                {link.name}
                {location.pathname === link.path && (
                  <motion.div 
                    layoutId="active-nav"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 dark:bg-blue-400 rounded-t-full"
                  />
                )}
              </Link>
            ))}
            
            <div className="h-8 w-px bg-gray-200 dark:bg-gray-800 mx-2" />
            
            <div className="flex items-center gap-2">
              <Link 
                to="/portal"
                className="flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition bg-transparent hover:bg-gray-50 dark:hover:bg-gray-800 px-3 py-2 rounded-xl"
                id="portal-nav-btn"
                title="Patient Login"
              >
                <User size={20} />
                <span className="hidden lg:inline">{isLoggedIn ? "Portal" : "Patient Login"}</span>
              </Link>
              
              <Link 
                to="/admin"
                className="flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 transition bg-transparent hover:bg-gray-50 dark:hover:bg-gray-800 px-3 py-2 rounded-xl"
                title="Admin Login"
              >
                <Shield size={20} />
                <span className="hidden lg:inline">Admin</span>
              </Link>
            </div>

            <Link 
              to="/book"
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-full transition-all text-sm font-bold shadow-md hover:shadow-lg shadow-blue-500/20"
              id="book-nav-btn"
            >
              <CalendarDays size={18} />
              Book
            </Link>
          </nav>
          
          {/* Mobile Menu Toggle */}
          <div className="flex md:hidden items-center gap-4">
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 overflow-hidden shadow-lg"
          >
            <nav className="flex flex-col px-6 py-6 gap-6">
              {links.map((link) => (
                <Link 
                  key={link.path} 
                  to={link.path}
                  className="font-semibold text-lg text-gray-800 dark:text-gray-200"
                >
                  {link.name}
                </Link>
              ))}
              <div className="h-px bg-gray-100 dark:bg-gray-800 my-2" />
              <Link 
                to="/portal"
                className="font-semibold text-lg text-gray-800 dark:text-gray-200 flex items-center gap-3"
              >
                <div className="bg-gray-100 dark:bg-gray-800 p-2.5 rounded-full text-blue-600">
                  <User size={20} />
                </div>
                {isLoggedIn ? "My Portal" : "Patient Login"}
              </Link>
              <Link 
                to="/admin"
                className="font-semibold text-lg text-gray-800 dark:text-gray-200 flex items-center gap-3"
              >
                <div className="bg-gray-100 dark:bg-gray-800 p-2.5 rounded-full text-purple-600">
                  <Shield size={20} />
                </div>
                Admin Login
              </Link>
              <Link to="/book" className="text-center flex justify-center items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-4 rounded-xl transition font-bold mt-4 shadow-md shadow-blue-500/20">
                <CalendarDays size={20} />
                Book Appointment
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="flex-1 flex flex-col relative w-full">
        <Outlet />
      </main>

      <footer className="bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 py-16 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all">
            <div className="bg-gray-200 dark:bg-gray-800 p-2 rounded-lg text-gray-600 dark:text-gray-300">
              <HeartPulse size={24} />
            </div>
            <span className="text-xl font-bold tracking-tight text-gray-900 dark:text-white font-display">
              Medicare
            </span>
          </div>
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
            © 2026 Medicare Hospital. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm font-medium">
            <Link to="#" className="text-gray-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Privacy Policy</Link>
            <Link to="#" className="text-gray-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Terms of Service</Link>
          </div>
        </div>
      </footer>
      
      <LiveChat />
    </div>
  );
}
