import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Users, ChevronDown, ChevronUp, Filter } from 'lucide-react';
import { placements } from '../data/staticData';

export default function PlacementsPage() {
  const [filter, setFilter] = useState('All');
  const [expanded, setExpanded] = useState(null);
  const types = ['All', 'Product', 'Startup', 'Service', 'MNC'];

  const filtered = filter === 'All' ? placements : placements.filter(p => p.type === filter);

  return (
    <div className="max-w-4xl">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-white mb-1">Placement <span className="gradient-text">Insights</span></h1>
        <p className="text-gray-400 text-sm mb-8">Explore companies, roles, packages, and hiring processes</p>

        <div className="flex items-center gap-2 mb-6 flex-wrap">
          <Filter className="w-4 h-4 text-gray-500" />
          {types.map(t => (
            <button key={t} onClick={() => setFilter(t)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${filter === t ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white' : 'glass text-gray-400 hover:text-white'}`}>
              {t}
            </button>
          ))}
        </div>

        <div className="space-y-4">
          {filtered.map((company, i) => {
            const isExpanded = expanded === company.placementId;
            return (
              <motion.div key={company.placementId} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                className="glass-card p-0 overflow-hidden">
                <button onClick={() => setExpanded(isExpanded ? null : company.placementId)}
                  className="w-full p-5 flex items-center justify-between hover:bg-white/5 transition-colors">
                  <div className="flex items-center gap-4">
                    <span className="text-3xl">{company.logo}</span>
                    <div className="text-left">
                      <h3 className="text-lg font-bold text-white">{company.company}</h3>
                      <div className="flex items-center gap-3 mt-1 text-xs text-gray-400">
                        <span className={`px-2 py-0.5 rounded-full ${company.type === 'Product' ? 'bg-blue-500/10 text-blue-400' : company.type === 'Startup' ? 'bg-purple-500/10 text-purple-400' : company.type === 'Service' ? 'bg-gray-500/10 text-gray-400' : 'bg-green-500/10 text-green-400'}`}>
                          {company.type}
                        </span>
                        <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{company.location.join(', ')}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-gray-500">{company.roles.length} role{company.roles.length > 1 ? 's' : ''}</span>
                    {isExpanded ? <ChevronUp className="w-5 h-5 text-gray-400" /> : <ChevronDown className="w-5 h-5 text-gray-400" />}
                  </div>
                </button>

                <AnimatePresence>
                  {isExpanded && (
                    <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden">
                      <div className="px-5 pb-5 space-y-4 border-t border-white/10 pt-5">
                        <p className="text-sm text-gray-300">{company.description}</p>

                        {/* Roles */}
                        <div>
                          <h4 className="text-sm font-semibold text-white mb-3 flex items-center gap-2"><Users className="w-4 h-4 text-indigo-400" /> Open Roles</h4>
                          <div className="space-y-2">
                            {company.roles.map((role, ri) => (
                              <div key={ri} className="p-3 rounded-xl bg-white/5">
                                <div className="flex items-center justify-between mb-2">
                                  <h5 className="text-sm font-medium text-white">{role.title}</h5>
                                  <span className="text-xs font-bold text-green-400">{role.package}</span>
                                </div>
                                <div className="flex flex-wrap gap-1.5">
                                  {role.skills.map(s => (
                                    <span key={s} className="text-[10px] px-2 py-0.5 rounded-full glass text-gray-300">{s}</span>
                                  ))}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Hiring Process */}
                        {company.hiringProcess && (
                          <div>
                            <h4 className="text-sm font-semibold text-white mb-3">Hiring Process</h4>
                            <div className="flex flex-wrap gap-2">
                              {company.hiringProcess.map((step, si) => (
                                <div key={si} className="flex items-center gap-2">
                                  <span className="w-5 h-5 rounded-full bg-indigo-500/20 text-indigo-400 text-[10px] flex items-center justify-center font-bold">{si + 1}</span>
                                  <span className="text-xs text-gray-300">{step}</span>
                                  {si < company.hiringProcess.length - 1 && <span className="text-gray-600">→</span>}
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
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
