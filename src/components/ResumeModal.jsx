import React, { useEffect } from 'react';
import { X, Download, Printer } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function ResumeModal({ isOpen, onClose }) {
  const { personal, skills, experience, projects, education, certifications } = portfolioData;

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/60 backdrop-blur-xs animate-fadeIn">
      
      {/* Modal Box */}
      <div className="relative w-full max-w-3xl max-h-[90vh] bg-white border border-slate-300 rounded-xl shadow-2xl flex flex-col overflow-hidden">
        
        {/* Top Bar */}
        <div className="flex items-center justify-between px-5 py-3 bg-[#edf2f7] border-b border-slate-300">
          <div className="text-xs font-bold text-slate-800">
            Vivek Pawar — Resume Preview
          </div>

          <div className="flex items-center gap-2">
            <a
              href="/resume.pdf"
              download="Vivek_Pawar_Resume.pdf"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded bg-[#1B365D] hover:bg-[#122847] text-white text-xs font-semibold"
            >
              <Download className="w-3 h-3" />
              <span>Download PDF</span>
            </a>
            <button
              onClick={() => window.print()}
              className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1.5 rounded bg-slate-200 text-slate-700 hover:bg-slate-300 text-xs font-semibold"
            >
              <Printer className="w-3 h-3" />
              <span>Print</span>
            </button>
            <button
              onClick={onClose}
              className="p-1 rounded text-slate-500 hover:text-slate-900 hover:bg-slate-200"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Paper Content */}
        <div className="overflow-y-auto p-6 sm:p-8 bg-white text-slate-900 text-xs sm:text-sm">
          
          {/* Header */}
          <div className="text-center pb-4 border-b border-slate-300">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1B365D]">
              {personal.name.toUpperCase()}
            </h1>
            <div className="text-xs font-bold text-[#2563EB] mt-0.5">
              Full Stack Developer | MERN Stack & WordPress Specialist
            </div>
            
            <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-slate-600 mt-2">
              <span>{personal.location}</span>
              <span>•</span>
              <span>{personal.phone}</span>
              <span>•</span>
              <a href={`mailto:${personal.email}`} className="text-[#2563EB] underline">{personal.email}</a>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-slate-600 mt-1">
              <a href={personal.linkedin} target="_blank" rel="noreferrer" className="text-[#2563EB] underline">LinkedIn</a>
              <span>•</span>
              <a href={personal.github} target="_blank" rel="noreferrer" className="text-[#2563EB] underline">GitHub</a>
              <span>•</span>
              <a href="https://myinfoadda.com/" target="_blank" rel="noreferrer" className="text-[#2563EB] underline font-semibold">myinfoadda.com (Freelance)</a>
            </div>
          </div>

          {/* Summary */}
          <div className="mt-4">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#1B365D] border-b border-[#1B365D] pb-0.5 mb-1.5">
              Professional Summary
            </h2>
            <p className="text-xs text-slate-700 leading-relaxed">
              {personal.bio}
            </p>
          </div>

          {/* Skills */}
          <div className="mt-4">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#1B365D] border-b border-[#1B365D] pb-0.5 mb-1.5">
              Technical Skills
            </h2>
            <div className="space-y-0.5 text-xs text-slate-700">
              {skills.map((s) => (
                <div key={s.category}>
                  <strong className="text-slate-900">{s.category}: </strong>
                  <span>{s.skills.join(', ')}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Experience */}
          <div className="mt-4">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#1B365D] border-b border-[#1B365D] pb-0.5 mb-2">
              Work Experience & Freelancing
            </h2>
            <div className="space-y-3">
              {experience.map((exp, i) => (
                <div key={i}>
                  <div className="flex items-center justify-between text-xs">
                    <div>
                      <strong className="text-slate-900 font-bold">{exp.role}</strong>
                      <span className="text-[#2563EB]"> — {exp.company}</span>
                    </div>
                    <span className="font-bold text-[#1B365D]">{exp.duration}</span>
                  </div>

                  <ul className="list-disc list-inside space-y-0.5 text-xs text-slate-700 mt-1">
                    {exp.points.map((pt, idx) => (
                      <li key={idx}>{pt}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Key Projects */}
          <div className="mt-4">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#1B365D] border-b border-[#1B365D] pb-0.5 mb-2">
              Key Projects
            </h2>
            <div className="space-y-2">
              {projects.map((proj, i) => (
                <div key={i}>
                  <div className="flex items-center justify-between text-xs">
                    <div>
                      <strong className="text-slate-900">{proj.title}</strong>
                      <span className="text-slate-500"> — {proj.subtitle}</span>
                    </div>
                    {proj.liveUrl ? (
                      <a href={proj.liveUrl} target="_blank" rel="noreferrer" className="text-xs text-[#2563EB] underline font-semibold">
                        {proj.liveUrl.replace('https://', '').replace('/', '')}
                      </a>
                    ) : proj.githubUrl ? (
                      <a href={proj.githubUrl} target="_blank" rel="noreferrer" className="text-xs text-[#2563EB] underline font-semibold">
                        GitHub Repo
                      </a>
                    ) : null}
                  </div>
                  <p className="text-xs text-slate-600 mt-0.5">
                    {proj.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="mt-4">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#1B365D] border-b border-[#1B365D] pb-0.5 mb-1.5">
              Education & Schooling
            </h2>
            <div className="space-y-1.5 text-xs">
              {education.map((edu, i) => (
                <div key={i} className="flex items-center justify-between">
                  <div>
                    <strong className="text-slate-900">{edu.institution}</strong>
                    <span className="text-slate-600"> — {edu.degree}</span>
                    {edu.score && <span className="font-semibold text-slate-800"> ({edu.score})</span>}
                  </div>
                  <span className="font-bold text-[#1B365D]">{edu.duration}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div className="mt-4">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#1B365D] border-b border-[#1B365D] pb-0.5 mb-1">
              Certifications
            </h2>
            <div className="text-xs text-slate-700">
              {certifications.map((c, i) => (
                <span key={i}>
                  <strong>{c.title}</strong> ({c.issuer})
                  {i < certifications.length - 1 && '  |  '}
                </span>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
