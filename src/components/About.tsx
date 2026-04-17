import { MY_DATA } from '../data/content';

const { personalDetails, certifications, education, languages } = MY_DATA;

export default function About() {
  return (
    <section id="about" className="py-28 bg-[#0a0a1a] relative overflow-hidden">
      {/* bg decoration */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-[#7c3aed]/5 blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="inline-block text-sm font-semibold text-[#a78bfa] tracking-widest uppercase mb-3">
            Who I Am
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white">About Me</h2>
          <div className="mt-4 mx-auto w-16 h-1 rounded-full bg-gradient-to-r from-[#7c3aed] to-[#06b6d4]" />
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left — Summary */}
          <div className="space-y-6">
            {personalDetails.mySelf.map((para, i) => (
              <p key={i} className="text-white/65 text-base leading-relaxed">
                {para}
              </p>
            ))}

            {/* Quick info */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { label: 'Location', value: personalDetails.findMe, icon: '📍' },
                { label: 'Email', value: personalDetails.mail, icon: '✉️' },
                { label: 'Phone', value: personalDetails.number, icon: '📞' },
                { label: 'Experience', value: '7+ Years', icon: '🏆' },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-start gap-3 p-4 rounded-xl bg-white/5 border border-white/10"
                >
                  <span className="text-xl">{item.icon}</span>
                  <div>
                    <div className="text-xs text-white/40 uppercase tracking-wider">{item.label}</div>
                    <div className="text-sm text-white/80 mt-0.5 font-medium">{item.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Certifications, Education, Languages */}
          <div className="space-y-8">
            {/* Certifications */}
            <div>
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <span className="text-2xl">🏅</span> Certifications
              </h3>
              <div className="space-y-3">
                {certifications.map((cert) => (
                  <div
                    key={cert.title}
                    className="p-4 rounded-xl bg-gradient-to-r from-[#7c3aed]/10 to-transparent border border-[#7c3aed]/20 hover:border-[#7c3aed]/50 transition-colors"
                  >
                    <div className="font-semibold text-white text-sm">{cert.title}</div>
                    <div className="text-xs text-white/50 mt-1">{cert.issuer}</div>
                    {cert.credentialId && (
                      <div className="text-xs text-[#a78bfa]/70 mt-1 font-mono">
                        ID: {cert.credentialId}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div>
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <span className="text-2xl">🎓</span> Education
              </h3>
              {education.map((edu) => (
                <div
                  key={edu.degree}
                  className="p-4 rounded-xl bg-white/5 border border-white/10"
                >
                  <div className="font-semibold text-white text-sm">{edu.degree}</div>
                  <div className="text-xs text-white/50 mt-1">
                    {edu.institution} &bull; {edu.year}
                  </div>
                </div>
              ))}
            </div>

            {/* Languages */}
            <div>
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <span className="text-2xl">🌐</span> Languages
              </h3>
              <div className="flex flex-wrap gap-3">
                {languages.map((lang) => (
                  <div
                    key={lang.name}
                    className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-white/70"
                  >
                    <span className="text-white font-medium">{lang.name}</span>
                    <span className="text-white/40 ml-1">({lang.level})</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
