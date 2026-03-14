import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { Trophy, Target, TrendingUp, BookOpen, ArrowRight, Zap } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { tests, careers } from '../data/staticData';
import { getScoreLevel, getCareerRecommendations } from '../utils/helpers';

export default function DashboardOverview() {
  const { user, results: storedResults } = useAuth();
  const completedTests = Object.keys(storedResults).length;
  const totalTests = tests.length;

  const avgScore = useMemo(() => {
    const scores = Object.values(storedResults).map(r => r.percentage);
    return scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0;
  }, [storedResults]);

  const recommendations = useMemo(() => {
    return getCareerRecommendations(storedResults, careers, user?.interests || []);
  }, [storedResults, user]);

  const topMatch = recommendations[0];

  const totalGaps = useMemo(() => {
    return recommendations.slice(0, 3).reduce((sum, c) => sum + c.gaps.length, 0);
  }, [recommendations]);

  const barData = tests.map(t => ({
    name: t.icon,
    fullName: t.name,
    score: storedResults[t.testId]?.percentage || 0,
  }));

  const radarData = useMemo(() => {
    // Prioritize tests that have scores, then fill remaining slots
    const withScores = tests.filter(t => storedResults[t.testId]);
    const without = tests.filter(t => !storedResults[t.testId]);
    const ordered = [...withScores, ...without].slice(0, 8);
    return ordered.map(t => ({
      subject: t.name.split(' ')[0],
      score: storedResults[t.testId]?.percentage || 0,
      fullMark: 100,
    }));
  }, [storedResults]);

  const cards = [
    { label: 'Avg Score', value: `${avgScore}%`, icon: Trophy, color: 'from-indigo-500 to-blue-500', sub: getScoreLevel(avgScore).level },
    { label: 'Top Match', value: topMatch?.title?.split(' ')[0] || 'N/A', icon: Target, color: 'from-purple-500 to-pink-500', sub: topMatch ? `${topMatch.matchScore}% match` : 'Take tests' },
    { label: 'Skill Gaps', value: totalGaps, icon: TrendingUp, color: 'from-orange-500 to-red-500', sub: 'to fix' },
    { label: 'Tests Done', value: `${completedTests}/${totalTests}`, icon: BookOpen, color: 'from-green-500 to-emerald-500', sub: `${totalTests - completedTests} remaining` },
  ];

  return (
    <div className="max-w-6xl">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-white">Welcome back, <span className="gradient-text">{user?.name?.split(' ')[0] || 'Student'}</span> 👋</h1>
            <p className="text-gray-400 text-sm mt-1">Here's your career readiness overview</p>
          </div>
          <Link to="/assessments" className="gradient-btn text-sm px-4 py-2 flex items-center gap-2">
            <Zap className="w-4 h-4" /> Take Test
          </Link>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {cards.map((card, i) => (
            <motion.div key={card.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
              className="glass-card">
              <div className="flex items-center justify-between mb-3">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-r ${card.color} flex items-center justify-center`}>
                  <card.icon className="w-5 h-5 text-white" />
                </div>
              </div>
              <p className="text-2xl font-bold text-white">{card.value}</p>
              <p className="text-xs text-gray-400 mt-1">{card.label} · {card.sub}</p>
            </motion.div>
          ))}
        </div>

        {/* Charts */}
        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          <div className="glass-card">
            <h3 className="text-lg font-semibold text-white mb-4">Test Scores</h3>
            {completedTests > 0 ? (
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={barData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="name" tick={{ fill: '#9ca3af', fontSize: 14 }} />
                  <YAxis domain={[0, 100]} tick={{ fill: '#9ca3af', fontSize: 12 }} />
                  <Tooltip contentStyle={{ background: 'rgba(17,24,39,0.95)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', color: '#fff' }}
                    formatter={(val, name, props) => [`${val}%`, props.payload.fullName]} />
                  <Bar dataKey="score" fill="url(#barGradient)" radius={[6, 6, 0, 0]} />
                  <defs>
                    <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#818cf8" />
                      <stop offset="100%" stopColor="#6366f1" />
                    </linearGradient>
                  </defs>
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-[250px] flex items-center justify-center text-gray-500 text-sm">
                No test scores yet. <Link to="/assessments" className="text-indigo-400 ml-1 hover:underline">Take a test</Link>
              </div>
            )}
          </div>

          <div className="glass-card">
            <h3 className="text-lg font-semibold text-white mb-4">Skill Radar</h3>
            {completedTests > 0 ? (
              <div style={{ width: '100%', height: 280 }}>
                <ResponsiveContainer>
                  <RadarChart cx="50%" cy="50%" outerRadius="65%" data={radarData}>
                    <PolarGrid stroke="rgba(255,255,255,0.1)" gridType="polygon" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#9ca3af', fontSize: 10 }} />
                    <PolarRadiusAxis angle={90} domain={[0, 100]} tick={false} axisLine={false} />
                    <Radar name="Score" dataKey="score" stroke="#818cf8" fill="url(#radarGradient)" fillOpacity={0.6} strokeWidth={2} dot={{ r: 4, fill: '#818cf8', stroke: '#fff', strokeWidth: 1 }} />
                    <Tooltip contentStyle={{ background: 'rgba(17,24,39,0.95)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', color: '#fff' }}
                      formatter={(val) => [`${val}%`, 'Score']} />
                    <defs>
                      <linearGradient id="radarGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#818cf8" stopOpacity={0.8} />
                        <stop offset="100%" stopColor="#6366f1" stopOpacity={0.2} />
                      </linearGradient>
                    </defs>
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <div className="h-[250px] flex items-center justify-center text-gray-500 text-sm">
                Complete tests to see your skill radar
              </div>
            )}
          </div>
        </div>

        {/* Top Career Matches */}
        <div className="glass-card mb-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white">Top Career Matches</h3>
            <Link to="/dashboard/careers" className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1">View all <ArrowRight className="w-3 h-3" /></Link>
          </div>
          <div className="space-y-3">
            {recommendations.slice(0, 3).map((career, i) => {
              const matchColor = career.matchScore >= 70 ? 'text-green-400' : career.matchScore >= 40 ? 'text-yellow-400' : 'text-gray-400';
              return (
                <Link to="/dashboard/careers" key={career.careerId}
                  className="flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-all group">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{career.icon}</span>
                    <div>
                      <p className="text-sm font-medium text-white group-hover:text-indigo-300 transition-colors">{career.title}</p>
                      <p className="text-xs text-gray-500">{career.gaps.length} skill gaps · {career.companies.slice(0, 2).join(', ')}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`text-lg font-bold ${matchColor}`}>{career.matchScore}%</p>
                    <p className="text-xs text-gray-500">match</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Recent Activity */}
        {completedTests > 0 && (
          <div className="glass-card">
            <h3 className="text-lg font-semibold text-white mb-4">Recent Activity</h3>
            <div className="space-y-2">
              {Object.entries(storedResults)
                .sort(([, a], [, b]) => (b.timestamp || 0) - (a.timestamp || 0))
                .slice(0, 5)
                .map(([id, res]) => {
                  const { color } = getScoreLevel(res.percentage);
                  return (
                    <div key={id} className="flex items-center justify-between p-3 rounded-xl bg-white/5">
                      <div className="flex items-center gap-3">
                        <span className="text-lg">{tests.find(t => t.testId === id)?.icon || '📝'}</span>
                        <div>
                          <p className="text-sm text-white">{res.testName || id}</p>
                          <p className="text-xs text-gray-500">{res.timestamp ? new Date(res.timestamp).toLocaleDateString() : 'Recently'}</p>
                        </div>
                      </div>
                      <p className={`text-sm font-bold ${color}`}>{res.percentage}%</p>
                    </div>
                  );
                })}
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
