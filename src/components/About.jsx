import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { CheckCircle2, Globe, Cpu, Layers } from 'lucide-react';

export default function About() {
  const { personal } = portfolioData;

  return (
    <section id="about" className="py-12 border-t border-slate-300 bg-[#e4e9f0]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Section Heading */}
        <div className="mb-6">
          <h2 className="text-xl sm:text-2xl font-bold text-[#1B365D]">
            About & Highlights
          </h2>
          <div className="w-12 h-1 bg-[#1B365D] mt-1 rounded-full" />
        </div>

        {/* Card */}
        <div className="p-5 sm:p-6 rounded-xl bg-white border border-slate-300 shadow-xs">
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-4">
            {personal.bio}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 border-t border-slate-200">
            <div className="flex items-center gap-2 p-2.5 rounded-lg bg-[#edf2f7] border border-slate-300">
              <Layers className="w-4 h-4 text-[#2563EB] flex-shrink-0" />
              <div className="text-xs font-semibold text-slate-800">1.5+ Years Experience</div>
            </div>

            <div className="flex items-center gap-2 p-2.5 rounded-lg bg-[#edf2f7] border border-slate-300">
              <Globe className="w-4 h-4 text-emerald-600 flex-shrink-0" />
              <div className="text-xs font-semibold text-slate-800">Client & Corporate Live Apps</div>
            </div>

            <div className="flex items-center gap-2 p-2.5 rounded-lg bg-[#edf2f7] border border-slate-300">
              <Cpu className="w-4 h-4 text-purple-600 flex-shrink-0" />
              <div className="text-xs font-semibold text-slate-800">MERN + AI Diagnostics</div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
