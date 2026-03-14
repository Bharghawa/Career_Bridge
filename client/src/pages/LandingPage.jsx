import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import Navbar from '../components/common/Navbar';
import FloatingOrbs from '../components/common/FloatingOrbs';

const features = [
  { icon: '🎯', title: 'Skill Assessment', desc: '10 comprehensive tests covering technical, aptitude, and soft skills.' },
  { icon: '🧭', title: 'Career Matching', desc: 'AI-powered recommendations based on your skills and interests.' },
  { icon: '📊', title: 'Gap Analysis', desc: 'Identify skill gaps with severity levels and improvement paths.' },
  { icon: '📚', title: 'Course Links', desc: 'Curated courses from Coursera, Udemy, YouTube, and more.' },
  { icon: '💼', title: 'Placement Insights', desc: 'Company profiles, roles, packages, and hiring processes.' },
  { icon: '🗺️', title: 'Career Roadmap', desc: 'Step-by-step roadmaps to achieve your career goals.' },
];

const steps = [
  { num: '01', title: 'Take Assessment', desc: 'Complete skill tests in Python, JavaScript, DSA, aptitude, and more.', color: 'from-indigo-500 to-blue-500' },
  { num: '02', title: 'Get Insights', desc: 'Receive personalized career recommendations and skill analysis.', color: 'from-purple-500 to-pink-500' },
  { num: '03', title: 'Bridge Gaps', desc: 'Follow curated learning paths to build missing skills.', color: 'from-pink-500 to-rose-500' },
];

const stats = [
  { value: '175+', label: 'Assessment Questions' },
  { value: '12', label: 'Career Paths' },
  { value: '40+', label: 'Courses Curated' },
  { value: '15+', label: 'Top Companies' },
];

const fadeInUp = { initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.6 } };

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gray-950 relative">
      <FloatingOrbs />
      <Navbar />

      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center px-4 pt-16">
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }}>
            <div className="inline-flex items-center gap-2 glass px-4 py-2 mb-8">
              <Sparkles className="w-4 h-4 text-yellow-400" />
              <span className="text-sm text-gray-300">Your AI-Powered Career Companion</span>
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black mb-6 leading-tight">
              Discover Your <br />
              <span className="gradient-text">Perfect Career Path</span>
            </h1>
            <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
              Take skill assessments, get personalized career recommendations, identify skill gaps, and access curated resources — all in one platform.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/signup" className="gradient-btn text-lg px-8 py-4 flex items-center gap-2">
                Get Started Free <ArrowRight className="w-5 h-5" />
              </Link>
              <Link to="/assessments" className="gradient-btn-outline text-lg px-8 py-4">
                Take Assessment
              </Link>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.8 }} className="mt-16">
            <div className="glass-strong p-1 rounded-2xl max-w-4xl mx-auto">
              <div className="bg-gray-900/80 rounded-xl p-6 sm:p-8">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                  <span className="text-xs text-gray-500 ml-2">CareerBridge Dashboard</span>
                </div>
                <div className="grid grid-cols-4 gap-3">
                  {['Overall Score', 'Career Match', 'Skill Gaps', 'Tests Done'].map((label, i) => (
                    <motion.div key={label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 + i * 0.15 }}
                      className="glass-card p-3 text-center">
                      <p className="text-2xl font-bold gradient-text">{['78%', '92%', '5', '8'][i]}</p>
                      <p className="text-[10px] sm:text-xs text-gray-400 mt-1">{label}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-24 px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">How It <span className="gradient-text">Works</span></h2>
            <p className="text-gray-400 max-w-xl mx-auto">Three simple steps to discover your ideal career path</p>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, i) => (
              <motion.div key={step.num} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.2, duration: 0.6 }}
                className="glass-card text-center group hover:scale-105 transition-transform duration-300">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${step.color} flex items-center justify-center mx-auto mb-5`}>
                  <span className="text-2xl font-black text-white">{step.num}</span>
                </div>
                <h3 className="text-xl font-bold mb-3 text-white">{step.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Powerful <span className="gradient-text">Features</span></h2>
            <p className="text-gray-400 max-w-xl mx-auto">Everything you need to navigate your career journey</p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <motion.div key={f.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.5 }}
                className="glass-card group hover:border-indigo-500/30 cursor-default">
                <span className="text-4xl mb-4 block">{f.icon}</span>
                <h3 className="text-lg font-bold mb-2 text-white group-hover:text-indigo-300 transition-colors">{f.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section id="stats" className="py-24 px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="glass-strong p-8 sm:p-12">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
              {stats.map((s, i) => (
                <motion.div key={s.label} initial={{ opacity: 0, scale: 0.5 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1, type: 'spring' }}
                  className="text-center">
                  <p className="text-3xl sm:text-4xl font-black gradient-text">{s.value}</p>
                  <p className="text-xs sm:text-sm text-gray-400 mt-2">{s.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4 relative z-10">
        <motion.div {...fadeInUp} className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">Ready to <span className="gradient-text">Bridge</span> Your Career?</h2>
          <p className="text-gray-400 mb-8 max-w-xl mx-auto">Start with a free assessment and discover career paths tailored to your skills.</p>
          <Link to="/signup" className="gradient-btn text-lg px-10 py-4 inline-flex items-center gap-2">
            Start Your Journey <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8 px-4 relative z-10">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center">
              <Sparkles className="w-3 h-3 text-white" />
            </div>
            <span className="text-sm font-bold gradient-text">CareerBridge</span>
          </div>
          <p className="text-xs text-gray-500">© 2026 CareerBridge. Built for students, by students.</p>
        </div>
      </footer>
    </div>
  );
}
