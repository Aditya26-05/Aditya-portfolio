import { Download } from 'lucide-react';
import { ScrollReveal } from '../components/ScrollReveal';
import { siteConfig } from '../data/siteConfig';

export function ResumeSection() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-3xl mx-auto text-center">
        <ScrollReveal>
          <p className="font-mono text-xs tracking-[0.3em] text-white/30 uppercase mb-4">
            The Short Version
          </p>
          <h2 className="text-2xl md:text-3xl font-light text-white tracking-tight mb-4">
            Want the complete story?
          </h2>
          <a
            href={siteConfig.resumePath}
            download
            data-cursor
            data-cursor-label="DOWNLOAD"
            className="inline-flex items-center gap-2 mt-6 border border-white/20 text-white
              px-8 py-3.5 font-mono text-xs tracking-[0.15em] uppercase
              hover:bg-white/5 transition-colors"
          >
            Download Resume
            <Download className="w-3.5 h-3.5" />
          </a>
        </ScrollReveal>
      </div>
    </section>
  );
}
