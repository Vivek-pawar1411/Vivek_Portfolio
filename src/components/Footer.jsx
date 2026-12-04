import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';

export default function Footer() {
  const { personal } = portfolioData;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#e4e9f0] border-t border-slate-300 py-6 text-slate-600 text-xs">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-[#1B365D] flex items-center justify-center text-white font-extrabold text-[10px]">
              VP
            </div>
            <span className="font-bold text-slate-800">Vivek Pawar</span>
            <span className="text-slate-400">•</span>
            <span className="text-slate-500">Full Stack & Software Developer</span>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="https://myinfoadda.com/"
              target="_blank"
              rel="noreferrer"
              className="text-[#2563EB] font-bold hover:underline"
            >
              myinfoadda.com
            </a>
            <span className="text-slate-300">•</span>
            <a
              href={personal.github}
              target="_blank"
              rel="noreferrer"
              className="hover:text-slate-900"
              title="GitHub"
            >
              <Github className="w-3.5 h-3.5" />
            </a>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#1B365D]"
              title="LinkedIn"
            >
              <Linkedin className="w-3.5 h-3.5" />
            </a>
            <a
              href={`mailto:${personal.email}`}
              className="hover:text-[#1B365D]"
              title="Email"
            >
              <Mail className="w-3.5 h-3.5" />
            </a>

            <button
              onClick={scrollToTop}
              className="p-1.5 rounded bg-slate-300 hover:bg-[#1B365D] text-slate-700 hover:text-white transition-colors ml-1"
              title="Top"
            >
              <ArrowUp className="w-3 h-3" />
            </button>
          </div>

        </div>
      </div>
    </footer>
  );
}
