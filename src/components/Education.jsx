import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { GraduationCap, Award, Calendar, MapPin } from 'lucide-react';

export default function Education() {
  const { education, certifications } = portfolioData;

  return (
    <section id="education" className="py-12 border-t border-slate-300 bg-[#e4e9f0]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Section Heading */}
        <div className="mb-6">
          <h2 className="text-xl sm:text-2xl font-bold text-[#1B365D]">
            Education & Certifications
          </h2>
          <div className="w-12 h-1 bg-[#1B365D] mt-1 rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          
          {/* Education List */}
          <div className="md:col-span-7 space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2 flex items-center gap-1.5">
              <GraduationCap className="w-4 h-4 text-[#2563EB]" />
              <span>Academic Degrees & Schooling</span>
            </div>

            {education.map((edu, index) => (
              <div
                key={index}
                className="p-4 rounded-xl bg-white border border-slate-300 shadow-xs hover:border-blue-400 transition-colors"
              >
                <div className="flex items-center justify-between gap-1 mb-1">
                  <h3 className="font-bold text-slate-900 text-sm sm:text-base">
                    {edu.institution}
                  </h3>
                  <span className="text-[11px] font-semibold text-slate-500 flex-shrink-0">
                    {edu.duration}
                  </span>
                </div>

                <div className="text-xs font-bold text-[#2563EB] mb-1">
                  {edu.degree}
                  {edu.score && <span className="ml-2 text-emerald-800 bg-emerald-100 px-1.5 py-0.2 rounded text-[11px]">({edu.score})</span>}
                </div>

                <div className="text-[11px] text-slate-500">
                  {edu.location}
                </div>
              </div>
            ))}
          </div>

          {/* Certifications List */}
          <div className="md:col-span-5 space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2 flex items-center gap-1.5">
              <Award className="w-4 h-4 text-amber-600" />
              <span>Certifications</span>
            </div>

            {certifications.map((cert, index) => (
              <div
                key={index}
                className="p-4 rounded-xl bg-white border border-slate-300 shadow-xs"
              >
                <div className="font-bold text-slate-900 text-sm">
                  {cert.title}
                </div>
                <div className="text-xs font-semibold text-[#2563EB] mt-0.5">
                  Issued by: {cert.issuer}
                </div>
              </div>
            ))}

            <div className="p-4 rounded-xl bg-blue-100/70 border border-blue-300 text-center">
              <div className="text-xs font-bold text-[#1B365D] mb-1">
                Official Resume
              </div>
              <p className="text-[11px] text-slate-700 mb-2.5">
                Download the complete printable PDF resume.
              </p>
              <a
                href="/resume.pdf"
                download="Vivek_Pawar_Resume.pdf"
                className="inline-block px-3.5 py-1.5 rounded-lg bg-[#1B365D] hover:bg-[#122847] text-white text-xs font-semibold transition-colors"
              >
                Download PDF
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
