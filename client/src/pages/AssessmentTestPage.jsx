import { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, ChevronLeft, ChevronRight, Flag, AlertCircle, CheckCircle2, XCircle, ArrowLeft, RotateCcw } from 'lucide-react';
import { questions as allQuestions, tests } from '../data/staticData';
import { calculateScore, getScoreLevel, formatTime } from '../utils/helpers';
import { useAuth } from '../context/AuthContext';
import FloatingOrbs from '../components/common/FloatingOrbs';

export default function AssessmentTestPage() {
  const { testId } = useParams();
  const navigate = useNavigate();
  const { saveTestResult } = useAuth();
  const test = tests.find(t => t.testId === testId);
  const questionsList = allQuestions[testId] || [];

  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState((test?.duration || 25) * 60);
  const [submitted, setSubmitted] = useState(false);
  const [result, setResult] = useState(null);
  const [showConfirm, setShowConfirm] = useState(false);

  useEffect(() => {
    if (submitted || !test) return;
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) { clearInterval(timer); handleSubmit(); return 0; }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [submitted, test]);

  const handleSubmit = useCallback(() => {
    const res = calculateScore(answers, questionsList);
    setResult(res);
    setSubmitted(true);

    // Save to context + localStorage for dashboard
    saveTestResult(testId, { ...res, testId, testName: test?.name, timestamp: Date.now() });
  }, [answers, questionsList, testId, test, saveTestResult]);

  if (!test || !questionsList.length) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-950">
        <div className="glass-strong p-8 text-center">
          <AlertCircle className="w-12 h-12 text-red-400 mx-auto mb-4" />
          <p className="text-white text-lg mb-4">Test not found</p>
          <Link to="/assessments" className="gradient-btn px-6 py-2">Back to Tests</Link>
        </div>
      </div>
    );
  }

  if (submitted && result) {
    const { level, color, bg } = getScoreLevel(result.percentage);
    return (
      <div className="min-h-screen bg-gray-950 relative">
        <FloatingOrbs />
        <div className="max-w-3xl mx-auto px-4 py-12 relative z-10">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="glass-strong p-8">
            <div className="text-center mb-8">
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.3 }}
                className={`w-32 h-32 rounded-full ${bg} border-2 ${getScoreLevel(result.percentage).border} flex items-center justify-center mx-auto mb-4`}>
                <div>
                  <p className={`text-4xl font-black ${color}`}>{result.percentage}%</p>
                  <p className="text-xs text-gray-400">Score</p>
                </div>
              </motion.div>
              <h2 className="text-2xl font-bold text-white mb-1">{test.name}</h2>
              <p className={`text-sm font-medium ${color}`}>{level}</p>
              <p className="text-gray-400 text-sm mt-2">{result.score} / {result.maxScore} points</p>
            </div>

            {/* Answer Review */}
            <div className="space-y-3 max-h-96 overflow-y-auto pr-2 mb-6">
              {questionsList.map((q, i) => {
                const ans = result.answers[i];
                return (
                  <div key={i} className={`p-4 rounded-xl border ${ans?.isCorrect ? 'border-green-500/30 bg-green-500/5' : ans?.selected === -1 ? 'border-gray-500/30 bg-gray-500/5' : 'border-red-500/30 bg-red-500/5'}`}>
                    <div className="flex items-start gap-2">
                      {ans?.isCorrect ? <CheckCircle2 className="w-4 h-4 text-green-400 mt-1 shrink-0" /> : <XCircle className="w-4 h-4 text-red-400 mt-1 shrink-0" />}
                      <div className="flex-1">
                        <p className="text-sm text-white font-medium mb-1">Q{i + 1}. {q.text}</p>
                        <p className="text-xs text-gray-400">Your answer: {ans?.selected >= 0 ? q.options[ans.selected] : 'Skipped'}</p>
                        {!ans?.isCorrect && <p className="text-xs text-green-400">Correct: {q.options[q.correctAnswer]}</p>}
                        {q.explanation && <p className="text-xs text-gray-500 mt-1">{q.explanation}</p>}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex gap-3">
              <button onClick={() => navigate('/assessments')} className="gradient-btn-outline flex-1 py-3">More Tests</button>
              <button onClick={() => navigate('/dashboard')} className="gradient-btn flex-1 py-3">View Dashboard</button>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  const q = questionsList[currentQ];
  const progress = ((currentQ + 1) / questionsList.length) * 100;
  const answeredCount = Object.keys(answers).length;
  const timeWarning = timeLeft < 120;

  return (
    <div className="min-h-screen bg-gray-950 relative">
      <FloatingOrbs />
      <div className="max-w-3xl mx-auto px-4 py-6 relative z-10">
        {/* Header */}
        <div className="glass-strong p-4 mb-6">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h2 className="text-lg font-bold text-white">{test.icon} {test.name}</h2>
              <p className="text-xs text-gray-400">{answeredCount}/{questionsList.length} answered</p>
            </div>
            <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full ${timeWarning ? 'bg-red-500/20 text-red-400' : 'glass text-gray-300'}`}>
              <Clock className="w-4 h-4" />
              <span className="font-mono text-sm">{formatTime(timeLeft)}</span>
            </div>
          </div>
          <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
            <motion.div className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full" animate={{ width: `${progress}%` }} transition={{ duration: 0.3 }} />
          </div>
        </div>

        {/* Question */}
        <AnimatePresence mode="wait">
          <motion.div key={currentQ} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.2 }}
            className="glass-strong p-6 mb-6">
            <div className="flex items-center gap-2 mb-4">
              <span className={`text-xs px-2 py-0.5 rounded-full ${q.difficulty === 'Easy' ? 'bg-green-500/20 text-green-400' : q.difficulty === 'Medium' ? 'bg-yellow-500/20 text-yellow-400' : 'bg-red-500/20 text-red-400'}`}>
                {q.difficulty}
              </span>
              <span className="text-xs text-gray-500">Q{currentQ + 1} of {questionsList.length}</span>
            </div>
            <h3 className="text-lg font-semibold text-white mb-6">{q.text}</h3>

            <div className="space-y-3">
              {q.options.map((opt, i) => (
                <motion.button key={i} whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}
                  onClick={() => setAnswers(prev => ({ ...prev, [currentQ]: i }))}
                  className={`w-full text-left p-4 rounded-xl border transition-all duration-200 ${
                    answers[currentQ] === i
                      ? 'border-indigo-500 bg-indigo-500/10 text-white'
                      : 'border-white/10 bg-white/5 text-gray-300 hover:border-white/20 hover:bg-white/10'
                  }`}>
                  <div className="flex items-center gap-3">
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 ${
                      answers[currentQ] === i ? 'border-indigo-500 bg-indigo-500' : 'border-gray-600'}`}>
                      {answers[currentQ] === i && <div className="w-2 h-2 rounded-full bg-white" />}
                    </div>
                    <span className="text-sm">{opt}</span>
                  </div>
                </motion.button>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex items-center justify-between">
          <button onClick={() => setCurrentQ(prev => Math.max(0, prev - 1))} disabled={currentQ === 0}
            className="glass px-4 py-2 text-sm text-gray-300 hover:text-white disabled:opacity-30 flex items-center gap-1">
            <ChevronLeft className="w-4 h-4" /> Previous
          </button>

          {/* Question dots */}
          <div className="hidden sm:flex gap-1 flex-wrap max-w-xs justify-center">
            {questionsList.map((_, i) => (
              <button key={i} onClick={() => setCurrentQ(i)}
                className={`w-6 h-6 rounded-full text-[10px] font-bold transition-all ${
                  i === currentQ ? 'bg-indigo-500 text-white scale-110' :
                  answers[i] !== undefined ? 'bg-green-500/30 text-green-300' : 'bg-white/10 text-gray-500 hover:bg-white/20'}`}>
                {i + 1}
              </button>
            ))}
          </div>

          {currentQ < questionsList.length - 1 ? (
            <button onClick={() => setCurrentQ(prev => prev + 1)}
              className="glass px-4 py-2 text-sm text-gray-300 hover:text-white flex items-center gap-1">
              Next <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button onClick={() => setShowConfirm(true)}
              className="gradient-btn px-4 py-2 text-sm flex items-center gap-1">
              <Flag className="w-4 h-4" /> Submit
            </button>
          )}
        </div>

        {/* Submit confirm */}
        <AnimatePresence>
          {showConfirm && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 px-4">
              <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }} className="glass-strong p-6 max-w-sm w-full">
                <h3 className="text-xl font-bold text-white mb-2">Submit Test?</h3>
                <p className="text-gray-400 text-sm mb-4">
                  {answeredCount}/{questionsList.length} questions answered. {questionsList.length - answeredCount} unanswered questions will be marked as skipped.
                </p>
                <div className="flex gap-3">
                  <button onClick={() => setShowConfirm(false)} className="gradient-btn-outline flex-1 py-2 text-sm">Cancel</button>
                  <button onClick={() => { setShowConfirm(false); handleSubmit(); }} className="gradient-btn flex-1 py-2 text-sm">Submit</button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
