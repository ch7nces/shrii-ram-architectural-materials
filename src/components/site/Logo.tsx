import { cn } from "@/lib/utils";

/** Hexagon logo recreated from the Shrii Ram Enterprisesz visiting card. */
export function LogoMark({ className }: { className?: string }) {
  const blades = [0, 60, 120, 180, 240, 300];
  return (
    <svg viewBox="0 0 100 100" className={cn("text-logo", className)} aria-hidden="true">
      {blades.map((r) => (
        <g key={r} transform={`rotate(${r} 50 50)`}>
          <path d="M50 4 L89.8 27 L89.8 44 L56 24.5 L50 28 Z" fill="currentColor" />
          <circle cx="78" cy="26" r="2.6" fill="var(--background)" />
          <path d="M66 18 L66 24" stroke="var(--background)" strokeWidth="1.6" />
        </g>
      ))}
    </svg>
  );
}

export function Logo({ className, light = false }: { className?: string; light?: boolean }) {
  return (
    <span className={cn("flex items-center gap-3", className)}>
      <span className={cn("grid size-10 shrink-0 place-items-center rounded-sm", light ? "bg-ink-foreground" : "bg-background")}>
        <LogoMark className="size-8" />
      </span>
      <span className="leading-none">
        <span className={cn("block font-display text-[0.95rem] font-bold tracking-tight", light ? "text-ink-foreground" : "text-foreground")}>
          SHRII RAM ENTERPRISESZ
        </span>
        <span className={cn("mt-1 block font-serif text-xs italic", light ? "text-sandstone" : "text-primary")}>
          Quality You Can Trust
        </span>
      </span>
    </span>
  );
}
