import {
  fetchAllRepos,
  fetchRepos,
  TOP_REPOS_COUNT,
} from "@/hooks/gitHubService";
import { Button } from "@/custom/button";
import { RepoCard } from "@/custom/repo-card";
import { RepoListItem } from "@/custom/repo-list-item";
import { SectionHeader } from "@/custom/section-header";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Github, Loader2 } from "lucide-react";
import { useQuery } from "@tanstack/react-query";

const ErrorMessage = () => (
  <p className="text-sm text-muted-foreground">
    GitHub ma'lumotlarini yuklab bo'lmadi. Birozdan so'ng qayta urinib ko'ring.
  </p>
);

export const GitHubActivity = () => {
  // 1. Oxirgi yangilangan repolar (Sahifa yuklanganda avtomatik ishlaydi)
  const {
    data: topRepos,
    isLoading: isTopLoading,
    isError: isTopError,
  } = useQuery({
    queryKey: ["github-top-repos"],
    queryFn: fetchRepos,
  });

  // 2. Hamma repolar (Faqat Sheet ochilganda getAllRepos chaqiriladi)
  const {
    data: allRepos,
    refetch: getAllRepos,
    isLoading: isAllLoading,
    isError: isAllError,
  } = useQuery({
    queryKey: ["all-github-repos"],
    queryFn: fetchAllRepos,
    enabled: false, // Avtomatik yuklanish o'chirilgan
  });

  return (
    <section
      id="github"
      className="py-20 container mx-auto px-4 border-t border-border/50 space-y-12"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <SectionHeader
          icon={Github}
          label="GitHub"
          title="GitHub Faolligi"
          description="Oxirgi yangilangan loyihalarim"
        />

        <Sheet>
          <SheetTrigger asChild>
            <Button
              variant="outline"
              className="font-mono rounded-xl"
              onClick={() => getAllRepos()}
            >
              Barcha repolarni ko'rish
            </Button>
          </SheetTrigger>
          <SheetContent className="w-full sm:max-w-md overflow-y-auto border-l border-border">
            <SheetHeader>
              <SheetTitle className="font-mono italic text-2xl">
                Repositories
              </SheetTitle>
              <SheetDescription>
                GitHub profilimdagi barcha ochiq repozitoriyalar ro'yxati.
              </SheetDescription>
            </SheetHeader>
            <div className="space-y-3 px-4 pb-4">
              {isAllLoading && (
                <div className="flex flex-col items-center justify-center py-24 gap-3">
                  <Loader2 className="animate-spin text-primary" size={32} />
                  <span className="text-xs font-mono animate-pulse text-muted-foreground">
                    Ma'lumotlar yuklanmoqda...
                  </span>
                </div>
              )}
              {isAllError && <ErrorMessage />}
              {allRepos?.map((repo) => (
                <RepoListItem key={repo.id} repo={repo} />
              ))}
            </div>
          </SheetContent>
        </Sheet>
      </div>

      {isTopError && <ErrorMessage />}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {isTopLoading &&
          Array.from({ length: TOP_REPOS_COUNT }, (_, i) => (
            <div
              key={i}
              className="h-56 rounded-2xl bg-muted/20 animate-pulse border border-border/50"
            />
          ))}
        {topRepos?.map((repo) => (
          <RepoCard key={repo.id} repo={repo} />
        ))}
      </div>
    </section>
  );
};
