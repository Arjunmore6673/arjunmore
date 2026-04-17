import { MY_DATA } from '../data/content';

const { personalDetails } = MY_DATA;

export default function Contact() {
  return (
    <section id="contact" className="py-28 bg-[#0a0a1a] relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] rounded-full bg-[#7c3aed]/8 blur-[120px]" />
      </div>

      <div className="max-w-3xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-block text-sm font-semibold text-[#a78bfa] tracking-widest uppercase mb-3">
            Get In Touch
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white">Contact Me</h2>
          <div className="mt-4 mx-auto w-16 h-1 rounded-full bg-gradient-to-r from-[#7c3aed] to-[#06b6d4]" />
          <p className="mt-6 text-white/55 text-base leading-relaxed">
            Whether you have a new project, an opportunity, or just want to say hello — my inbox is always open!
          </p>
        </div>

        {/* Contact cards */}
        <div className="grid sm:grid-cols-3 gap-4 mb-12">
          {[
            {
              id: 'contact-email-card',
              icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              ),
              label: 'Email',
              value: personalDetails.mail,
              href: `mailto:${personalDetails.mail}`,
            },
            {
              id: 'contact-phone-card',
              icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              ),
              label: 'Phone',
              value: personalDetails.number,
              href: `tel:${personalDetails.number}`,
            },
            {
              id: 'contact-linkedin-card',
              icon: (
                <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              ),
              label: 'LinkedIn',
              value: 'arjun-more',
              href: personalDetails.linkedIn,
            },
          ].map((item) => (
            <a
              key={item.label}
              id={item.id}
              href={item.href}
              target={item.label === 'LinkedIn' ? '_blank' : undefined}
              rel={item.label === 'LinkedIn' ? 'noopener noreferrer' : undefined}
              className="flex flex-col items-center text-center gap-3 p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-[#7c3aed]/50 hover:bg-white/8 transition-all duration-200 group"
            >
              <div className="w-12 h-12 rounded-full bg-[#7c3aed]/15 flex items-center justify-center text-[#a78bfa] group-hover:bg-[#7c3aed]/25 transition-colors">
                {item.icon}
              </div>
              <div>
                <div className="text-xs text-white/40 uppercase tracking-wider">{item.label}</div>
                <div className="text-sm text-white/75 mt-1 font-medium break-all">{item.value}</div>
              </div>
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <a
            id="contact-cta-email"
            href={`mailto:${personalDetails.mail}`}
            className="inline-flex items-center gap-3 px-10 py-4 rounded-full bg-gradient-to-r from-[#7c3aed] to-[#06b6d4] text-white font-bold text-lg hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/30 transition-all duration-200"
          >
            Say Hello 👋
          </a>
          <p className="mt-4 text-sm text-white/30">
            📍 {personalDetails.findMe}
          </p>
        </div>
      </div>
    </section>
  );
}
