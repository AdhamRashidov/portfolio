import type { LucideIcon } from "lucide-react";

type SectionBadgeProps = {
  icon: LucideIcon;
  label: string;
};

export const SectionBadge = ({ icon: Icon, label }: SectionBadgeProps) => {
  return (
    <div className="group inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-linear-to-r from-primary/15 to-transparent border-l-2 border-primary transition-all duration-300 hover:gap-3">
      <Icon
        size={14}
        className="text-primary transition-transform group-hover:scale-110"
      />
      <span className="text-[12px] font-black uppercase tracking-widest text-foreground/80 group-hover:text-foreground transition-colors">
        {label}
      </span>
    </div>
  );
};
