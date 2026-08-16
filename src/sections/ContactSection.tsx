import { Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../components/Icons';
import { ScrollReveal } from '../components/ScrollReveal';
import { SectionHeading } from '../components/SectionHeading';
import { ContactForm } from '../components/ContactForm';
import { socials } from '../data/socials';

export function ContactSection() {
  return (
    <section id="contact" className="py-32 px-6">
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          title="Contact"
          subtitle="Let's build something."
        />

        <div className="grid md:grid-cols-2 gap-16">
          {/* Left - info */}
          <ScrollReveal delay={0.1}>
            <p className="text-base text-white/40 leading-relaxed mb-10">
              Have an idea, opportunity or interesting problem? Let's connect.
            </p>

            <div className="space-y-4">
              <a
                href={socials.email.url}
                data-cursor
                className="flex items-center gap-3 text-white/30 hover:text-white/60 transition-colors group"
              >
                <div className="w-8 h-8 border border-white/[0.06] flex items-center justify-center
                  group-hover:border-white/[0.12] transition-colors">
                  <Mail className="w-3.5 h-3.5" />
                </div>
                <span className="font-mono text-xs tracking-wider">Email</span>
              </a>
              <a
                href={socials.github.url}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor
                className="flex items-center gap-3 text-white/30 hover:text-white/60 transition-colors group"
              >
                <div className="w-8 h-8 border border-white/[0.06] flex items-center justify-center
                  group-hover:border-white/[0.12] transition-colors">
                  <GithubIcon className="w-3.5 h-3.5" />
                </div>
                <span className="font-mono text-xs tracking-wider">GitHub</span>
              </a>
              <a
                href={socials.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor
                className="flex items-center gap-3 text-white/30 hover:text-white/60 transition-colors group"
              >
                <div className="w-8 h-8 border border-white/[0.06] flex items-center justify-center
                  group-hover:border-white/[0.12] transition-colors">
                  <LinkedinIcon className="w-3.5 h-3.5" />
                </div>
                <span className="font-mono text-xs tracking-wider">LinkedIn</span>
              </a>
            </div>
          </ScrollReveal>

          {/* Right - form */}
          <ScrollReveal delay={0.2}>
            <ContactForm />
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
