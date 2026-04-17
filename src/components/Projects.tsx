'use client';

import { useState } from 'react';
import { MY_DATA } from '../data/content';

const { projects } = MY_DATA;

// Deduplicate filter tags
const allTags = ['All', ...Array.from(new Set(projects.flatMap((p) => p.techStack)))];

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const [expanded, setExpanded] = useState<string | null>(null);

  const filtered = filter === 'All' ? projects : projects.filter((p) => p.techStack.includes(filter));

  return (
    <section id="projects" className="py-28 bg-[#07070f] relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full bg-[#7c3aed]/5 blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-sm font-semibold text-[#a78bfa] tracking-widest uppercase mb-3">
            My Work
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white">Projects</h2>
          <div className="mt-4 mx-auto w-16 h-1 rounded-full bg-gradient-to-r from-[#7c3aed] to-[#06b6d4]" />
        </div>

        {/* Filter tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {allTags.slice(0, 12).map((tag) => (
            <button
              key={tag}
              id={`project-filter-${tag.replace(/\s+/g, '-').toLowerCase()}`}
              onClick={() => setFilter(tag)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer ${
                filter === tag
                  ? 'bg-gradient-to-r from-[#7c3aed] to-[#06b6d4] text-white shadow-lg shadow-purple-500/20'
                  : 'bg-white/5 border border-white/10 text-white/60 hover:bg-white/10 hover:text-white'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project) => {
            const isOpen = expanded === project.title;
            return (
              <div
                key={project.title}
                className="group rounded-2xl bg-white/4 border border-white/10 hover:border-[#7c3aed]/40 transition-all duration-300 overflow-hidden flex flex-col"
              >
                {/* Card top gradient bar */}
                <div className="h-1 bg-gradient-to-r from-[#7c3aed] to-[#06b6d4]" />

                <div className="p-6 flex flex-col flex-1">
                  {/* Company / period */}
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs text-[#a78bfa] font-medium">{project.company}</span>
                    <span className="text-xs text-white/30">{project.period}</span>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-bold text-white mb-3 group-hover:text-[#a78bfa] transition-colors">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-white/55 leading-relaxed mb-4">
                    {isOpen ? project.desc : `${project.desc.slice(0, 120)}...`}
                  </p>

                  {/* Highlights (expanded) */}
                  {isOpen && (
                    <ul className="mb-4 space-y-2">
                      {project.highlights.map((h, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs text-white/60">
                          <span className="flex-shrink-0 mt-1 w-1 h-1 rounded-full bg-[#a78bfa]" />
                          {h}
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.techStack.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 rounded-md bg-white/6 border border-white/10 text-[10px] text-white/60"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-3 mt-auto pt-2">
                    <button
                      onClick={() => setExpanded(isOpen ? null : project.title)}
                      className="text-xs text-[#a78bfa] hover:text-white transition-colors cursor-pointer"
                    >
                      {isOpen ? 'Show less ↑' : 'Read more ↓'}
                    </button>
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ml-auto flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/8 border border-white/10 text-xs text-white/70 hover:bg-white/15 hover:text-white transition-all"
                      >
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                        Play Store
                      </a>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
