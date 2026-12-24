import type { GitHubRepo } from "@/types/types";
import { ExternalLink, Star } from "lucide-react";

type RepoListItemProps = {
  repo: GitHubRepo;
};

export const RepoListItem = ({ repo }: RepoListItemProps) => {
  return (
    <a
      href={repo.html_url}
      target="_blank"
      rel="noreferrer"
      className="group flex items-start justify-between p-4 border border-border rounded-xl hover:bg-muted/50 transition-all active:scale-[0.98]"
    >
      <div className="space-y-1.5">
        <p className="font-semibold text-sm group-hover:text-primary transition-colors italic">
          {repo.name}
        </p>
        <div className="flex items-center gap-3 text-xs text-muted-foreground font-mono">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-primary/60" />
            {repo.language || "Boshqa"}
          </span>
          {repo.stargazers_count > 0 && (
            <span className="flex items-center gap-1">
              <Star size={12} className="text-yellow-500" />
              {repo.stargazers_count}
            </span>
          )}
        </div>
      </div>
      <ExternalLink
        size={14}
        className="text-muted-foreground group-hover:text-foreground group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
      />
    </a>
  );
};
