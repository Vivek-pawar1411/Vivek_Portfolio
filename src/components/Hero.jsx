import React from 'react';
import { ArrowRight, Download, Github, Linkedin, Mail, MapPin, ExternalLink } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Hero({ onOpenResume }) {
  const { personal } = portfolioData;

  return (
    <section className="relative pt-24 pb-12 sm:pt-28 sm:pb-14 flex items-center justify-center">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 w-full text-center">
        
        {/* Availability Pill */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100/80 border border-emerald-300 text-emerald-900 text-xs font-semibold mb-4">
          <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
          <span>Full Stack Developer • 1.5+ Years Exp • Open for Roles & Freelance</span>
        </div>

        {/* Main Title */}
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mb-3">
          Hi, I'm <span className="text-[#1B365D]">{personal.name}</span>
        </h1>
        <p className="text-base sm:text-lg font-bold text-[#2563EB] mb-4">
          {personal.subtitle}
        </p>

        {/* Bio */}
        <p className="text-sm sm:text-base text-slate-700 leading-relaxed max-w-2xl mx-auto mb-6">
          Specializing in scalable <strong className="text-slate-900">MERN stack</strong> applications, custom <strong className="text-slate-900">WordPress</strong> architectures, and live freelance platforms like <a href="https://myinfoadda.com/" target="_blank" rel="noreferrer" className="text-[#2563EB] font-bold underline">myinfoadda.com</a>.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-6">
          <a
            href="#projects"
            className="flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-[#1B365D] hover:bg-[#122847] text-white text-xs sm:text-sm font-semibold shadow-xs transition-all"
          >
            <span>View Projects</span>
            <ArrowRight className="w-4 h-4" />
          </a>

          <a
            href="https://myinfoadda.com/"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-blue-100 hover:bg-blue-200 text-[#1B365D] border border-blue-300 text-xs sm:text-sm font-semibold transition-all"
          >
            <span>MyInfoAdda (Live)</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>

          <button
            onClick={onOpenResume}
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 text-xs sm:text-sm font-semibold shadow-2xs transition-all"
          >
            <Download className="w-3.5 h-3.5 text-[#2563EB]" />
            <span>Resume</span>
          </button>

          <a
            href="#contact"
            className="px-4 py-2.5 rounded-lg bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 text-xs sm:text-sm font-semibold transition-all"
          >
            <span>Contact</span>
          </a>
        </div>

        {/* Contact Strip */}
        <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-medium text-slate-600 mb-6">
          <div className="flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-slate-500" />
            <span>{personal.location}</span>
          </div>
          <span className="text-slate-300">•</span>
          <a href={personal.github} target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:text-[#1B365D]">
            <Github className="w-3.5 h-3.5 text-[#2563EB]" />
            <span>GitHub</span>
          </a>
          <span className="text-slate-300">•</span>
          <a href={personal.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:text-[#1B365D]">
            <Linkedin className="w-3.5 h-3.5 text-[#2563EB]" />
            <span>LinkedIn</span>
          </a>
          <span className="text-slate-300">•</span>
          <a href={`mailto:${personal.email}`} className="flex items-center gap-1 hover:text-[#1B365D]">
            <Mail className="w-3.5 h-3.5 text-[#2563EB]" />
            <span>{personal.email}</span>
          </a>
        </div>

        {/* Tech Badges */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 max-w-xl mx-auto pt-3 border-t border-slate-300">
          {[
            'React.js', 'Node.js', 'Express.js', 'MongoDB', 'MySQL', 
            'WordPress (PHP)', 'GraphQL', 'Tailwind CSS', 'AI APIs'
          ].map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 text-xs font-semibold rounded bg-white text-slate-700 border border-slate-300 shadow-2xs"
            >
              {tech}
            </span>
          ))}
        </div>

      </div>
    </section>
  );
}
