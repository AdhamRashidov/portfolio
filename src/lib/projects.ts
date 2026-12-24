import type { Project, ProjectCategory, ProjectsData } from "@/types/types";

export function getCategoryProjects(
  data: ProjectsData,
  categoryId: ProjectCategory["id"],
): Project[] {
  return data.projects
    .filter((project) => project.category === categoryId)
    .sort((a, b) => b.id - a.id);
}

export function getActiveCategories(data: ProjectsData): ProjectCategory[] {
  // Loyihasi yo'q bo'limlar tab sifatida ko'rsatilmaydi
  return data.categories.filter(({ id }) =>
    data.projects.some((project) => project.category === id),
  );
}
