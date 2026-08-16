import { ScrollReveal } from './ScrollReveal';
import { TextScramble } from './TextScramble';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

export function SectionHeading({ title, subtitle, align = 'left' }: SectionHeadingProps) {
  return (
    <ScrollReveal className={`mb-16 ${align === 'center' ? 'text-center' : ''}`}>
      <p className="font-mono text-xs tracking-[0.3em] text-white/40 mb-3 uppercase">
        <TextScramble text={title} speed={25} />
      </p>
      {subtitle && (
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-white tracking-tight">
          {subtitle}
        </h2>
      )}
      <div className={`mt-4 h-px w-12 bg-white/20 ${align === 'center' ? 'mx-auto' : ''}`} />
    </ScrollReveal>
  );
}
