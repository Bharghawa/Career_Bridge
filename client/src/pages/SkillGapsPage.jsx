import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AlertTriangle, ExternalLink, BookOpen, TrendingDown, Zap } from 'lucide-react';
import { careers, courses as allCourses, tests, skillTestMap } from '../data/staticData';
import { useAuth } from '../context/AuthContext';
import { getCareerRecommendations, getScoreLevel } from '../utils/helpers';

export default function SkillGapsPage() {
  const { user, results: storedResults } = useAuth();

  const gapAnalysis = useMemo(() => {
    const recs = getCareerRecommendations(storedResults, careers, user?.interests || []);
    const allGaps = {};

    recs.slice(0, 5).forEach(career => {
      career.gaps.forEach(gap => {
        if (!allGaps[gap.testId]) {
          allGaps[gap.testId] = {
            skill: gap.skill,
            testId: gap.testId,
            current: gap.current,
            required: gap.required,
            gap: gap.gap,
            careers: [],
            severity: gap.gap >= 40 ? 'High' : gap.gap >= 20 ? 'Medium' : 'Low'
          };
        }
        allGaps[gap.testId].careers.push(career.title);
        // Keep the highest gap
        if (gap.gap > allGaps[gap.testId].gap) {
          allGaps[gap.testId].gap = gap.gap;
          allGaps[gap.testId].required = gap.required;
        }
      });
    });

    return Object.values(allGaps).sort((a, b) => b.gap - a.gap);
  }, [storedResults, user]);

  const getCoursesForSkill = (skill) => {
    const mapped = Object.entries(skillTestMap).find(([k, v]) => v === skill);
    const skillName = mapped ? mapped[1] : skill;
    return allCourses.filter(c => c.skill.toLowerCase().includes(skillName.toLowerCase()) || skillName.toLowerCase().includes(c.skill.toLowerCase()));
  };

  const completedTests = Object.keys(storedResults).length;

  return (
    <div className="max-w-4xl">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-white mb-1">Skill Gap <span className="gradient-text">Analysis</span></h1>
        <p className="text-gray-400 text-sm mb-8">Identify what skills you need to improve and get curated course recommendations</p>

        {completedTests === 0 ? (
          <div className="glass-strong p-12 text-center">
            <TrendingDown className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">No assessment data yet</h3>
            <p className="text-gray-400 text-sm mb-6">Take some assessments to see your skill gap analysis</p>
            <Link to="/assessments" className="gradient-btn px-6 py-3 inline-flex items-center gap-2">
              <Zap className="w-4 h-4" /> Take Assessment
            </Link>
          </div>
        ) : gapAnalysis.length === 0 ? (
          <div className="glass-strong p-12 text-center">
            <span className="text-6xl mb-4 block">🎉</span>
            <h3 className="text-xl font-bold text-white mb-2">No major skill gaps!</h3>
            <p className="text-gray-400 text-sm">Your scores meet the requirements for most career paths. Keep it up!</p>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Summary */}
            <div className="grid grid-cols-3 gap-4">
              {['High', 'Medium', 'Low'].map(sev => {
                const count = gapAnalysis.filter(g => g.severity === sev).length;
                const colors = { High: 'from-red-500 to-orange-500', Medium: 'from-yellow-500 to-orange-400', Low: 'from-blue-500 to-cyan-500' };
                return (
                  <div key={sev} className="glass-card text-center">
                    <p className="text-3xl font-bold gradient-text">{count}</p>
                    <p className={`text-sm font-medium bg-gradient-to-r ${colors[sev]} bg-clip-text text-transparent`}>{sev} Priority</p>
                  </div>
                );
              })}
            </div>

            {/* Gap Cards */}
            {gapAnalysis.map((gap, i) => {
              const courses = getCoursesForSkill(gap.skill);
              const sevColors = { High: 'border-red-500/30 bg-red-500/5', Medium: 'border-yellow-500/30 bg-yellow-500/5', Low: 'border-blue-500/30 bg-blue-500/5' };
              const sevText = { High: 'text-red-400', Medium: 'text-yellow-400', Low: 'text-blue-400' };
              const test = tests.find(t => t.testId === gap.testId);

              return (
                <motion.div key={gap.testId} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                  className={`rounded-2xl border p-5 ${sevColors[gap.severity]}`}>
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{test?.icon || '📝'}</span>
                      <div>
                        <h3 className="text-lg font-bold text-white">{gap.skill}</h3>
                        <div className="flex items-center gap-2 mt-1">
                          <span className={`text-xs px-2 py-0.5 rounded-full border ${sevColors[gap.severity]} ${sevText[gap.severity]} font-medium`}>
                            <AlertTriangle className="w-3 h-3 inline mr-1" />{gap.severity} Priority
                          </span>
                          <span className="text-xs text-gray-500">Gap: {gap.gap}%</span>
                        </div>
                      </div>
                    </div>
                    <Link to={`/assessment/${gap.testId}`} className="gradient-btn text-xs px-3 py-1.5">Retake Test</Link>
                  </div>

                  {/* Progress bar */}
                  <div className="mb-4">
                    <div className="flex justify-between text-xs text-gray-400 mb-1">
                      <span>Current: {gap.current}%</span>
                      <span>Required: {gap.required}%</span>
                    </div>
                    <div className="h-2 bg-white/10 rounded-full overflow-hidden relative">
                      <div className="h-full bg-orange-500 rounded-full" style={{ width: `${gap.current}%` }} />
                      <div className="absolute top-0 h-full w-0.5 bg-green-400" style={{ left: `${gap.required}%` }} />
                    </div>
                  </div>

                  {/* Needed for careers */}
                  <p className="text-xs text-gray-400 mb-3">
                    Required for: {[...new Set(gap.careers)].slice(0, 3).join(', ')}
                  </p>

                  {/* Recommended Courses */}
                  {courses.length > 0 && (
                    <div>
                      <h4 className="text-sm font-semibold text-white mb-2 flex items-center gap-2">
                        <BookOpen className="w-4 h-4 text-indigo-400" /> Recommended Courses
                      </h4>
                      <div className="grid sm:grid-cols-2 gap-2">
                        {courses.slice(0, 4).map(course => (
                          <a key={course.courseId} href={course.url} target="_blank" rel="noopener noreferrer"
                            className="flex items-center gap-2 p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-all group">
                            <div className="flex-1 min-w-0">
                              <p className="text-xs font-medium text-white truncate group-hover:text-indigo-300">{course.title}</p>
                              <p className="text-[10px] text-gray-500">{course.platform} · {course.isFree ? 'Free' : 'Paid'} · ⭐ {course.rating}</p>
                            </div>
                            <ExternalLink className="w-3 h-3 text-gray-600 shrink-0 group-hover:text-indigo-400" />
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        )}
      </motion.div>
    </div>
  );
}
