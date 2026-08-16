import { ExternalLink, Activity } from 'lucide-react';
import { GithubIcon } from '../components/Icons';
import { ScrollReveal } from '../components/ScrollReveal';
import { SectionHeading } from '../components/SectionHeading';
import { GitHubRepoCard } from '../components/GitHubRepoCard';
import { useGitHub } from '../hooks/useGitHub';
import { siteConfig } from '../data/siteConfig';

export function GitHubSection() {
  const { repos, loading, error } = useGitHub(siteConfig.github.username);

  return (
    <section id="github" className="py-32 px-6">
      <div className="max-w-5xl mx-auto">
        <SectionHeading title="GitHub" subtitle="Building in public" />

        {/* Activity indicator */}
        <ScrollReveal delay={0.1}>
          <div className="flex items-center gap-3 mb-10">
            <div className="flex items-center gap-2">
              <Activity className="w-3.5 h-3.5 text-emerald-400/50" />
              <span className="font-mono text-[10px] tracking-[0.2em] text-white/30 uppercase">
                Building in Public
              </span>
            </div>
          </div>
        </ScrollReveal>

        {/* Repos */}
        {loading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="border border-white/[0.04] bg-white/[0.01] h-40 animate-pulse"
              />
            ))}
          </div>
        ) : error ? (
          <ScrollReveal>
            <div className="border border-white/[0.06] bg-white/[0.02] p-8 text-center">
              <GithubIcon className="w-8 h-8 text-white/20 mx-auto mb-4" />
              <p className="text-sm text-white/40 mb-4">Unable to load repositories</p>
              <a
                href={siteConfig.github.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor
                className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.15em]
                  text-white/50 hover:text-white transition-colors uppercase"
              >
                View GitHub Profile
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </ScrollReveal>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {repos.map((repo, index) => (
              <GitHubRepoCard key={repo.id} repo={repo} index={index} />
            ))}
          </div>
        )}

        {/* View profile link */}
        <ScrollReveal delay={0.3}>
          <div className="mt-10 text-center">
            <a
              href={siteConfig.github.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor
              data-cursor-label="OPEN"
              className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.15em]
                text-white/30 hover:text-white/60 transition-colors uppercase"
            >
              View GitHub Profile
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
