import { useEffect, useState, type RefObject } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

// Oxiriga shuncha px qolganda belgi yashirinadi
const END_OFFSET = 48;

type ScrollHintProps = {
  listRef: RefObject<HTMLElement | null>;
};

/** Ro'yxatning davomi borligini bildiradi; ro'yxat ichida, oxirida turishi kerak. */
export const ScrollHint = ({ listRef }: ScrollHintProps) => {
  const [hasMore, setHasMore] = useState(false);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;

    const update = () =>
      setHasMore(
        list.scrollHeight - list.clientHeight - list.scrollTop > END_OFFSET,
      );

    const observer = new ResizeObserver(update);
    observer.observe(list);
    list.addEventListener("scroll", update, { passive: true });

    return () => {
      observer.disconnect();
      list.removeEventListener("scroll", update);
    };
  }, [listRef]);

  const scrollToNext = () => {
    const list = listRef.current;
    list?.scrollBy({ top: list.clientHeight * 0.7, behavior: "smooth" });
  };

  return (
    <div
      className={cn(
        "sticky -bottom-6 z-10 h-0 pointer-events-none transition-opacity duration-300",
        hasMore ? "opacity-100" : "opacity-0 invisible",
      )}
    >
      <div className="absolute -inset-x-4 bottom-0 flex h-32 items-end justify-center bg-linear-to-t from-background via-background/70 to-transparent pb-5">
        <button
          type="button"
          onClick={scrollToNext}
          className="pointer-events-auto flex items-center gap-2 rounded-full bg-primary px-4 py-2 font-mono text-xs font-medium text-primary-foreground shadow-lg transition-transform duration-300 hover:scale-105 active:scale-95"
        >
          Davomi pastda
          <ChevronDown size={14} className="motion-safe:animate-bounce" />
        </button>
      </div>
    </div>
  );
};
