import { GraduationCap } from 'lucide-react';
import { ScrollReveal } from '../components/ScrollReveal';
import { SectionHeading } from '../components/SectionHeading';
import { ParallaxSection } from '../components/ParallaxSection';
import { GlitchText } from '../components/GlitchText';
import { siteConfig } from '../data/siteConfig';

export function AboutSection() {
  return (
    <section id="about" className="py-32 px-6">
      <div className="max-w-5xl mx-auto">
        <SectionHeading title="About Me" />

        <div className="grid md:grid-cols-5 gap-12 md:gap-16">
          {/* Text content - takes 3 cols */}
          <ScrollReveal className="md:col-span-3" delay={0.1}>
            <p className="text-base md:text-lg text-white/50 leading-relaxed mb-6">
              I'm an Information Technology student passionate about{' '}
              <GlitchText text="Artificial Intelligence" className="text-white/70" />,{' '}
              <GlitchText text="Machine Learning" className="text-white/70" />,{' '}
              Data Science and software development.
            </p>
            <p className="text-base md:text-lg text-white/50 leading-relaxed">
              I enjoy learning technologies by building practical projects and gradually
              moving from application development toward data-driven and intelligent systems.
            </p>
          </ScrollReveal>

          {/* Right column */}
          <div className="md:col-span-2 space-y-4">
            {/* Education card */}
            <ScrollReveal delay={0.3}>
              <div className="border border-white/[0.06] bg-white/[0.02] p-6 hover:border-white/[0.1] transition-colors duration-500">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 border border-white/[0.08] flex items-center justify-center">
                    <GraduationCap className="w-4 h-4 text-white/40" />
                  </div>
                  <span className="font-mono text-[10px] tracking-[0.2em] text-white/30 uppercase">
                    Education
                  </span>
                </div>
                <h3 className="text-white/80 text-sm font-light mb-1">
                  {siteConfig.education.degree}
                </h3>
                <p className="text-xs text-white/30">
                  {siteConfig.education.institution}
                </p>
              </div>
            </ScrollReveal>

            {/* Interactive code snippet */}
            <ParallaxSection speed={0.2}>
              <ScrollReveal delay={0.4}>
                <div className="border border-white/[0.06] bg-white/[0.02] p-5 font-mono text-xs overflow-hidden">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-2 h-2 rounded-full bg-white/10" />
                    <div className="w-2 h-2 rounded-full bg-white/10" />
                    <div className="w-2 h-2 rounded-full bg-white/10" />
                    <span className="text-[9px] text-white/15 ml-2 tracking-wider">about.py</span>
                  </div>
                  <div className="space-y-1 text-[11px] leading-relaxed">
                    <p><span className="text-white/25">class</span> <span className="text-white/50">Developer</span><span className="text-white/20">:</span></p>
                    <p className="pl-4"><span className="text-white/25">name</span> <span className="text-white/15">=</span> <span className="text-white/35">"Aditya Raghuvanshi"</span></p>
                    <p className="pl-4"><span className="text-white/25">role</span> <span className="text-white/15">=</span> <span className="text-white/35">"IT Student"</span></p>
                    <p className="pl-4"><span className="text-white/25">focus</span> <span className="text-white/15">=</span> <span className="text-white/20">[</span><span className="text-white/35">"AI/ML"</span><span className="text-white/15">,</span> <span className="text-white/35">"Data Science"</span><span className="text-white/20">]</span></p>
                    <p className="pl-4"><span className="text-white/25">status</span> <span className="text-white/15">=</span> <span className="text-white/35">"Building & Learning"</span> <span className="text-white/10 animate-pulse">█</span></p>
                  </div>
                </div>
              </ScrollReveal>
            </ParallaxSection>
          </div>
        </div>
      </div>
    </section>
  );
}
