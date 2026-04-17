'use client';

import { useState } from 'react';
import { MY_DATA } from '../data/content';

const { experience } = MY_DATA;

export default function Experience() {
  const [activeIdx, setActiveIdx] = useState(0);
  const active = experience.list[activeIdx];

  return (
    <section id="experience" className="py-28 bg-[#0a0a1a] relative overflow-hidden">
      <div className="absolute top-1/2 right-0 w-[400px] h-[400px] rounded-full bg-[#7c3aed]/6 blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-sm font-semibold text-[#a78bfa] tracking-widest uppercase mb-3">
            Career Journey
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white">Work Experience</h2>
          <div className="mt-4 mx-auto w-16 h-1 rounded-full bg-gradient-to-r from-[#7c3aed] to-[#06b6d4]" />
        </div>

        <div className="grid lg:grid-cols-[280px_1fr] gap-8">
          {/* Left — Company tabs */}
          <div className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0">
            {experience.list.map((exp, i) => (
              <button
                key={exp.company}
                id={`exp-tab-${i}`}
                onClick={() => setActiveIdx(i)}
                className={`flex-shrink-0 lg:w-full text-left px-4 py-4 rounded-xl border transition-all duration-200 cursor-pointer ${
                  activeIdx === i
                    ? 'bg-gradient-to-r from-[#7c3aed]/20 to-transparent border-[#7c3aed]/50 text-white'
                    : 'bg-white/4 border-white/10 text-white/60 hover:bg-white/8 hover:text-white/80'
                }`}
              >
                <div className="font-semibold text-sm leading-snug">{exp.company}</div>
                <div className="text-xs text-white/40 mt-0.5">
                  {exp.startDate} – {exp.endDate}
                </div>
              </button>
            ))}
          </div>

          {/* Right — Details */}
          <div
            key={activeIdx}
            className="rounded-2xl bg-white/4 border border-white/10 p-8 space-y-6"
            style={{ animation: 'fadeSlideIn 0.25s ease' }}
          >
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
              <div>
                <h3 className="text-2xl font-bold text-white">{active.designation}</h3>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-[#a78bfa] font-semibold">{active.company}</span>
                  <span className="text-white/30">•</span>
                  <span className="text-white/50 text-sm">{active.location}</span>
                </div>
              </div>
              <div className="flex-shrink-0 px-4 py-2 rounded-full bg-[#7c3aed]/15 border border-[#7c3aed]/30 text-[#a78bfa] text-sm font-medium whitespace-nowrap">
                {active.startDate} — {active.endDate}
              </div>
            </div>

            {/* Bullet highlights */}
            <ul className="space-y-3">
              {active.highlights.map((h, i) => (
                <li key={i} className="flex items-start gap-3 text-white/65 text-sm leading-relaxed">
                  <span className="flex-shrink-0 mt-1.5 w-1.5 h-1.5 rounded-full bg-gradient-to-r from-[#7c3aed] to-[#06b6d4]" />
                  {h}
                </li>
              ))}
            </ul>

            {/* Tech stack */}
            <div>
              <div className="text-xs text-white/40 uppercase tracking-wider mb-3">Tech Stack</div>
              <div className="flex flex-wrap gap-2">
                {active.techStack.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1 rounded-full bg-white/6 border border-white/10 text-xs text-white/70"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeSlideIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}
