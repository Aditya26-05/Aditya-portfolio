'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Github, Star, GitFork, ArrowUpRight, Code, RefreshCw } from 'lucide-react';
import SpotlightCard from '../ui/SpotlightCard';
import TextReveal from '../ui/TextReveal';
import ScrollReveal from '../ui/ScrollReveal';

interface Repo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  updated_at: string;
}

export default function GitHubSection() {
  const [repos, setRepos] = useState<Repo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function fetchRepos() {
      try {
        setLoading(true);
        const res = await fetch('https://api.github.com/users/Aditya26-05/repos?sort=updated&per_page=6');
        if (!res.ok) throw new Error('Failed to fetch repositories');
        const data = await res.json();
        if (Array.isArray(data)) {
          setRepos(data);
        } else {
          setError(true);
        }
      } catch (err) {
        console.warn('GitHub API fetch failed or rate limited:', err);
        setError(true);
      } finally {
        setLoading(false);
      }
    }

    fetchRepos();
  }, []);

  return (
    <section id="github" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-6xl mx-auto space-y-16">
        {/* Section Header */}
        <ScrollReveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-violet-400 font-mono text-xs uppercase tracking-widest">
                <span className="w-8 h-px bg-violet-500/50" />
                <span>05 // OPEN SOURCE & REPOSITORIES</span>
              </div>
              <TextReveal
                text="LIVE GITHUB ACTIVITY"
                className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight"
              />
            </div>

            <a
              href="https://github.com/Aditya26-05"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-white transition-colors interactive"
            >
              <Github className="w-4 h-4 text-violet-400" />
              <span>@Aditya26-05 on GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </ScrollReveal>

        {/* Dynamic Repos Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div
                key={n}
                className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 animate-pulse space-y-4 h-48"
              >
                <div className="h-4 bg-white/10 rounded w-2/3" />
                <div className="h-12 bg-white/5 rounded w-full" />
                <div className="h-4 bg-white/10 rounded w-1/3" />
              </div>
            ))}
          </div>
        ) : error || repos.length === 0 ? (
          /* Graceful Fallback Card */
          <ScrollReveal direction="up">
            <SpotlightCard className="p-8 text-center space-y-6 max-w-2xl mx-auto">
              <div className="w-12 h-12 rounded-full bg-violet-600/20 border border-violet-500/30 text-violet-400 flex items-center justify-center mx-auto">
                <Github className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-display font-semibold text-white">
                  Explore Aditya's Repositories on GitHub
                </h3>
                <p className="text-sm text-gray-400 font-sans">
                  Real-time code repositories, project updates, and commits are hosted directly on GitHub.
                </p>
              </div>
              <a
                href="https://github.com/Aditya26-05"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-mono text-xs font-semibold shadow-lg shadow-violet-600/30 transition-all interactive"
              >
                <span>View Public Profile & Code</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </SpotlightCard>
          </ScrollReveal>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {repos.map((repo, index) => (
              <ScrollReveal key={repo.id} delay={index * 0.08} direction="up" className="h-full">
                <SpotlightCard
                  className="flex flex-col justify-between h-full group"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-display font-semibold text-white group-hover:text-violet-400 transition-colors flex items-center gap-2">
                        <Code className="w-4 h-4 text-violet-400 flex-shrink-0" />
                        <span className="truncate">{repo.name}</span>
                      </h3>
                      <a
                        href={repo.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-500 hover:text-white transition-colors"
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    </div>

                    <p className="text-xs text-gray-400 font-sans line-clamp-3 leading-relaxed">
                      {repo.description || 'Public software repository by Aditya Raghuvanshi.'}
                    </p>
                  </div>

                  <div className="pt-4 mt-4 border-t border-white/5 flex items-center justify-between text-xs font-mono text-gray-400">
                    <span className="text-violet-400 font-medium">
                      {repo.language || 'Code'}
                    </span>
                    <div className="flex items-center gap-3">
                      <span className="flex items-center gap-1">
                        <Star className="w-3.5 h-3.5 text-amber-400" />
                        {repo.stargazers_count}
                      </span>
                      <span className="flex items-center gap-1">
                        <GitFork className="w-3.5 h-3.5 text-cyan-400" />
                        {repo.forks_count}
                      </span>
                    </div>
                  </div>
                </SpotlightCard>
              </ScrollReveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
