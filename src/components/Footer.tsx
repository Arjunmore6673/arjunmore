import { MY_DATA } from '../data/content';

const { personalDetails } = MY_DATA;

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#070714] border-t border-white/5 py-10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-white/40 text-sm">
          © {year}{' '}
          <span className="text-white/60 font-semibold">{personalDetails.name}</span>. Designed &amp; Built with ❤️
        </div>

        <div className="flex items-center gap-6">
          <a
            href={personalDetails.linkedIn}
            target="_blank"
            rel="noopener noreferrer"
            id="footer-linkedin"
            className="text-white/40 hover:text-[#a78bfa] transition-colors text-sm"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${personalDetails.mail}`}
            id="footer-email"
            className="text-white/40 hover:text-[#06b6d4] transition-colors text-sm"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
