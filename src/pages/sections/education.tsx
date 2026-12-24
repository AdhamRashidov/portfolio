import educationData from "@/data/education.json";
import type { TimelineItem } from "@/types/types";
import { SectionHeader } from "@/custom/section-header";
import { TimelineCard } from "@/custom/timeline-card";
import { GraduationCap } from "lucide-react";

const educations: TimelineItem[] = educationData;

export const Education = () => {
  return (
    <section
      id="education"
      className="py-20 container mx-auto px-4 border-t border-border/50 space-y-12"
    >
      <SectionHeader icon={GraduationCap} label="Bilim" title="Ta'lim" />

      <div className="space-y-8">
        {educations.map((education) => (
          <TimelineCard key={education.id} item={education} />
        ))}
      </div>
    </section>
  );
};
