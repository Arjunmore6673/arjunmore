'use client';

import { useState } from 'react';
import Image from 'next/image';
import { MY_DATA } from '../data/content';

const { techStack, skillCategories } = MY_DATA;

type TabKey = keyof typeof techStack;
const tabKeys = Object.keys(techStack) as TabKey[];
const tabLabels: Record<string, string> = {
  frontend: 'Frontend',
  mobile: 'Mobile',
  stateManagement: 'State Mgmt',
  backend: 'Backend',
  cloudDevops: 'Cloud & DevOps',
  databases: 'Databases',
  testing: 'Testing',
  tools: 'Tools',
};

export default function Skills() {
  const [activeTab, setActiveTab] = useState<TabKey>('frontend');

  return (
    <section id="skills" className="py-28 bg-[#07070f] relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full bg-[#06b6d4]/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-sm font-semibold text-[#a78bfa] tracking-widest uppercase mb-3">
            What I Work With
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white">Technical Skills</h2>
          <div className="mt-4 mx-auto w-16 h-1 rounded-full bg-gradient-to-r from-[#7c3aed] to-[#06b6d4]" />
        </div>

        {/* Tab Switcher */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {tabKeys.map((key) => (
            <button
              key={key}
              id={`skills-tab-${key}`}
              onClick={() => setActiveTab(key)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer ${
                activeTab === key
                  ? 'bg-gradient-to-r from-[#7c3aed] to-[#06b6d4] text-white shadow-lg shadow-purple-500/20'
                  : 'bg-white/5 border border-white/10 text-white/60 hover:bg-white/10 hover:text-white'
              }`}
            >
              {tabLabels[key] ?? key}
            </button>
          ))}
        </div>

        {/* Tech Icons Grid */}
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4 mb-20">
          {techStack[activeTab].tech.map((item) => (
            <div
              key={item.name}
              className="group flex flex-col items-center gap-3 p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-[#7c3aed]/50 hover:bg-white/8 transition-all duration-200 cursor-default"
            >
              <div className="w-10 h-10 relative">
                <Image
                  src={item.icon}
                  alt={item.name}
                  fill
                  sizes="40px"
                  className="object-contain group-hover:scale-110 transition-transform duration-200"
                  unoptimized
                />
              </div>
              <span className="text-xs text-white/60 text-center group-hover:text-white/90 transition-colors">
                {item.name}
              </span>
            </div>
          ))}
        </div>

        {/* All Skills by Category */}
        <div>
          <h3 className="text-2xl font-bold text-white text-center mb-8">All Skills</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillCategories.map((cat) => (
              <div
                key={cat.category}
                className="p-5 rounded-2xl bg-white/4 border border-white/10 hover:border-[#7c3aed]/30 transition-colors"
              >
                <div className="text-sm font-bold text-[#a78bfa] mb-3 uppercase tracking-wider">
                  {cat.category}
                </div>
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-md bg-white/6 border border-white/10 text-xs text-white/70"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
