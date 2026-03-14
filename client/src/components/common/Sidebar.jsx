import { NavLink, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LayoutDashboard, Target, TrendingUp, Building2, Map, User, LogOut, Compass, ChevronLeft, Brain } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const links = [
  { to: '/dashboard', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/dashboard/careers', label: 'Career Paths', icon: Target },
  { to: '/dashboard/ml-insights', label: 'ML Insights', icon: Brain },
  { to: '/dashboard/skill-gaps', label: 'Skill Gaps', icon: TrendingUp },
  { to: '/dashboard/placements', label: 'Placements', icon: Building2 },
  { to: '/dashboard/roadmap', label: 'Roadmap', icon: Map },
  { to: '/profile', label: 'Profile', icon: User },
];

export default function Sidebar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <motion.aside initial={{ x: -280 }} animate={{ x: 0 }} className="fixed left-0 top-0 bottom-0 w-64 glass border-r border-white/10 z-40 flex flex-col">
      <div className="p-5 border-b border-white/10">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center">
            <Compass className="w-5 h-5 text-white" />
          </div>
          <span className="text-lg font-bold gradient-text">CareerBridge</span>
        </div>
      </div>

      <div className="p-4 border-b border-white/10">
        <div className="glass-card p-3">
          <p className="text-sm font-medium text-white">{user?.name || 'Student'}</p>
          <p className="text-xs text-gray-400 mt-0.5">{user?.email || 'student@careerbridge.com'}</p>
        </div>
      </div>

      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        {links.map(link => (
          <NavLink key={link.to} to={link.to} end={link.end}
            className={({ isActive }) => `flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${isActive ? 'bg-gradient-to-r from-indigo-500/20 to-purple-500/20 text-white border border-indigo-500/30' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}>
            <link.icon className="w-4 h-4" />
            {link.label}
          </NavLink>
        ))}
        <NavLink to="/assessments"
          className={({ isActive }) => `flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${isActive ? 'bg-gradient-to-r from-indigo-500/20 to-purple-500/20 text-white border border-indigo-500/30' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}>
          <Target className="w-4 h-4" />
          Take Assessment
        </NavLink>
      </nav>

      <div className="p-3 border-t border-white/10 space-y-1">
        <button onClick={() => navigate('/')} className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-gray-400 hover:text-white hover:bg-white/5 transition-all w-full">
          <ChevronLeft className="w-4 h-4" /> Back to Home
        </button>
        <button onClick={() => { logout(); navigate('/'); }} className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-all w-full">
          <LogOut className="w-4 h-4" /> Logout
        </button>
      </div>
    </motion.aside>
  );
}
