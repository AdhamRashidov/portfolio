import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type TechBadgeProps = {
  name: string;
};

export const TechBadge = ({ name }: TechBadgeProps) => {
  return (
    <Badge
      variant="outline"
      className={cn(
        "relative overflow-visible cursor-pointer select-none px-3 py-1 rounded-lg",
        "text-xs font-mono font-medium text-foreground/80 bg-secondary",
        // Klaviatura tugmasi: tinch holatda ko'tarilgan, hover'da ichkariga botadi
        "shadow-key transition-all duration-150 ease-out",
        "hover:translate-y-0.5 hover:shadow-key-pressed hover:text-foreground",
        "active:translate-y-0.5 active:scale-[0.97] active:shadow-key-pressed",
        // Pastga siljiganda ustki chetda hover uzilib, titramasligi uchun
        "after:absolute after:inset-x-0 after:-top-1 after:h-1",
      )}
    >
      {name}
    </Badge>
  );
};
