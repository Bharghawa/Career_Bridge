import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp, Building2, TrendingUp, AlertTriangle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { careers } from '../data/staticData';
import { getCareerRecommendations, formatSalary } from '../utils/helpers';

export default function CareersPage() {
  const { user, results: storedResults } = useAuth();
  const [expanded, setExpanded] = useState(null);

  const recommendations = useMemo(() => {
    return getCareerRecommendations(storedResults, careers, user?.interests || []);
  }, [storedResults, user]);

  return (
    <div className="max-w-4xl">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-white mb-1">Career <span className="gradient-text">Recommendations</span></h1>
        <p className="text-gray-400 text-sm mb-8">Personalized career paths based on your assessment scores and interests</p>

        <div className="space-y-4">
          {recommendations.map((career, i) => {
            const isExpanded = expanded === career.careerId;
            const matchColor = career.matchScore >= 70 ? 'text-green-400 bg-green-500/10 border-green-500/30' : career.matchScore >= 40 ? 'text-yellow-400 bg-yellow-500/10 border-yellow-500/30' : 'text-gray-400 bg-gray-500/10 border-gray-500/30';

            return (
              <motion.div key={career.careerId} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                className="glass-card p-0 overflow-hidden">
                <button onClick={() => setExpanded(isExpanded ? null : career.careerId)}
                  className="w-full p-5 flex items-center justify-between hover:bg-white/5 transition-colors">
                  <div className="flex items-center gap-4">
                    <span className="text-3xl">{career.icon}</span>
                    <div className="text-left">
                      <h3 className="text-lg font-bold text-white">{career.title}</h3>
                      <div className="flex items-center gap-3 mt-1 flex-wrap">
                        <span className={`text-xs px-2 py-0.5 rounded-full border ${matchColor} font-medium`}>{career.matchScore}% Match</span>
                        <span className={`text-xs px-2 py-0.5 rounded-full ${career.demandLevel === 'High' ? 'bg-green-500/10 text-green-400' : 'bg-yellow-500/10 text-yellow-400'}`}>
                          {career.demandLevel} Demand
                        </span>
                        <span className="text-xs text-gray-500">{formatSalary(career.salaryRange.min)} - {formatSalary(career.salaryRange.max)}</span>
                      </div>
                    </div>
                  </div>
                  {isExpanded ? <ChevronUp className="w-5 h-5 text-gray-400" /> : <ChevronDown className="w-5 h-5 text-gray-400" />}
                </button>

                <AnimatePresence>
                  {isExpanded && (
                    <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden">
                      <div className="px-5 pb-5 space-y-5 border-t border-white/10 pt-5">
                        <p className="text-sm text-gray-300">{career.description}</p>

                        {/* Required Skills */}
                        <div>
                          <h4 className="text-sm font-semibold text-white mb-3 flex items-center gap-2"><TrendingUp className="w-4 h-4 text-indigo-400" /> Required Skills</h4>
                          <div className="space-y-2">
                            {career.requiredSkills.map(rs => {
                              const result = storedResults[rs.testId];
                              const current = result?.percentage || 0;
                              const met = current >= rs.minScore;
                              return (
                                <div key={rs.skill} className="flex items-center gap-3">
                                  <span className="text-xs text-gray-400 w-20 shrink-0">{rs.skill}</span>
                                  <div className="flex-1 h-2 bg-white/5 rounded-full overflow-hidden">
                                    <div className={`h-full rounded-full transition-all ${met ? 'bg-green-500' : 'bg-orange-500'}`} style={{ width: `${Math.min(100, (current / rs.minScore) * 100)}%` }} />
                                  </div>
                                  <span className={`text-xs font-mono ${met ? 'text-green-400' : 'text-orange-400'}`}>{current}%/{rs.minScore}%</span>
                                </div>
                              );
                            })}
                          </div>
                        </div>

                        {/* Skill Gaps */}
                        {career.gaps.length > 0 && (
                          <div>
                            <h4 className="text-sm font-semibold text-white mb-2 flex items-center gap-2"><AlertTriangle className="w-4 h-4 text-orange-400" /> Skill Gaps</h4>
                            <div className="flex flex-wrap gap-2">
                              {career.gaps.map(g => (
                                <span key={g.skill} className="text-xs px-3 py-1 rounded-full bg-orange-500/10 text-orange-400 border border-orange-500/20">
                                  {g.skill}: need {g.gap}% more
                                </span>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Top Companies */}
                        <div>
                          <h4 className="text-sm font-semibold text-white mb-2 flex items-center gap-2"><Building2 className="w-4 h-4 text-purple-400" /> Top Hiring Companies</h4>
                          <div className="flex flex-wrap gap-2">
                            {career.companies.map(c => (
                              <span key={c} className="text-xs px-3 py-1    rounded-full glass text-gray-300">{c}</span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
