import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Brain, Sparkles, TrendingUp, Target, Zap, BarChart3, Layers, IndianRupee, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { tests } from '../data/staticData';
import { formatSalary, getScoreLevel } from '../utils/helpers';
import { predictCareer, predictScores, clusterSkills, predictSalary, getLearningPriority } from '../utils/mlEngine';

export default function MLInsightsPage() {
  const { results: storedResults } = useAuth();
  const completedTests = Object.keys(storedResults).length;
  const [activeTab, setActiveTab] = useState('prediction');

  const careerPredictions = useMemo(() => predictCareer(storedResults), [storedResults]);
  const scorePredictions = useMemo(() => predictScores(storedResults), [storedResults]);
  const skillClusters = useMemo(() => clusterSkills(storedResults), [storedResults]);
  const topPrediction = careerPredictions[0];
  const salaryPred = useMemo(() => topPrediction ? predictSalary(storedResults, topPrediction.careerId) : null, [storedResults, topPrediction]);
  const learningPriorities = useMemo(() => {
    const topIds = careerPredictions.slice(0, 3).map(p => p.careerId);
    return getLearningPriority(storedResults, topIds);
  }, [storedResults, careerPredictions]);

  const tabs = [
    { id: 'prediction', label: 'Career Prediction', icon: Target },
    { id: 'scores', label: 'Score Prediction', icon: TrendingUp },
    { id: 'clusters', label: 'Skill Clusters', icon: Layers },
    { id: 'priority', label: 'Learning Priority', icon: Zap },
  ];

  if (completedTests < 2) {
    return (
      <div className="max-w-4xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-2xl font-bold text-white mb-1">ML <span className="gradient-text">Insights</span></h1>
          <div className="glass-strong p-12 text-center mt-8">
            <Brain className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">Need more data</h3>
            <p className="text-gray-400 text-sm mb-6">Complete at least 2 assessments for ML predictions to work</p>
            <Link to="/assessments" className="gradient-btn px-6 py-3 inline-flex items-center gap-2">
              <Zap className="w-4 h-4" /> Take Assessment
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center gap-3 mb-1">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
            <Brain className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-white">ML <span className="gradient-text">Insights</span></h1>
        </div>
        <p className="text-gray-400 text-sm mb-6 ml-11">Machine learning-powered career predictions and skill analysis</p>

        {/* Algorithm Info Banner */}
        <div className="glass p-4 mb-6 flex items-start gap-3 border border-purple-500/20">
          <Sparkles className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" />
          <div>
            <p className="text-sm text-gray-300">
              <span className="text-purple-400 font-semibold">Algorithms used:</span> k-Nearest Neighbors (career classification),
              Weighted k-NN Regression (score prediction), K-Means Clustering (skill grouping),
              Correlation-based Analysis (learning priority)
            </p>
            <p className="text-xs text-gray-500 mt-1">Trained on {5 * 9 + 12 * 10}+ data points from user profiles and career archetypes</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-8 flex-wrap">
          {tabs.map(tab => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all flex items-center gap-2 ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
                  : 'glass text-gray-400 hover:text-white'}`}>
              <tab.icon className="w-4 h-4" /> {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === 'prediction' && (
          <motion.div key="prediction" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
            {/* Top Prediction Hero */}
            {topPrediction && (
              <div className="glass-strong p-6 border border-purple-500/20">
                <div className="flex items-center gap-2 mb-4">
                  <Target className="w-5 h-5 text-purple-400" />
                  <h3 className="text-lg font-semibold text-white">k-NN Career Prediction</h3>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-400 border border-purple-500/30 ml-auto">k=7</span>
                </div>
                <div className="flex items-center gap-6">
                  <span className="text-5xl">{topPrediction.career.icon}</span>
                  <div>
                    <h2 className="text-2xl font-bold text-white">{topPrediction.career.title}</h2>
                    <p className="text-sm text-gray-400 mt-1">{topPrediction.career.description}</p>
                    <div className="flex items-center gap-4 mt-3">
                      <span className="text-sm font-bold text-purple-400">{topPrediction.confidence}% confidence</span>
                      {salaryPred && (
                        <span className="text-xs text-gray-400 flex items-center gap-1">
                          <IndianRupee className="w-3 h-3" /> Est: {formatSalary(salaryPred.estimated)}/yr
                          <span className="text-gray-600">({salaryPred.percentile}th percentile)</span>
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                {/* Confidence bar */}
                <div className="mt-4">
                  <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                    <motion.div className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"
                      initial={{ width: 0 }} animate={{ width: `${topPrediction.confidence}%` }} transition={{ duration: 1, delay: 0.3 }} />
                  </div>
                </div>
              </div>
            )}

            {/* All Predictions */}
            <div>
              <h4 className="text-sm font-semibold text-white mb-3">All Predictions (ranked by confidence)</h4>
              <div className="space-y-2">
                {careerPredictions.slice(0, 6).map((pred, i) => (
                  <motion.div key={pred.careerId} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08 }}
                    className="flex items-center gap-4 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-all">
                    <span className="text-xl w-8 text-center">{pred.career.icon}</span>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-white">{pred.career.title}</p>
                      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden mt-1.5 max-w-[200px]">
                        <div className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full" style={{ width: `${pred.confidence}%` }} />
                      </div>
                    </div>
                    <span className={`text-sm font-bold ${pred.confidence >= 20 ? 'text-purple-400' : 'text-gray-500'}`}>{pred.confidence}%</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'scores' && (
          <motion.div key="scores" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-5 h-5 text-cyan-400" />
              <h3 className="text-lg font-semibold text-white">Predicted Scores for Untaken Tests</h3>
            </div>
            <p className="text-xs text-gray-500 mb-4">Using weighted k-NN regression on your completed test scores to predict performance on tests you haven&apos;t taken yet</p>

            {scorePredictions.length === 0 ? (
              <div className="glass-strong p-8 text-center">
                <span className="text-4xl block mb-3">🎯</span>
                <p className="text-white font-semibold">All tests completed!</p>
                <p className="text-gray-400 text-sm mt-1">No predictions needed — you&apos;ve taken every assessment</p>
              </div>
            ) : (
              <div className="space-y-3">
                {scorePredictions.map((pred, i) => {
                  const { color, level } = getScoreLevel(pred.predicted);
                  return (
                    <motion.div key={pred.testId} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                      className="glass-card">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">{pred.test?.icon || '📝'}</span>
                          <div>
                            <p className="text-sm font-semibold text-white">{pred.test?.name}</p>
                            <div className="flex items-center gap-2 mt-1">
                              <span className="text-[10px] px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                                {pred.method === 'knn-regression' ? 'k-NN Regression' : 'Average Fallback'}
                              </span>
                              <span className="text-xs text-gray-500">{pred.confidence}% confidence</span>
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className={`text-2xl font-bold ${color}`}>{pred.predicted}%</p>
                          <p className="text-xs text-gray-500">{level}</p>
                        </div>
                      </div>
                      <div className="mt-3 h-2 bg-white/5 rounded-full overflow-hidden">
                        <motion.div className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-blue-500"
                          initial={{ width: 0 }} animate={{ width: `${pred.predicted}%` }} transition={{ duration: 0.8, delay: i * 0.1 }} />
                      </div>
                      <div className="flex justify-end mt-2">
                        <Link to={`/assessment/${pred.testId}`} className="text-xs text-cyan-400 hover:text-cyan-300 flex items-center gap-1">
                          Take this test to verify <ArrowRight className="w-3 h-3" />
                        </Link>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </motion.div>
        )}

        {activeTab === 'clusters' && (
          <motion.div key="clusters" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
            <div className="flex items-center gap-2 mb-2">
              <Layers className="w-5 h-5 text-emerald-400" />
              <h3 className="text-lg font-semibold text-white">K-Means Skill Clustering</h3>
            </div>
            <p className="text-xs text-gray-500 mb-4">Your skills are clustered into 3 groups using K-Means (k=3) based on assessment scores</p>

            {skillClusters.clusters.length === 0 ? (
              <div className="glass-strong p-8 text-center">
                <p className="text-white">Take at least 3 assessments for clustering to work</p>
              </div>
            ) : (
              <>
                {/* Centroids */}
                <div className="grid grid-cols-3 gap-4 mb-6">
                  {skillClusters.clusters.map((cluster) => (
                    <div key={cluster.label} className={`rounded-xl border p-4 text-center ${cluster.bgColor}`}>
                      <p className="text-2xl font-bold gradient-text">{cluster.centroid}%</p>
                      <p className={`text-sm font-medium ${cluster.color}`}>{cluster.label}</p>
                      <p className="text-xs text-gray-500 mt-1">{cluster.skills.length} skill{cluster.skills.length > 1 ? 's' : ''}</p>
                    </div>
                  ))}
                </div>

                {/* Cluster Details */}
                {skillClusters.clusters.map((cluster, ci) => (
                  <motion.div key={cluster.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: ci * 0.15 }}
                    className={`rounded-2xl border p-5 ${cluster.bgColor}`}>
                    <h4 className={`text-sm font-semibold mb-3 ${cluster.color}`}>
                      {cluster.label === 'Strong' ? '💪' : cluster.label === 'Average' ? '📊' : '📈'} {cluster.label} Skills (centroid: {cluster.centroid}%)
                    </h4>
                    <div className="space-y-2">
                      {cluster.skills.map(skill => (
                        <div key={skill.testId} className="flex items-center gap-3">
                          <span className="text-lg">{skill.test?.icon || '📝'}</span>
                          <span className="text-sm text-white flex-1">{skill.test?.name}</span>
                          <div className="w-24 h-2 bg-white/10 rounded-full overflow-hidden">
                            <div className={`h-full rounded-full ${cluster.label === 'Strong' ? 'bg-green-500' : cluster.label === 'Average' ? 'bg-yellow-500' : 'bg-red-500'}`}
                              style={{ width: `${skill.score}%` }} />
                          </div>
                          <span className={`text-sm font-mono font-bold ${cluster.color} w-12 text-right`}>{skill.score}%</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </>
            )}
          </motion.div>
        )}

        {activeTab === 'priority' && (
          <motion.div key="priority" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
            <div className="flex items-center gap-2 mb-2">
              <Zap className="w-5 h-5 text-orange-400" />
              <h3 className="text-lg font-semibold text-white">ML Learning Priority</h3>
            </div>
            <p className="text-xs text-gray-500 mb-4">Skills ranked by impact score = gap weight (60%) + career importance (40%), optimized for your top 3 predicted careers</p>

            {learningPriorities.length === 0 ? (
              <div className="glass-strong p-8 text-center">
                <span className="text-4xl block mb-3">🏆</span>
                <p className="text-white font-semibold">No skill gaps detected!</p>
                <p className="text-gray-400 text-sm mt-1">You meet requirements for your predicted career paths</p>
              </div>
            ) : (
              <div className="space-y-3">
                {learningPriorities.map((p, i) => (
                  <motion.div key={p.testId} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08 }}
                    className="glass-card">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <span className="text-xl">{p.test?.icon || '📝'}</span>
                        <div>
                          <p className="text-sm font-semibold text-white">{p.skill}</p>
                          <p className="text-[11px] text-gray-500">Needed for: {p.neededFor.join(', ')}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center gap-1">
                          <BarChart3 className="w-3 h-3 text-orange-400" />
                          <span className="text-sm font-bold text-orange-400">Impact: {p.impact}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 mt-3">
                      <span className="text-xs text-gray-500 w-16 shrink-0">Current</span>
                      <div className="flex-1 h-2 bg-white/5 rounded-full overflow-hidden relative">
                        <div className="h-full bg-orange-500 rounded-full" style={{ width: `${p.current}%` }} />
                        <div className="absolute top-0 h-full w-0.5 bg-green-400" style={{ left: `${p.required}%` }} />
                      </div>
                      <span className="text-xs font-mono text-orange-400 w-20 text-right">{p.current}% → {p.required}%</span>
                    </div>
                    <div className="flex justify-end mt-2">
                      <Link to={`/assessment/${p.testId}`} className="text-xs text-orange-400 hover:text-orange-300 flex items-center gap-1">
                        Practice now <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
