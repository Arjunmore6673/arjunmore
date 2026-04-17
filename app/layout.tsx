import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Arjun More — Frontend Engineer & Full-Stack Developer',
  description:
    'Full-Stack Software Engineer with 7+ years of experience building scalable web and mobile applications. Specialized in React.js, React Native, Next.js, and Spring Boot. Based in Pune, India.',
  keywords: [
    'Arjun More',
    'Frontend Engineer',
    'Full-Stack Developer',
    'React.js',
    'React Native',
    'Next.js',
    'TypeScript',
    'Spring Boot',
    'AWS',
    'Pune',
    'India',
  ],
  authors: [{ name: 'Arjun More', url: 'https://linkedin.com/in/arjun-more' }],
  creator: 'Arjun More',
  openGraph: {
    title: 'Arjun More — Frontend Engineer',
    description: 'Portfolio of Arjun More — Full-Stack Software Engineer with 7+ years of experience.',
    type: 'website',
    locale: 'en_IN',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth`}>
      <body className="min-h-screen bg-[#070714] text-white antialiased">{children}</body>
    </html>
  );
}
