import type { TimelineItem } from "@/types/types";
import { ArrowUpRight, CalendarDays, MapPin } from "lucide-react";

type TimelineCardProps = {
  item: TimelineItem;
};

export const TimelineCard = ({ item }: TimelineCardProps) => {
  return (
    <article className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 p-8 bg-card border border-border rounded-[2rem] hover:border-primary/40 transition-colors duration-500">
      <div className="lg:col-span-4 space-y-4">
        <div className="space-y-1">
          <h3 className="text-2xl font-bold italic tracking-tight">
            {item.url ? (
              <a
                href={item.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 hover:text-primary transition-colors"
              >
                {item.title}
                <ArrowUpRight size={20} />
              </a>
            ) : (
              item.title
            )}
          </h3>
          <p className="font-medium text-foreground/80">{item.subtitle}</p>
        </div>

        <div className="space-y-2 text-sm font-mono text-muted-foreground">
          <p className="flex items-center gap-2">
            <CalendarDays size={14} /> {item.period}
          </p>
          {item.location && (
            <p className="flex items-center gap-2">
              <MapPin size={14} /> {item.location}
            </p>
          )}
        </div>
      </div>

      <div className="lg:col-span-8 space-y-5">
        <p className="leading-relaxed">{item.summary}</p>
        {item.highlights.length > 0 && (
          <ul className="space-y-3 list-disc pl-5 marker:text-primary text-muted-foreground leading-relaxed">
            {item.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
};
