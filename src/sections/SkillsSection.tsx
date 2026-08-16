import { Code, BarChart3, Brain, Layout, Wrench } from 'lucide-react';
import { ScrollReveal } from '../components/ScrollReveal';
import { SectionHeading } from '../components/SectionHeading';
import { SkillCard } from '../components/SkillCard';
import { skillCategories } from '../data/skills';

const iconMap: Record<string, React.ReactNode> = {
  code: <Code className="w-4 h-4" />,
  'bar-chart-3': <BarChart3 className="w-4 h-4" />,
  brain: <Brain className="w-4 h-4" />,
  layout: <Layout className="w-4 h-4" />,
  wrench: <Wrench className="w-4 h-4" />,
};

export function SkillsSection() {
  let globalIndex = 0;

  return (
    <section id="skills" className="py-32 px-6">
      <div className="max-w-5xl mx-auto">
        <SectionHeading title="Technology Stack" />

        <div className="space-y-12">
          {skillCategories.map((category) => (
            <ScrollReveal key={category.title}>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-7 h-7 border border-white/[0.08] flex items-center justify-center text-white/30">
                  {iconMap[category.icon]}
                </div>
                <h3 className="font-mono text-xs tracking-[0.2em] text-white/40 uppercase">
                  {category.title}
                </h3>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2">
                {category.skills.map((skill) => {
                  const idx = globalIndex++;
                  return (
                    <SkillCard
                      key={skill.name}
                      name={skill.name}
                      description={skill.description}
                      index={idx}
                    />
                  );
                })}
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
