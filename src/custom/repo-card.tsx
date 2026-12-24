import type { GitHubRepo } from "@/types/types";
import { ArrowUpRight, Code2, Star } from "lucide-react";

type RepoCardProps = {
  repo: GitHubRepo;
};

export const RepoCard = ({ repo }: RepoCardProps) => {
  return (
    <div className="group relative flex flex-col p-6 border border-border rounded-2xl bg-linear-to-br from-card to-background hover:border-primary/40 transition-all duration-500 hover:-translate-y-1">
      {/* Yuqori dekorativ chiziq (Terminal darchasi kabi) */}
      <div className="absolute top-0 left-6 right-6 h-px bg-linear-to-r from-transparent via-primary/40 to-transparent" />

      <div className="flex items-start justify-between mb-5">
        <div className="p-2.5 bg-card border rounded-xl text-primary">
          <Code2 size={20} strokeWidth={2.5} />
        </div>

        {repo.stargazers_count > 0 && (
          <div className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-sidebar border text-xs font-mono font-bold">
            <Star size={12} className="text-yellow-500 fill-yellow-500/20" />
            <span>{repo.stargazers_count}</span>
          </div>
        )}
      </div>

      {/* Repo Name: Shell path style */}
      <h3 className="font-mono font-bold text-base mb-2 flex items-center gap-2 min-w-0 group-hover:text-primary transition-colors">
        <span className="text-muted-foreground text-xs">~/</span>
        <span className="truncate">{repo.name}</span>
      </h3>

      <p className="text-sm text-muted-foreground line-clamp-2 mb-6 leading-relaxed">
        {repo.description || "// Tavsif kiritilmagan."}
      </p>

      {/* Footer: Metadata & Link */}
      <div className="flex items-center justify-between pt-4 mt-auto border-t border-border">
        <div className="flex items-center gap-2">
          <div
            className={`w-2 h-2 rounded-full ${repo.language ? "bg-primary" : "bg-muted-foreground"}`}
          />
          <span className="text-xs font-mono font-medium text-foreground/70">
            {repo.language || "Boshqa"}
          </span>
        </div>

        <a
          href={repo.html_url}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-1.5 px-3 py-1 rounded-lg border border-border text-xs font-bold hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all group/link"
        >
          Kodni ko'rish
          <ArrowUpRight
            size={14}
            className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform"
          />
        </a>
      </div>
    </div>
  );
};
