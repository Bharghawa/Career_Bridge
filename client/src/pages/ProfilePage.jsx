import { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Mail, GraduationCap, BookOpen, Target, Save, ChevronRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/common/Navbar';
import FloatingOrbs from '../components/common/FloatingOrbs';
import { tests } from '../data/staticData';
import { getScoreLevel } from '../utils/helpers';

const interestOptions = ['Software Development', 'Web Development', 'Data Science', 'Machine Learning', 'Cybersecurity', 'Cloud Computing', 'Mobile Development', 'DevOps', 'Product Management', 'UI/UX Design'];

export default function ProfilePage() {
  const { user, updateUser, isDemo, results: storedResults } = useAuth();

  const [profile, setProfile] = useState({
    name: user?.name || '',
    college: user?.college || '',
    branch: user?.branch || '',
    year: user?.year || '',
    careerGoal: user?.careerGoal || '',
    interests: user?.interests || [],
  });
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    updateUser(profile);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const toggleInterest = (interest) => {
    setProfile(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }));
  };

  return (
    <div className="min-h-screen bg-gray-950 relative">
      <FloatingOrbs />
      <Navbar />
      <div className="max-w-3xl mx-auto px-4 pt-24 pb-12 relative z-10">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-2xl font-bold text-white mb-1">Your <span className="gradient-text">Profile</span></h1>
          <p className="text-gray-400 text-sm mb-8">Manage your profile and view assessment history</p>

          {/* Profile Form */}
          <div className="glass-strong p-6 mb-6">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2"><User className="w-5 h-5 text-indigo-400" /> Personal Info</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                { label: 'Full Name', key: 'name', icon: User, ph: 'John Doe' },
                { label: 'College', key: 'college', icon: GraduationCap, ph: 'IIT Hyderabad' },
                { label: 'Branch', key: 'branch', icon: BookOpen, ph: 'Computer Science' },
                { label: 'Year', key: 'year', icon: GraduationCap, ph: '3rd Year' },
              ].map(f => (
                <div key={f.key}>
                  <label className="text-xs text-gray-400 mb-1 block">{f.label}</label>
                  <input type="text" value={profile[f.key]} onChange={e => setProfile(prev => ({ ...prev, [f.key]: e.target.value }))}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm placeholder-gray-600 focus:border-indigo-500 focus:outline-none"
                    placeholder={f.ph} />
                </div>
              ))}
            </div>
            <div className="mt-4">
              <label className="text-xs text-gray-400 mb-1 block">Career Goal</label>
              <input type="text" value={profile.careerGoal} onChange={e => setProfile(prev => ({ ...prev, careerGoal: e.target.value }))}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm placeholder-gray-600 focus:border-indigo-500 focus:outline-none"
                placeholder="E.g., Full Stack Developer at a product company" />
            </div>
          </div>

          {/* Interests */}
          <div className="glass-strong p-6 mb-6">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2"><Target className="w-5 h-5 text-purple-400" /> Interests</h3>
            <div className="flex flex-wrap gap-2">
              {interestOptions.map(interest => (
                <button key={interest} onClick={() => toggleInterest(interest)}
                  className={`px-3 py-1.5 rounded-full text-sm transition-all ${
                    profile.interests.includes(interest)
                      ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30'
                      : 'glass text-gray-400 hover:text-white'}`}>
                  {interest}
                </button>
              ))}
            </div>
          </div>

          {/* Save */}
          <button onClick={handleSave} className="gradient-btn px-6 py-3 flex items-center gap-2 mb-8">
            <Save className="w-4 h-4" /> {saved ? 'Saved! ✓' : 'Save Profile'}
          </button>

          {/* Test History */}
          <div className="glass-strong p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Assessment History</h3>
            {Object.keys(storedResults).length === 0 ? (
              <p className="text-gray-500 text-sm">No assessments completed yet.</p>
            ) : (
              <div className="space-y-2">
                {Object.entries(storedResults).map(([testId, result]) => {
                  const test = tests.find(t => t.testId === testId);
                  const { color, level } = getScoreLevel(result.percentage);
                  return (
                    <div key={testId} className="flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-all">
                      <div className="flex items-center gap-3">
                        <span className="text-xl">{test?.icon || '📝'}</span>
                        <div>
                          <p className="text-sm font-medium text-white">{result.testName || test?.name}</p>
                          <p className="text-xs text-gray-500">{result.timestamp ? new Date(result.timestamp).toLocaleDateString() : 'Recently'}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className={`text-lg font-bold ${color}`}>{result.percentage}%</p>
                        <p className="text-xs text-gray-500">{level}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
