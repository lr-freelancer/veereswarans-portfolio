import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Palette, Terminal, Code2, Globe, Cpu, Layers } from 'lucide-react';
import { SkillItem } from '../types';

interface SkillsProps {
  skills: SkillItem[];
}

export default function Skills({ skills }: SkillsProps) {
  const [filter, setFilter] = useState<'all' | 'frontend' | 'languages'>('all');

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'HtmlIcon':
        return <Layers className="w-5 h-5 text-indigo-500" />;
      case 'CssIcon':
        return <Palette className="w-5 h-5 text-indigo-500" />;
      case 'JsIcon':
        return <Cpu className="w-5 h-5 text-indigo-500" />;
      case 'JavaIcon':
        return <Code2 className="w-5 h-5 text-indigo-500" />;
      case 'PythonIcon':
        return <Terminal className="w-5 h-5 text-indigo-500" />;
      case 'WebIcon':
      default:
        return <Globe className="w-5 h-5 text-indigo-500" />;
    }
  };

  const filteredSkills = skills.filter((item) => {
    if (filter === 'all') return true;
    return item.category === filter;
  });

  return (
    <section
      id="skills"
      className="py-24 bg-white px-6 print:hidden border-b border-slate-200"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center space-x-4 mb-12">
          <span className="text-xs font-black text-slate-400 font-mono tracking-widest bg-slate-100 px-2 py-1">02</span>
          <h2 className="text-lg sm:text-xl font-bold uppercase tracking-[0.2em] text-slate-900 font-display">
            Technical Skillset
          </h2>
          <div className="flex-grow h-px bg-slate-200"></div>
        </div>

        {/* Filter Navigation */}
        <div className="flex justify-center gap-2 mb-12">
          {(['all', 'frontend', 'languages'] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2.5 text-[10px] font-mono font-bold uppercase tracking-widest rounded-none cursor-pointer border transition-all duration-200 ${
                filter === cat
                  ? 'bg-indigo-600 text-white border-indigo-500 shadow-md'
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100 hover:border-slate-350'
              }`}
            >
              {cat === 'all' ? 'All Skills' : cat === 'frontend' ? 'Frontend Dev' : 'Languages / OOP'}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-4xl mx-auto">
          {/* Skills Grid */}
          {filteredSkills.map((skill) => {
              return (
                <motion.div
                  key={skill.name}
                  layoutId={`skill-card-${skill.name}`}
                  className="p-5 rounded-none border bg-slate-50 text-slate-800 border-slate-200 hover:bg-white hover:border-slate-400 transition-all duration-200 relative group flex items-start gap-4"
                >
                  <div className="w-10 h-10 rounded-none flex items-center justify-center shrink-0 border bg-white border-slate-200 group-hover:scale-105 transition-all">
                    {getIcon(skill.iconName)}
                  </div>

                  <div className="space-y-2.5 w-full overflow-hidden">
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-display font-bold text-sm tracking-tight text-slate-800 block group-hover:text-indigo-500 transition-colors uppercase">
                        {skill.name}
                      </span>
                      <span className="text-[9px] font-mono shrink-0 uppercase tracking-wider px-2 py-0.5 rounded-none font-bold bg-slate-200 text-slate-700">
                        {skill.category}
                      </span>
                    </div>

                    {/* Proficiency progress track */}
                    <div className="space-y-1">
                      <div className="flex justify-between items-center text-[10px] font-mono opacity-80 text-slate-700">
                        <span>Familiarity</span>
                        <span>{skill.proficiency}%</span>
                      </div>
                      <div className="w-full h-1.5 rounded-none bg-slate-200 overflow-hidden relative">
                        <motion.div
                          className="h-full rounded-none bg-indigo-600"
                          initial={{ width: 0 }}
                          animate={{ width: `${skill.proficiency}%` }}
                          transition={{ duration: 1.2, ease: 'easeOut' }}
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
        </div>
      </div>
    </section>
  );
}
