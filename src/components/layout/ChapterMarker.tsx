import { cn } from "@/lib/utils";

interface ChapterMarkerProps {
  number: string;
  className?: string;
}

export default function ChapterMarker({ number, className }: ChapterMarkerProps) {
  return (
    <div className={cn("flex items-center gap-5 mb-6", className)}>
      <span className="font-inter text-gold/50 text-[10px] tracking-[0.45em] uppercase whitespace-nowrap">
        Chapter {number}
      </span>
      <span className="block h-px flex-1 bg-gold/20" />
      <span className="block w-1 h-1 rounded-full bg-gold/40 flex-shrink-0" />
    </div>
  );
}
