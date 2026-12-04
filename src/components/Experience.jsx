import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { Briefcase, Calendar, MapPin, ExternalLink, ChevronRight } from 'lucide-react';

export default function Experience() {
  const { experience } = portfolioData;

  return (
    <section id="experience" className="py-12 border-t border-slate-300 bg-[#e4e9f0]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Section Heading */}
        <div className="mb-6">
          <h2 className="text-xl sm:text-2xl font-bold text-[#1B365D]">
            Experience & Freelance Work
          </h2>
          <div className="w-12 h-1 bg-[#1B365D] mt-1 rounded-full" />
        </div>

        {/* Experience Cards */}
        <div className="space-y-4">
          {experience.map((exp, index) => (
            <div
              key={index}
              className="p-5 rounded-xl bg-white border border-slate-300 shadow-xs hover:border-blue-400 transition-colors"
            >
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1.5">
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900">
                    {exp.role}
                  </h3>
                  <div className="text-sm font-bold text-[#2563EB]">
                    {exp.company}
                  </div>
                </div>

                <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded bg-[#edf2f7] text-slate-700 text-xs font-semibold border border-slate-300 self-start sm:self-auto">
                  <Calendar className="w-3 h-3 text-[#2563EB]" />
                  <span>{exp.duration}</span>
                </div>
              </div>

              {/* Meta & Links */}
              <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600 mb-3 pb-2 border-b border-slate-100">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-slate-400" />
                  {exp.location}
                </span>

                {exp.links && exp.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-bold text-[#2563EB] hover:text-[#1B365D] underline"
                  >
                    <span>{link.label}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                ))}
              </div>

              {/* Points */}
              <ul className="space-y-1.5 mb-3">
                {exp.points.map((pt, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 leading-relaxed">
                    <ChevronRight className="w-3.5 h-3.5 text-[#2563EB] flex-shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {exp.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-0.5 text-xs font-medium rounded bg-[#edf2f7] text-slate-700 border border-slate-200"
                  >
                    {tech}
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
