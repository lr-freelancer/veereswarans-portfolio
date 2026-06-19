import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check } from 'lucide-react';
import { ProjectItem } from '../types';

interface ProjectsProps {
  projects: ProjectItem[];
}

export default function Projects({ projects }: ProjectsProps) {
  const [selectedProjectId, setSelectedProjectId] = useState<string>(projects?.[0]?.id || 'personal-portfolio');

  const selectedProject = projects.find((p) => p.id === selectedProjectId) || projects[0];

  return (
    <section id="projects" className="py-24 bg-slate-50 border-b border-slate-200 px-6 print:hidden">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center space-x-4 mb-12">
          <span className="text-xs font-black text-slate-400 font-mono tracking-widest bg-slate-100 px-2 py-1">03</span>
          <h2 className="text-lg sm:text-xl font-bold uppercase tracking-[0.2em] text-slate-900 font-display">Selected Projects</h2>
          <div className="flex-grow h-px bg-slate-200"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-8">
          <div className="lg:col-span-5 flex flex-col gap-4">
            {projects.map((project) => {
              const isSelected = selectedProjectId === project.id;
              return (
                <button
                  key={project.id}
                  onClick={() => setSelectedProjectId(project.id)}
                  className={`p-6 rounded-none border text-left cursor-pointer transition-all duration-200 relative overflow-hidden group ${
                    isSelected ? 'bg-white border-2 border-indigo-600 shadow-md' : 'bg-white border-slate-200 hover:border-slate-400'
                  }`}
                >
                  <span className="inline-block px-2.5 py-0.5 rounded-none text-[9px] font-bold tracking-wider uppercase font-mono bg-slate-100 text-slate-650 border border-slate-205 mb-3">
                    {project.category}
                  </span>

                  <h3 className="text-base font-display font-black uppercase text-slate-950 mb-2 group-hover:text-indigo-650 transition-colors">{project.title}</h3>

                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-4 line-clamp-2">{project.description}</p>

                  <div className="flex flex-wrap gap-1.5 mt-auto">
                    {project.technologies.map((t) => (
                      <span key={t} className="text-[9px] font-mono font-bold uppercase text-slate-500 px-2 py-0.5 bg-slate-50 rounded-none border border-slate-200">{t}</span>
                    ))}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 flex flex-col bg-white border-2 border-slate-900 rounded-none overflow-hidden shadow-sm p-6 md:p-8">
            <motion.div key={selectedProject.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-6">
              <div>
                <span className="text-[10px] uppercase font-mono tracking-widest text-indigo-600 font-bold block mb-1">PROJECT CASE STUDY</span>
                <h3 className="text-xl font-display font-black text-slate-950 tracking-tight uppercase">{selectedProject.title}</h3>
              </div>

              <p className="text-xs sm:text-sm text-slate-655 leading-relaxed font-sans">{selectedProject.description}</p>

              <div className="space-y-3">
                <span className="text-[10px] uppercase font-mono font-bold text-slate-400 block">Core Learning Outcomes:</span>
                <ul className="space-y-2 text-xs text-slate-600 font-mono uppercase font-bold">
                  {selectedProject.technologies.map((tech) => (
                    <li key={tech} className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-indigo-600" />
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
