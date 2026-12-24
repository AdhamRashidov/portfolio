import experienceData from "@/data/experience.json";
import type { TimelineItem } from "@/types/types";
import { SectionHeader } from "@/custom/section-header";
import { TimelineCard } from "@/custom/timeline-card";
import { BriefcaseBusiness } from "lucide-react";

const experiences: TimelineItem[] = experienceData;

export const Experience = () => {
  return (
    <section
      id="experience"
      className="py-20 container mx-auto px-4 border-t border-border/50 space-y-12"
    >
      <SectionHeader
        icon={BriefcaseBusiness}
        label="Tajriba"
        title="Ish Tajribam"
      />

      <div className="space-y-8">
        {experiences.map((experience) => (
          <TimelineCard key={experience.id} item={experience} />
        ))}
      </div>
    </section>
  );
};
