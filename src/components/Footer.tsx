import { Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { socials } from '../data/socials';

export function Footer() {
  return (
    <footer className="border-t border-white/[0.04] py-12 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <p className="font-mono text-[10px] tracking-[0.15em] text-white/20">
          © 2026 Aditya Raghuvanshi
        </p>

        <div className="flex items-center gap-6">
          <a
            href={socials.github.url}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor
            className="text-white/20 hover:text-white/50 transition-colors"
            aria-label="GitHub"
          >
            <GithubIcon className="w-4 h-4" />
          </a>
          <a
            href={socials.linkedin.url}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor
            className="text-white/20 hover:text-white/50 transition-colors"
            aria-label="LinkedIn"
          >
            <LinkedinIcon className="w-4 h-4" />
          </a>
          <a
            href={socials.email.url}
            data-cursor
            className="text-white/20 hover:text-white/50 transition-colors"
            aria-label="Email"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>

        <p className="font-mono text-[9px] tracking-[0.15em] text-white/15">
          Designed & built with curiosity.
        </p>
      </div>
    </footer>
  );
}
