import React from 'react';
import { portfolioData } from '../data/portfolioData';

export default function Skills() {
  const { skills } = portfolioData;

  return (
    <section id="skills" className="py-12 border-t border-slate-300 bg-[#edf2f7]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Section Heading */}
        <div className="mb-6">
          <h2 className="text-xl sm:text-2xl font-bold text-[#1B365D]">
            Technical Skills
          </h2>
          <div className="w-12 h-1 bg-[#1B365D] mt-1 rounded-full" />
        </div>

        {/* Compact Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {skills.map((group) => (
            <div
              key={group.category}
              className="p-4 rounded-xl bg-white border border-slate-300 shadow-xs hover:border-blue-400 transition-colors"
            >
              <h3 className="font-bold text-slate-900 text-sm mb-2.5 pb-1.5 border-b border-slate-200 text-[#1B365D]">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2 py-0.5 rounded text-xs font-medium bg-[#edf2f7] text-slate-700 border border-slate-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
