import type { Metadata } from 'next';
import { Inter, Syne, Space_Mono } from 'next/font/google';
import './globals.css';
import AuroraBackground from '@/components/ui/AuroraBackground';
import Navbar from '@/components/ui/Navbar';
import ScrollProgress from '@/components/ui/ScrollProgress';
import ClickSpark from '@/components/ui/ClickSpark';
import LoadingScreen from '@/components/ui/LoadingScreen';
import CursorAnimation from '@/components/ui/CursorAnimation';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const syne = Syne({
  subsets: ['latin'],
  variable: '--font-syne',
  display: 'swap',
});

const spaceMono = Space_Mono({
  weight: ['400', '700'],
  subsets: ['latin'],
  variable: '--font-space-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Aditya Raghuvanshi | IT Student • Software Developer • AI/ML Enthusiast',
  description:
    'Portfolio of Aditya Raghuvanshi — B.Tech IT Student at Sanjivani College of Engineering, Kopargaon. Building intelligent software, data-driven solutions, and interactive digital experiences.',
  keywords: [
    'Aditya Raghuvanshi',
    'Portfolio',
    'Software Developer',
    'AI/ML Enthusiast',
    'Data Science',
    'Next.js',
    'Python',
    'Java',
    'Sanjivani College of Engineering',
  ],
  authors: [{ name: 'Aditya Raghuvanshi' }],
  openGraph: {
    title: 'Aditya Raghuvanshi | Software Developer & AI/ML',
    description:
      'Building intelligent software, data-driven solutions, and interactive digital experiences.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${syne.variable} ${spaceMono.variable} scroll-smooth dark`}
    >
      <body className="bg-[#07070a] text-gray-100 font-sans antialiased relative min-h-screen selection:bg-violet-600/30 selection:text-white">
        <LoadingScreen />
        <ScrollProgress />
        <CursorAnimation />
        <ClickSpark />
        <AuroraBackground />
        <Navbar />
        <main className="relative z-10">{children}</main>
      </body>
    </html>
  );
}
