import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, BookOpen, ChevronRight, ArrowLeft, Filter } from 'lucide-react';
import { tests } from '../data/staticData';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/common/Navbar';
import FloatingOrbs from '../components/common/FloatingOrbs';

export default function AssessmentsPage() {
  const [filter, setFilter] = useState('All');
  const { user } = useAuth();
  const navigate = useNavigate();
  const categories = ['All', 'Technical', 'Aptitude', 'Behavioral'];
  const filtered = filter === 'All' ? tests : tests.filter(t => t.category === filter);

  return (
    <div className="min-h-screen bg-gray-950 relative">
      <FloatingOrbs />
      <Navbar />
      <div className="max-w-6xl mx-auto px-4 pt-24 pb-12 relative z-10">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <Link to={user ? '/dashboard' : '/'} className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-6 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back
          </Link>
          <h1 className="text-3xl sm:text-4xl font-bold mb-2">Skill <span className="gradient-text">Assessments</span></h1>
          <p className="text-gray-400 mb-8">Test your knowledge across 10 skill areas. Each test has MCQs with scoring (+4 correct, -1 wrong).</p>

          <div className="flex items-center gap-2 mb-8 flex-wrap">
            <Filter className="w-4 h-4 text-gray-500" />
            {categories.map(c => (
              <button key={c} onClick={() => setFilter(c)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${filter === c ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white' : 'glass text-gray-400 hover:text-white'}`}>
                {c}
              </button>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((test, i) => (
              <motion.div key={test.testId} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                className="glass-card group hover:border-indigo-500/30 cursor-pointer"
                onClick={() => user ? navigate(`/assessment/${test.testId}`) : navigate('/login')}>
                <div className="flex items-start justify-between mb-4">
                  <span className="text-3xl">{test.icon}</span>
                  <span className={`text-xs px-2 py-1 rounded-full ${test.category === 'Technical' ? 'bg-blue-500/20 text-blue-300' : test.category === 'Aptitude' ? 'bg-purple-500/20 text-purple-300' : 'bg-green-500/20 text-green-300'}`}>
                    {test.category}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-indigo-300 transition-colors">{test.name}</h3>
                <p className="text-gray-400 text-sm mb-4 line-clamp-2">{test.description}</p>
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1"><BookOpen className="w-3 h-3" /> {test.totalQuestions} Qs</span>
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {test.duration} min</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-gray-600 group-hover:text-indigo-400 transition-colors" />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
