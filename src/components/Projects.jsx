import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import { ExternalLink, Github, ArrowUpRight, ChevronDown, ChevronUp, Layers } from 'lucide-react';

export default function Projects() {
  const { projects } = portfolioData;
  const [showAll, setShowAll] = useState(false);

  // Show top 4 projects initially, show all 7 when expanded
  const INITIAL_COUNT = 4;
  const visibleProjects = showAll ? projects : projects.slice(0, INITIAL_COUNT);
  const remainingCount = projects.length - INITIAL_COUNT;

  return (
    <section id="projects" className="py-12 border-t border-slate-300 bg-[#edf2f7]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Section Heading */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#1B365D]">
              Featured Projects
            </h2>
            <div className="w-12 h-1 bg-[#1B365D] mt-1 rounded-full" />
          </div>
          <div className="text-xs font-semibold text-slate-500 bg-white px-2.5 py-1 rounded-full border border-slate-300">
            Showing {visibleProjects.length} of {projects.length}
          </div>
        </div>

        {/* 2-Column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {visibleProjects.map((project) => (
            <div
              key={project.title}
              className="p-5 rounded-xl bg-white border border-slate-300 shadow-xs hover:border-blue-400 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-1.5">
                  <div>
                    <h3 className="font-bold text-slate-900 text-base">
                      {project.title}
                    </h3>
                    <div className="text-xs font-semibold text-[#2563EB]">
                      {project.subtitle}
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="p-1.5 rounded bg-[#edf2f7] hover:bg-slate-300 text-slate-700 transition-colors"
                        title="GitHub Repository"
                      >
                        <Github className="w-3.5 h-3.5" />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="p-1.5 rounded bg-blue-100 hover:bg-blue-200 text-[#1B365D] transition-colors"
                        title="Live Deployment"
                      >
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed my-2.5">
                  {project.description}
                </p>
              </div>

              <div>
                <div className="flex flex-wrap gap-1 mb-3">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded text-[11px] font-medium bg-[#edf2f7] text-slate-700 border border-slate-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#2563EB] hover:text-[#1B365D]"
                    >
                      <span>Visit Live Website</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  ) : (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-bold text-slate-700 hover:text-[#1B365D]"
                    >
                      <span>View GitHub Code</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* View More / Show Less Button */}
        {projects.length > INITIAL_COUNT && (
          <div className="mt-8 text-center">
            <button
              onClick={() => setShowAll(!showAll)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white hover:bg-slate-100 text-[#1B365D] border border-slate-300 hover:border-[#2563EB] text-xs sm:text-sm font-bold shadow-xs transition-all active:scale-95"
            >
              <Layers className="w-4 h-4 text-[#2563EB]" />
              <span>
                {showAll 
                  ? 'Show Fewer Projects' 
                  : `View More Projects`}
              </span>
              {showAll ? (
                <ChevronUp className="w-4 h-4 text-[#2563EB]" />
              ) : (
                <ChevronDown className="w-4 h-4 text-[#2563EB]" />
              )}
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
