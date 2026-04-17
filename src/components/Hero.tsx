'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { MY_DATA } from '../data/content';

const { personalDetails, stats } = MY_DATA;

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Animated particle grid background
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let particles: { x: number; y: number; vx: number; vy: number; r: number; opacity: number }[] = [];

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();

    const init = () => {
      particles = Array.from({ length: 60 }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        r: Math.random() * 2 + 0.5,
        opacity: Math.random() * 0.5 + 0.1,
      }));
    };
    init();

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(124, 58, 237, ${p.opacity})`;
        ctx.fill();
      });

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 100) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(124, 58, 237, ${0.12 * (1 - dist / 100)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
      animId = requestAnimationFrame(draw);
    };
    draw();

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    return () => {
      cancelAnimationFrame(animId);
      ro.disconnect();
    };
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#070714]"
    >
      {/* Animated canvas background */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-[#7c3aed]/10 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-[#06b6d4]/10 blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-32 pt-40 flex flex-col lg:flex-row items-center gap-16">
        {/* Text Content */}
        <div className="flex-1 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm text-[#a78bfa] font-medium mb-6">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Available for opportunities
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-tight tracking-tight mb-4">
            Hi, I&apos;m{' '}
            <span className="bg-gradient-to-r from-[#7c3aed] via-[#a855f7] to-[#06b6d4] bg-clip-text text-transparent">
              {personalDetails.name}
            </span>
          </h1>

          <p className="text-xl sm:text-2xl text-white/60 font-medium mb-6">
            {personalDetails.title} &bull; 7+ Years Experience
          </p>

          <p className="max-w-xl text-base text-white/50 leading-relaxed mb-10 mx-auto lg:mx-0">
            Building scalable web &amp; mobile experiences for{' '}
            <span className="text-white/70">1M+ users</span> globally. Specialized in{' '}
            <span className="text-[#a78bfa]">React.js</span>,{' '}
            <span className="text-[#a78bfa]">React Native</span>, and{' '}
            <span className="text-[#a78bfa]">Spring Boot</span>.
          </p>

          <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
            <button
              onClick={() => {
                document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
              }}
              id="view-projects-btn"
              className="px-8 py-3.5 rounded-full bg-gradient-to-r from-[#7c3aed] to-[#06b6d4] text-white font-semibold text-base hover:scale-105 transition-transform duration-200 shadow-lg shadow-purple-500/30"
            >
              View Projects
            </button>
            <a
              id="contact-btn-hero"
              href={`mailto:${personalDetails.mail}`}
              className="px-8 py-3.5 rounded-full border border-white/20 text-white/80 font-semibold text-base hover:bg-white/5 hover:border-white/40 transition-all duration-200"
            >
              Contact Me
            </a>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-5 mt-10 justify-center lg:justify-start">
            <a
              href={personalDetails.linkedIn}
              target="_blank"
              rel="noopener noreferrer"
              id="linkedin-link-hero"
              className="flex items-center gap-2 text-sm text-white/50 hover:text-[#a78bfa] transition-colors"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
              LinkedIn
            </a>
            <span className="text-white/20">|</span>
            <a
              href={`mailto:${personalDetails.mail}`}
              id="email-link-hero"
              className="text-sm text-white/50 hover:text-[#06b6d4] transition-colors"
            >
              {personalDetails.mail}
            </a>
          </div>
        </div>

        {/* Right — Avatar + Stats */}
        <div className="flex-shrink-0 flex flex-col items-center gap-8">
          {/* Avatar */}
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#7c3aed] to-[#06b6d4] blur-xl opacity-50" />
            <div className="relative w-56 h-56 sm:w-72 sm:h-72 rounded-full border-2 border-white/10 overflow-hidden bg-[#1a1a2e]">
              <Image
                src="/images/Arjun.jpg"
                alt="Arjun More — Frontend Engineer"
                fill
                sizes="(max-width: 640px) 224px, 288px"
                className="object-cover"
                priority
              />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-3 -right-3 px-3 py-1.5 rounded-full bg-emerald-500 text-white text-xs font-bold shadow-lg">
              AWS Certified ☁️
            </div>
          </div>

          {/* Stats grid */}
          <div className="grid grid-cols-2 gap-4 w-full max-w-xs">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl bg-white/5 border border-white/10 p-4 text-center hover:bg-white/8 transition-colors"
              >
                <div className="text-3xl font-extrabold bg-gradient-to-r from-[#a78bfa] to-[#06b6d4] bg-clip-text text-transparent">
                  {stat.value}
                </div>
                <div className="text-xs text-white/50 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-xs text-white/30">Scroll</span>
        <svg className="w-4 h-4 text-white/30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </section>
  );
}
