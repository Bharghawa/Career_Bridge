import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Compass, LogOut, User, LayoutDashboard } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate('/'); };

  const navLinks = user
    ? [{ to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard }, { to: '/assessments', label: 'Assessments', icon: Compass }, { to: '/profile', label: 'Profile', icon: User }]
    : [{ to: '/#features', label: 'Features' }, { to: '/#how-it-works', label: 'How It Works' }, { to: '/#stats', label: 'Stats' }];

  const isDashboard = location.pathname.startsWith('/dashboard');
  if (isDashboard) return null;

  return (
    <motion.nav initial={{ y: -100 }} animate={{ y: 0 }} className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center">
              <Compass className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold gradient-text">CareerBridge</span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            {navLinks.map(link => (
              <Link key={link.to} to={link.to} className="text-gray-300 hover:text-white transition-colors text-sm font-medium">
                {link.label}
              </Link>
            ))}
            {user ? (
              <div className="flex items-center gap-3">
                <span className="text-sm text-gray-400">Hi, {user.name?.split(' ')[0]}</span>
                <button onClick={handleLogout} className="text-gray-400 hover:text-red-400 transition-colors"><LogOut className="w-4 h-4" /></button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link to="/login" className="gradient-btn-outline text-sm px-4 py-2">Login</Link>
                <Link to="/signup" className="gradient-btn text-sm px-4 py-2">Get Started</Link>
              </div>
            )}
          </div>

          <button className="md:hidden text-gray-300" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="md:hidden glass-strong mx-4 mb-4 overflow-hidden">
            <div className="p-4 space-y-3">
              {navLinks.map(link => (
                <Link key={link.to} to={link.to} onClick={() => setIsOpen(false)} className="block text-gray-300 hover:text-white py-2">{link.label}</Link>
              ))}
              {user ? (
                <button onClick={() => { handleLogout(); setIsOpen(false); }} className="text-red-400 py-2">Logout</button>
              ) : (
                <div className="flex gap-3 pt-2">
                  <Link to="/login" onClick={() => setIsOpen(false)} className="gradient-btn-outline text-sm px-4 py-2 flex-1 text-center">Login</Link>
                  <Link to="/signup" onClick={() => setIsOpen(false)} className="gradient-btn text-sm px-4 py-2 flex-1 text-center">Sign Up</Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
