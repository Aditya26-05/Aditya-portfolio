import { motion } from 'framer-motion';
import { Star, GitFork, ExternalLink } from 'lucide-react';
import type { GitHubRepo } from '../hooks/useGitHub';

interface GitHubRepoCardProps {
  repo: GitHubRepo;
  index: number;
}

export function GitHubRepoCard({ repo, index }: GitHubRepoCardProps) {
  const timeAgo = (dateStr: string) => {
    const diff = Date.now() - new Date(dateStr).getTime();
    const days = Math.floor(diff / 86400000);
    if (days < 1) return 'today';
    if (days < 30) return `${days}d ago`;
    if (days < 365) return `${Math.floor(days / 30)}mo ago`;
    return `${Math.floor(days / 365)}y ago`;
  };

  return (
    <motion.a
      href={repo.html_url}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      data-cursor
      data-cursor-label="OPEN"
      className="group block border border-white/[0.06] bg-white/[0.02] p-5 md:p-6
        hover:border-white/[0.12] hover:bg-white/[0.04] transition-all duration-300"
    >
      <div className="flex items-start justify-between mb-3">
        <h4 className="font-mono text-sm text-white/70 group-hover:text-white transition-colors truncate mr-4">
          {repo.name}
        </h4>
        <ExternalLink className="w-3.5 h-3.5 text-white/20 group-hover:text-white/50 transition-colors shrink-0" />
      </div>

      {repo.description && (
        <p className="text-xs text-white/30 leading-relaxed mb-4 line-clamp-2">
          {repo.description}
        </p>
      )}

      <div className="flex items-center gap-4 text-white/20">
        {repo.language && (
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-white/30" />
            <span className="font-mono text-[10px] tracking-wider">{repo.language}</span>
          </span>
        )}
        {repo.stargazers_count > 0 && (
          <span className="flex items-center gap-1">
            <Star className="w-3 h-3" />
            <span className="font-mono text-[10px]">{repo.stargazers_count}</span>
          </span>
        )}
        {repo.forks_count > 0 && (
          <span className="flex items-center gap-1">
            <GitFork className="w-3 h-3" />
            <span className="font-mono text-[10px]">{repo.forks_count}</span>
          </span>
        )}
        <span className="font-mono text-[10px] ml-auto">{timeAgo(repo.updated_at)}</span>
      </div>

      {repo.topics && repo.topics.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mt-3">
          {repo.topics.slice(0, 4).map((topic) => (
            <span
              key={topic}
              className="font-mono text-[9px] tracking-wider text-white/20 px-2 py-0.5
                border border-white/[0.04] uppercase"
            >
              {topic}
            </span>
          ))}
        </div>
      )}
    </motion.a>
  );
}
