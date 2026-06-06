import { cn } from "@/lib/utils";

interface ChapterTitleProps {
  number: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  size?: "default" | "large";
  className?: string;
}

export default function ChapterTitle({
  number,
  title,
  subtitle,
  align = "left",
  size = "default",
  className,
}: ChapterTitleProps) {
  return (
    <div
      className={cn(
        "relative",
        align === "center" && "text-center",
        className
      )}
    >
      {/* Chapter number */}
      <p className="font-inter text-gold/40 text-[10px] tracking-[0.5em] uppercase mb-4 select-none">
        Chapter {number}
      </p>

      {/* Main title */}
      <h2
        className={cn(
          "font-playfair text-paper leading-[1.1] tracking-tight",
          size === "large"
            ? "text-5xl md:text-7xl lg:text-8xl"
            : "text-4xl md:text-5xl lg:text-6xl"
        )}
      >
        {title}
      </h2>

      {/* Optional subtitle */}
      {subtitle && (
        <p className="mt-3 font-inter text-cinema-gray text-sm md:text-base tracking-wide">
          {subtitle}
        </p>
      )}

      {/* Gold rule */}
      <div
        className={cn(
          "mt-6 flex items-center gap-3",
          align === "center" && "justify-center"
        )}
      >
        <span className="block w-10 h-px bg-gold" />
        <span className="block w-1.5 h-1.5 rounded-full bg-gold" />
        <span className="block w-4 h-px bg-gold/40" />
      </div>
    </div>
  );
}
