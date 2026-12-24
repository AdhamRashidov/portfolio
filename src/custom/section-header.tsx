import type { LucideIcon } from "lucide-react";
import { SectionBadge } from "@/custom/section-badge";

type SectionHeaderProps = {
  icon: LucideIcon;
  label: string;
  title: string;
  description?: string;
};

export const SectionHeader = ({
  icon,
  label,
  title,
  description,
}: SectionHeaderProps) => {
  return (
    <div className="space-y-4">
      <SectionBadge icon={icon} label={label} />
      <h2 className="text-4xl font-bold tracking-tight italic lg:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="text-muted-foreground max-w-xl text-lg leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
};
