import { useMemo, useState } from "react";
import projectsData from "@/data/projects.json";
import type { ProjectsData } from "@/types/types";
import { ProjectCard } from "@/custom/project-card";
import { SectionHeader } from "@/custom/section-header";
import { CONTACT_LINKS } from "@/lib/contacts";
import { getActiveCategories, getCategoryProjects } from "@/lib/projects";
import { cn } from "@/lib/utils";
import { Layers, Code2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const data = projectsData as ProjectsData;

export const Projects = () => {
  const categories = useMemo(() => getActiveCategories(data), []);
  const [activeCategoryId, setActiveCategoryId] = useState(
    () => categories[0]?.id ?? "",
  );

  const activeProjects = useMemo(
    () => getCategoryProjects(data, activeCategoryId),
    [activeCategoryId],
  );

  return (
    <section
      id="projects"
      className="py-20 container mx-auto px-4 border-t border-border/50"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-10">
        <SectionHeader
          icon={Layers}
          label="Portfolio"
          title="Saralangan Loyihalar"
          description="Backend tizimlardan tortib, murakkab foydalanuvchi interfeyslarigacha bo'lgan tajribam mahsullari. Har bir loyiha ma'lum bir muammoning yechimidir."
        />

        <div className="hidden md:block pb-2">
          <Button
            variant="link"
            className="text-muted-foreground hover:text-primary transition-colors font-mono"
            asChild
          >
            <a
              href={CONTACT_LINKS.github}
              target="_blank"
              rel="noreferrer"
            >
              Barcha kodlarni ko'rish <Code2 size={16} className="ml-2" />
            </a>
          </Button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-12 pb-1 border-b border-border/40">
        {categories.map((category) => {
          const isActive = category.id === activeCategoryId;
          return (
            <button
              key={category.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActiveCategoryId(category.id)}
              className={cn(
                "relative px-4 py-2.5 text-sm font-mono font-medium rounded-t-xl transition-colors duration-300",
                "border border-transparent border-b-0 -mb-px",
                isActive
                  ? "text-foreground bg-card border-border/60 shadow-sm"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/30",
              )}
            >
              {isActive && (
                <span className="absolute left-3 right-3 top-0 h-px bg-linear-to-r from-transparent via-primary to-transparent" />
              )}
              {category.label}
            </button>
          );
        })}
      </div>

      <div
        key={activeCategoryId}
        className="grid grid-cols-1 md:grid-cols-2 gap-10 animate-in fade-in duration-300"
      >
        {activeProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
};
