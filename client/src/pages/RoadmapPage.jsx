import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Circle, ChevronDown, ChevronUp, ExternalLink, BookOpen } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { careers, roadmapTopics } from '../data/staticData';
import { getCareerRecommendations } from '../utils/helpers';

export default function RoadmapPage() {
  const { user, results: storedResults } = useAuth();
  const [selectedCareer, setSelectedCareer] = useState(null);
  const [expandedStep, setExpandedStep] = useState(null);
  const [completedTopics, setCompletedTopics] = useState(() =>
    JSON.parse(localStorage.getItem('cb_roadmap_topics') || '{}')
  );

  const recommendations = useMemo(() => {
    return getCareerRecommendations(storedResults, careers, user?.interests || []);
  }, [storedResults, user]);

  const career = selectedCareer
    ? careers.find(c => c.careerId === selectedCareer)
    : recommendations[0] || careers[0];

  const topics = career ? (roadmapTopics[career.careerId] || {}) : {};

  const toggleTopic = (topicId) => {
    setCompletedTopics(prev => {
      const updated = { ...prev, [topicId]: !prev[topicId] };
      localStorage.setItem('cb_roadmap_topics', JSON.stringify(updated));
      return updated;
    });
  };

  // Calculate progress based on sub-topics
  const { totalTopics, completedCount, progress, stepProgress } = useMemo(() => {
    let total = 0, done = 0;
    const perStep = {};
    if (career?.roadmap) {
      career.roadmap.forEach(step => {
        const stepTopics = topics[step.step] || [];
        const stepDone = stepTopics.filter(t => completedTopics[t.id]).length;
        total += stepTopics.length;
        done += stepDone;
        perStep[step.step] = { total: stepTopics.length, done: stepDone };
      });
    }
    return { totalTopics: total, completedCount: done, progress: total > 0 ? Math.round((done / total) * 100) : 0, stepProgress: perStep };
  }, [career, topics, completedTopics]);

  return (
    <div className="max-w-4xl">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-white mb-1">Career <span className="gradient-text">Roadmap</span></h1>
        <p className="text-gray-400 text-sm mb-8">Follow a step-by-step path — learn each sub-topic and mark it complete</p>

        {/* Career Selector */}
        <div className="flex flex-wrap gap-2 mb-8">
          {recommendations.slice(0, 6).map(c => (
            <button key={c.careerId} onClick={() => { setSelectedCareer(c.careerId); setExpandedStep(null); }}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all flex items-center gap-2 ${
                career?.careerId === c.careerId
                  ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white'
                  : 'glass text-gray-400 hover:text-white'}`}>
              <span>{c.icon}</span> {c.title}
            </button>
          ))}
        </div>

        {career && (
          <div>
            {/* Progress Header */}
            <div className="glass-strong p-6 mb-8">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h2 className="text-xl font-bold text-white">{career.icon} {career.title} Roadmap</h2>
                  <p className="text-sm text-gray-400 mt-1">{completedCount} of {totalTopics} topics completed</p>
                </div>
                <div className="text-right">
                  <p className="text-3xl font-black gradient-text">{progress}%</p>
                  <p className="text-xs text-gray-400">complete</p>
                </div>
              </div>
              <div className="h-3 bg-white/5 rounded-full overflow-hidden">
                <motion.div className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-full"
                  animate={{ width: `${progress}%` }} transition={{ duration: 0.5 }} />
              </div>
            </div>

            {/* Roadmap Steps */}
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-indigo-500/50 via-purple-500/50 to-pink-500/50" />

              <div className="space-y-4">
                {career.roadmap.map((step, i) => {
                  const stepTopics = topics[step.step] || [];
                  const sp = stepProgress[step.step] || { total: 0, done: 0 };
                  const isStepDone = sp.total > 0 && sp.done === sp.total;
                  const isExpanded = expandedStep === step.step;
                  const stepPercent = sp.total > 0 ? Math.round((sp.done / sp.total) * 100) : 0;

                  return (
                    <motion.div key={step.step} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08 }}
                      className="relative flex gap-4 pl-2">
                      {/* Timeline Dot */}
                      <div className={`relative z-10 w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                        isStepDone
                          ? 'bg-gradient-to-r from-green-400 to-emerald-500 shadow-lg shadow-green-500/25'
                          : sp.done > 0
                          ? 'bg-gradient-to-r from-indigo-500 to-purple-500 shadow-lg shadow-indigo-500/25'
                          : 'bg-gray-800 border-2 border-gray-600'}`}>
                        {isStepDone ? <CheckCircle2 className="w-5 h-5 text-white" /> : <span className="text-xs font-bold text-white">{step.step}</span>}
                      </div>

                      {/* Step Card */}
                      <div className={`flex-1 glass-card mb-0 p-0 overflow-hidden transition-all duration-300 ${isStepDone ? 'border-green-500/20' : ''}`}>
                        <button onClick={() => setExpandedStep(isExpanded ? null : step.step)}
                          className="w-full p-4 flex items-center justify-between hover:bg-white/5 transition-colors text-left">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <p className="text-xs text-gray-500">Step {step.step}</p>
                              {isStepDone && <span className="text-[10px] px-2 py-0.5 rounded-full bg-green-500/20 text-green-400 border border-green-500/30">Completed</span>}
                              {!isStepDone && sp.done > 0 && <span className="text-[10px] px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">{sp.done}/{sp.total}</span>}
                            </div>
                            <h4 className={`font-semibold ${isStepDone ? 'text-green-400' : 'text-white'}`}>{step.title}</h4>
                            <p className="text-sm text-gray-400 mt-0.5">{step.description}</p>
                            {/* Mini progress bar */}
                            {sp.total > 0 && (
                              <div className="h-1.5 bg-white/5 rounded-full overflow-hidden mt-2 max-w-[200px]">
                                <div className={`h-full rounded-full transition-all duration-500 ${isStepDone ? 'bg-green-500' : 'bg-indigo-500'}`}
                                  style={{ width: `${stepPercent}%` }} />
                              </div>
                            )}
                          </div>
                          <div className="flex items-center gap-2 ml-4 shrink-0">
                            <span className="text-xs text-gray-500">{stepTopics.length} topics</span>
                            {isExpanded ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
                          </div>
                        </button>

                        {/* Expanded Sub-topics */}
                        <AnimatePresence>
                          {isExpanded && stepTopics.length > 0 && (
                            <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden">
                              <div className="border-t border-white/10 px-4 pb-4 pt-3 space-y-2">
                                <p className="text-xs text-gray-500 mb-2 flex items-center gap-1"><BookOpen className="w-3 h-3" /> Learn each topic and mark it complete</p>
                                {stepTopics.map(topic => {
                                  const isDone = completedTopics[topic.id];
                                  return (
                                    <div key={topic.id} className={`flex items-center gap-3 p-3 rounded-xl transition-all duration-200 ${isDone ? 'bg-green-500/5 border border-green-500/20' : 'bg-white/5 border border-transparent hover:border-white/10'}`}>
                                      <button onClick={() => toggleTopic(topic.id)}
                                        className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-all ${
                                          isDone
                                            ? 'bg-green-500 text-white'
                                            : 'border-2 border-gray-600 hover:border-indigo-500'}`}>
                                        {isDone ? <CheckCircle2 className="w-4 h-4" /> : <Circle className="w-4 h-4 text-gray-600" />}
                                      </button>
                                      <span className={`flex-1 text-sm ${isDone ? 'text-green-400 line-through opacity-75' : 'text-white'}`}>{topic.title}</span>
                                      <a href={topic.link} target="_blank" rel="noopener noreferrer"
                                        className="flex items-center gap-1 text-xs px-3 py-1.5 rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 hover:bg-indigo-500/20 hover:text-indigo-300 transition-all shrink-0">
                                        Learn <ExternalLink className="w-3 h-3" />
                                      </a>
                                    </div>
                                  );
                                })}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
